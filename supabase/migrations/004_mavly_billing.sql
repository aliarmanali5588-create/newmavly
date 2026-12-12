-- Mavly: payment/subscription analytics storage and admin-only aggregates.
--
-- Apply 003_admin_allowlist.sql first. This migration is idempotent and safe
-- to re-run.
--
-- Why these tables exist:
--   The Mavly admin Overview needs real payment and subscription records. The
--   repository previously had no billing tables at all. These are the minimum
--   durable records required by the Overview analytics contract. Rows are
--   written only by a trusted server-side synchronizer/webhook using the
--   service-role key; clients can never insert or update them.
--
-- Amounts are stored in the smallest currency unit (cents for USD, paise for
-- INR) and are never converted across currencies. The admin API converts to
-- major units for display only.

begin;

do $$
begin
    if to_regprocedure('public.is_mavly_admin()') is null then
        raise exception
            'public.is_mavly_admin() is missing. Apply 003_admin_allowlist.sql first.';
    end if;
end $$;

create table if not exists public.mavly_payments (
    id uuid primary key default gen_random_uuid(),
    provider text not null default 'razorpay',
    provider_payment_id text not null unique,
    provider_order_id text,
    user_id uuid references auth.users (id) on delete set null,
    user_email text,
    plan text check (plan in ('Starter', 'Pro', 'Agency', 'Custom')),
    amount_minor bigint not null default 0
        check (amount_minor >= 0),
    currency text not null
        check (currency in ('USD', 'INR')),
    status text not null default 'created'
        check (status in (
            'created', 'authorized', 'captured', 'succeeded', 'paid',
            'pending', 'failed', 'cancelled', 'canceled', 'refunded',
            'partially_refunded'
        )),
    refund_amount_minor bigint not null default 0
        check (refund_amount_minor >= 0 and refund_amount_minor <= amount_minor),
    refund_status text,
    description text,
    paid_at timestamptz,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
);

create index if not exists idx_mavly_payments_paid_at
    on public.mavly_payments (paid_at desc);
create index if not exists idx_mavly_payments_currency_paid_at
    on public.mavly_payments (currency, paid_at desc);
create index if not exists idx_mavly_payments_user_id
    on public.mavly_payments (user_id, paid_at desc);

create table if not exists public.mavly_subscriptions (
    id uuid primary key default gen_random_uuid(),
    provider text not null default 'razorpay',
    provider_subscription_id text unique,
    user_id uuid not null references auth.users (id) on delete cascade,
    plan text not null
        check (plan in ('Starter', 'Pro', 'Agency', 'Custom')),
    status text not null default 'active'
        check (status in (
            'active', 'trialing', 'past_due', 'cancelled', 'canceled',
            'expired', 'paused', 'unpaid'
        )),
    currency text
        check (currency is null or currency in ('USD', 'INR')),
    amount_minor bigint
        check (amount_minor is null or amount_minor >= 0),
    current_period_start timestamptz,
    current_period_end timestamptz,
    canceled_at timestamptz,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
);

create index if not exists idx_mavly_subscriptions_user_id
    on public.mavly_subscriptions (user_id, created_at desc);
create index if not exists idx_mavly_subscriptions_active
    on public.mavly_subscriptions (status, current_period_end);

alter table public.mavly_payments enable row level security;
alter table public.mavly_subscriptions enable row level security;

-- Clients never write billing records. Only a trusted service-role
-- synchronizer/webhook may insert or update them.
revoke all on table public.mavly_payments from public, anon, authenticated;
revoke all on table public.mavly_subscriptions from public, anon, authenticated;
grant select on table public.mavly_payments to authenticated;
grant select on table public.mavly_subscriptions to authenticated;
grant all on table public.mavly_payments to service_role;
grant all on table public.mavly_subscriptions to service_role;

drop policy if exists "mavly_payments_select_admin" on public.mavly_payments;
create policy "mavly_payments_select_admin"
    on public.mavly_payments
    for select
    to authenticated
    using (public.is_mavly_admin());

drop policy if exists "mavly_subscriptions_select_admin"
    on public.mavly_subscriptions;
create policy "mavly_subscriptions_select_admin"
    on public.mavly_subscriptions
    for select
    to authenticated
    using (public.is_mavly_admin());

create or replace function public.set_mavly_billing_updated_at()
returns trigger
language plpgsql
as $$
begin
    new.updated_at = now();
    return new;
end;
$$;

drop trigger if exists trg_mavly_payments_updated_at on public.mavly_payments;
create trigger trg_mavly_payments_updated_at
    before update on public.mavly_payments
    for each row
    execute function public.set_mavly_billing_updated_at();

drop trigger if exists trg_mavly_subscriptions_updated_at
    on public.mavly_subscriptions;
create trigger trg_mavly_subscriptions_updated_at
    before update on public.mavly_subscriptions
    for each row
    execute function public.set_mavly_billing_updated_at();

-- ---------------------------------------------------------------------------
-- Admin-only aggregates
-- ---------------------------------------------------------------------------

-- Per-currency gross/refund/net totals and transaction outcome counts.
-- A refunded payment keeps its gross amount and subtracts its refund exactly
-- once. No FX conversion is performed.
create or replace function public.admin_revenue_metrics(
    p_from timestamptz,
    p_to timestamptz
)
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
    v_result jsonb;
begin
    if not public.is_mavly_admin() then
        raise exception 'not authorized' using errcode = '42501';
    end if;

    select coalesce(
        jsonb_object_agg(
            s.currency,
            jsonb_build_object(
                'gross', s.gross,
                'refunds', s.refunds,
                'net', s.gross - s.refunds,
                'successfulTx', s.successful_tx,
                'failedOrRefundedTx', s.failed_or_refunded_tx
            )
        ),
        '{}'::jsonb
    )
    into v_result
    from (
        select
            p.currency,
            coalesce(
                sum(
                    case
                        when lower(p.status) in (
                            'captured', 'succeeded', 'paid',
                            'refunded', 'partially_refunded'
                        ) then p.amount_minor
                        else 0
                    end
                ),
                0
            )::bigint as gross,
            coalesce(
                sum(
                    case
                        when p.refund_amount_minor > 0
                            then p.refund_amount_minor
                        when lower(p.status) = 'refunded'
                            then p.amount_minor
                        else 0
                    end
                ),
                0
            )::bigint as refunds,
            (
                count(*) filter (
                    where lower(p.status) in (
                        'captured', 'succeeded', 'paid',
                        'refunded', 'partially_refunded'
                    )
                )
            )::bigint as successful_tx,
            (
                count(*) filter (
                    where lower(p.status) in (
                        'failed', 'cancelled', 'canceled',
                        'refunded', 'partially_refunded'
                    )
                    or p.refund_amount_minor > 0
                )
            )::bigint as failed_or_refunded_tx
        from public.mavly_payments p
        where p.paid_at >= p_from
          and p.paid_at < p_to
          and p.currency in ('USD', 'INR')
        group by p.currency
    ) s;

    return v_result;
end;
$$;

revoke all on function public.admin_revenue_metrics(timestamptz, timestamptz)
from public;
grant execute on function public.admin_revenue_metrics(timestamptz, timestamptz)
to authenticated;

-- Bucketed per-currency gross/refund totals for the revenue chart. Every
-- bucket contains exactly one USD row and one INR row, including empty buckets.
create or replace function public.admin_revenue_series(
    p_from timestamptz,
    p_to timestamptz,
    p_bucket_seconds integer
)
returns table (
    bucket_start timestamptz,
    currency text,
    gross bigint,
    refunds bigint
)
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
    if not public.is_mavly_admin() then
        raise exception 'not authorized' using errcode = '42501';
    end if;

    if p_bucket_seconds is null or p_bucket_seconds < 60 then
        raise exception 'invalid bucket size' using errcode = '22023';
    end if;

    return query
    with buckets as (
        select
            gs as bucket_start,
            least(
                gs + make_interval(secs => p_bucket_seconds),
                p_to
            ) as bucket_end
        from generate_series(
            p_from,
            p_to,
            make_interval(secs => p_bucket_seconds)
        ) gs
        where gs < p_to
    ),
    currencies as (
        select unnest(array['USD', 'INR']::text[]) as currency
    )
    select
        b.bucket_start,
        c.currency,
        coalesce(
            sum(
                case
                    when lower(p.status) in (
                        'captured', 'succeeded', 'paid',
                        'refunded', 'partially_refunded'
                    ) then p.amount_minor
                    else 0
                end
            ),
            0
        )::bigint as gross,
        coalesce(
            sum(
                case
                    when p.refund_amount_minor > 0
                        then p.refund_amount_minor
                    when lower(p.status) = 'refunded'
                        then p.amount_minor
                    else 0
                end
            ),
            0
        )::bigint as refunds
    from buckets b
    cross join currencies c
    left join public.mavly_payments p
      on p.currency = c.currency
     and p.paid_at >= b.bucket_start
     and p.paid_at < b.bucket_end
    group by b.bucket_start, c.currency
    order by b.bucket_start, c.currency;
end;
$$;

revoke all on function public.admin_revenue_series(
    timestamptz,
    timestamptz,
    integer
) from public;
grant execute on function public.admin_revenue_series(
    timestamptz,
    timestamptz,
    integer
) to authenticated;

-- Effective plan per registered account. A user with no active paid
-- subscription is Free. Cancelled/expired/unpaid subscriptions are excluded.
create or replace function public.admin_plan_distribution()
returns table (plan text, account_count bigint)
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
    if not public.is_mavly_admin() then
        raise exception 'not authorized' using errcode = '42501';
    end if;

    return query
    with active as (
        select distinct on (s.user_id)
            s.user_id,
            s.plan
        from public.mavly_subscriptions s
        where lower(s.status) in ('active', 'trialing')
          and (s.current_period_end is null or s.current_period_end > now())
        order by s.user_id, s.created_at desc
    ),
    accounts as (
        select
            u.id,
            coalesce(a.plan, 'Free') as plan
        from auth.users u
        left join active a on a.user_id = u.id
        where u.email is not null
    )
    select accounts.plan, count(*)::bigint as account_count
    from accounts
    group by accounts.plan;
end;
$$;

revoke all on function public.admin_plan_distribution() from public;
grant execute on function public.admin_plan_distribution() to authenticated;

-- Active paid subscriber count as of a timestamp, used for period-over-period
-- comparison. A subscription is active when it existed by p_at, had not been
-- cancelled by p_at, and its paid period had not ended by p_at.
create or replace function public.admin_paid_subscribers_at(p_at timestamptz)
returns bigint
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
    v_count bigint;
begin
    if not public.is_mavly_admin() then
        raise exception 'not authorized' using errcode = '42501';
    end if;

    select count(distinct s.user_id)::bigint
    into v_count
    from public.mavly_subscriptions s
    where s.created_at <= p_at
      and (s.canceled_at is null or s.canceled_at > p_at)
      and (s.current_period_end is null or s.current_period_end > p_at)
      and lower(s.status) not in ('expired', 'past_due', 'unpaid', 'paused');

    return coalesce(v_count, 0);
end;
$$;

revoke all on function public.admin_paid_subscribers_at(timestamptz) from public;
grant execute on function public.admin_paid_subscribers_at(timestamptz)
to authenticated;

commit;
