-- Mavly: real account suspension, reactivation and audit history.
--
-- Apply 003_admin_allowlist.sql first (for public.is_mavly_admin()). This
-- migration is idempotent and safe to re-run.
--
-- Security model:
--   * `public.mavly_account_status` is the single source of truth for whether
--     an authenticated account may use Mavly.
--   * Authenticated users can read only their own status row (needed for the
--     in-app restriction screen and for scoped Realtime updates).
--   * Authenticated users can never insert, update or delete status rows.
--   * Only the SECURITY DEFINER admin functions below may change status. Each
--     function calls public.is_mavly_admin(), which verifies the caller against
--     the trusted auth.users record and the single-email allowlist.
--   * `public.mavly_account_audit` preserves every administrative suspension
--     and reactivation, including the reason, actor and timestamp.

begin;

do $$
begin
    if to_regprocedure('public.is_mavly_admin()') is null then
        raise exception
            'public.is_mavly_admin() is missing. Apply 003_admin_allowlist.sql first.';
    end if;
    if to_regclass('public.mavly_subscriptions') is null then
        raise exception
            'public.mavly_subscriptions is missing. Apply 004_mavly_billing.sql before 005_account_suspension.sql.';
    end if;
end $$;

/* -------------------------------------------------------------------------- */
/* Account status                                                             */
/* -------------------------------------------------------------------------- */

create table if not exists public.mavly_account_status (
    user_id uuid primary key references auth.users (id) on delete cascade,
    account_status text not null default 'active'
        check (account_status in ('active', 'suspended')),
    suspension_reason text,
    suspended_at timestamptz,
    suspended_by uuid references auth.users (id) on delete set null,
    reactivated_at timestamptz,
    reactivated_by uuid references auth.users (id) on delete set null,
    updated_at timestamptz not null default now()
);

create index if not exists idx_mavly_account_status_status
    on public.mavly_account_status (account_status);

alter table public.mavly_account_status
    drop constraint if exists mavly_account_status_reason_check;
alter table public.mavly_account_status
    add constraint mavly_account_status_reason_check check (
        (account_status = 'active' and suspension_reason is null)
        or (
            account_status = 'suspended'
            and suspension_reason is not null
            and char_length(btrim(suspension_reason)) between 3 and 500
        )
    );

alter table public.mavly_account_status enable row level security;
alter table public.mavly_account_status replica identity full;

/* -------------------------------------------------------------------------- */
/* Audit history                                                              */
/* -------------------------------------------------------------------------- */

create table if not exists public.mavly_account_audit (
    id uuid primary key default gen_random_uuid(),
    user_id uuid not null references auth.users (id) on delete cascade,
    action text not null,
    reason text,
    performed_by uuid references auth.users (id) on delete set null,
    performed_by_email text,
    created_at timestamptz not null default now()
);

create index if not exists idx_mavly_account_audit_user_created
    on public.mavly_account_audit (user_id, created_at desc);

alter table public.mavly_account_audit
    drop constraint if exists mavly_account_audit_action_check;
alter table public.mavly_account_audit
    add constraint mavly_account_audit_action_check check (
        action in ('suspended', 'reactivated')
    );

alter table public.mavly_account_audit enable row level security;

/* -------------------------------------------------------------------------- */
/* Privileges and RLS                                                         */
/* -------------------------------------------------------------------------- */

revoke all on table public.mavly_account_status from public, anon, authenticated;
revoke all on table public.mavly_account_audit from public, anon, authenticated;
grant select on table public.mavly_account_status to authenticated;
grant select on table public.mavly_account_audit to authenticated;
grant all on table public.mavly_account_status to service_role;
grant all on table public.mavly_account_audit to service_role;

-- A signed-in user may read only their own status row. This powers the
-- restriction screen and scopes Realtime rows to the authenticated account.
drop policy if exists "mavly_account_status_select_own"
    on public.mavly_account_status;
create policy "mavly_account_status_select_own"
    on public.mavly_account_status
    for select
    to authenticated
    using (auth.uid() = user_id);

-- The single administrator may read every status row (used by the admin
-- directory and by admin Realtime refresh).
drop policy if exists "mavly_account_status_select_admin"
    on public.mavly_account_status;
create policy "mavly_account_status_select_admin"
    on public.mavly_account_status
    for select
    to authenticated
    using (public.is_mavly_admin());

drop policy if exists "mavly_account_audit_select_admin"
    on public.mavly_account_audit;
create policy "mavly_account_audit_select_admin"
    on public.mavly_account_audit
    for select
    to authenticated
    using (public.is_mavly_admin());

/* -------------------------------------------------------------------------- */
/* Housekeeping                                                               */
/* -------------------------------------------------------------------------- */

create or replace function public.set_mavly_account_status_updated_at()
returns trigger
language plpgsql
as $$
begin
    new.updated_at = now();
    return new;
end;
$$;

drop trigger if exists trg_mavly_account_status_updated_at
    on public.mavly_account_status;
create trigger trg_mavly_account_status_updated_at
    before update on public.mavly_account_status
    for each row
    execute function public.set_mavly_account_status_updated_at();

-- Realtime needs the table in the supabase_realtime publication. The DO block
-- makes this safe to rerun and safe on projects that use a different setup.
do $$
begin
    if exists (
        select 1 from pg_publication where pubname = 'supabase_realtime'
    ) then
        if not exists (
            select 1
            from pg_publication_tables
            where pubname = 'supabase_realtime'
              and schemaname = 'public'
              and tablename = 'mavly_account_status'
        ) then
            alter publication supabase_realtime
                add table public.mavly_account_status;
        end if;
    end if;
end $$;

/* -------------------------------------------------------------------------- */
/* Admin directory aggregates                                                 */
/* -------------------------------------------------------------------------- */

-- Server-side search, plan/status/join-date filtering and pagination for the
-- admin Users page. Only real auth.users rows are returned; unsupported fields
-- (for example a credits balance with no backing table) are returned as null
-- rather than invented values.
create or replace function public.admin_list_users(
    p_search text default null,
    p_plan text default null,
    p_status text default null,
    p_join_days integer default null,
    p_limit integer default 50,
    p_offset integer default 0
)
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
    v_limit integer := least(greatest(coalesce(p_limit, 50), 1), 200);
    v_offset integer := greatest(coalesce(p_offset, 0), 0);
    v_search text := nullif(btrim(coalesce(p_search, '')), '');
    v_plan text := nullif(btrim(coalesce(p_plan, '')), '');
    v_status text := lower(nullif(btrim(coalesce(p_status, '')), ''));
    v_join_days integer := case
        when p_join_days is null or p_join_days <= 0 then null
        else least(p_join_days, 3650)
    end;
    v_result jsonb;
begin
    if not public.is_mavly_admin() then
        raise exception 'not authorized' using errcode = '42501';
    end if;

    if v_plan is not null
       and v_plan not in ('Free', 'Starter', 'Pro', 'Agency', 'Custom') then
        raise exception 'invalid plan filter' using errcode = '22023';
    end if;

    if v_status is not null and v_status not in ('active', 'suspended') then
        raise exception 'invalid status filter' using errcode = '22023';
    end if;

    with active_sub as (
        select distinct on (s.user_id)
            s.user_id,
            s.plan,
            s.currency,
            s.current_period_start,
            s.current_period_end
        from public.mavly_subscriptions s
        where lower(s.status) in ('active', 'trialing')
          and (s.current_period_end is null or s.current_period_end > now())
        order by s.user_id, s.created_at desc
    ),
    accounts as (
        select
            u.id,
            u.email,
            coalesce(
                nullif(btrim(u.raw_user_meta_data ->> 'full_name'), ''),
                nullif(btrim(u.raw_user_meta_data ->> 'name'), ''),
                nullif(btrim(u.raw_user_meta_data ->> 'display_name'), '')
            ) as full_name,
            coalesce(a.plan, 'Free') as plan,
            coalesce(st.account_status, 'active') as account_status,
            st.suspension_reason,
            st.suspended_at,
            st.reactivated_at,
            u.created_at as joined_at,
            a.currency,
            a.current_period_start,
            a.current_period_end,
            (
                select count(*)::bigint
                from public.totalum_projects tp
                where tp.owner_id = u.id
            ) as websites_count
        from auth.users u
        left join active_sub a on a.user_id = u.id
        left join public.mavly_account_status st on st.user_id = u.id
    ),
    filtered as (
        select *
        from accounts
        where (
                v_search is null
                or accounts.full_name ilike '%' || v_search || '%'
                or accounts.email ilike '%' || v_search || '%'
            )
          and (v_plan is null or accounts.plan = v_plan)
          and (v_status is null or accounts.account_status = v_status)
          and (
                v_join_days is null
                or accounts.joined_at >= now() - make_interval(days => v_join_days)
            )
    )
    select jsonb_build_object(
        'summary', (
            select jsonb_build_object(
                'total', count(*),
                'free', count(*) filter (where plan = 'Free'),
                'paid', count(*) filter (where plan <> 'Free'),
                'suspended', count(*) filter (where account_status = 'suspended')
            )
            from accounts
        ),
        'total', (select count(*) from filtered),
        'limit', v_limit,
        'offset', v_offset,
        'users', coalesce(
            (
                select jsonb_agg(
                    jsonb_build_object(
                        'id', f.id,
                        'email', f.email,
                        'name', f.full_name,
                        'plan', f.plan,
                        'status', case
                            when f.account_status = 'suspended' then 'Suspended'
                            else 'Active'
                        end,
                        'accountStatus', f.account_status,
                        'credits', null,
                        'joinedAt', f.joined_at,
                        'websitesCount', f.websites_count,
                        'suspensionReason', f.suspension_reason,
                        'suspendedAt', f.suspended_at,
                        'reactivatedAt', f.reactivated_at,
                        'billingCycle', case
                            when f.plan = 'Free' then 'None'
                            when f.current_period_start is not null
                                 and f.current_period_end is not null
                                 and f.current_period_end - f.current_period_start
                                     > interval '300 days'
                                then 'Yearly'
                            else 'Monthly'
                        end,
                        'billingCurrency', coalesce(f.currency, '—'),
                        'renewalLabel', case
                            when f.plan = 'Free' then 'No active subscription'
                            when f.current_period_end is not null
                                then 'Renews ' || to_char(f.current_period_end, 'Mon DD, YYYY')
                            else 'Active subscription'
                        end
                    )
                    order by f.joined_at desc
                )
                from (
                    select *
                    from filtered
                    order by joined_at desc
                    limit v_limit
                    offset v_offset
                ) f
            ),
            '[]'::jsonb
        )
    )
    into v_result;

    return v_result;
end;
$$;

revoke all on function public.admin_list_users(
    text, text, text, integer, integer, integer
) from public;
grant execute on function public.admin_list_users(
    text, text, text, integer, integer, integer
) to authenticated;

-- Single-account detail plus the administrative audit history for that account.
create or replace function public.admin_get_user(p_user_id uuid)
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

    if p_user_id is null then
        raise exception 'invalid user id' using errcode = '22023';
    end if;

    with active_sub as (
        select distinct on (s.user_id)
            s.user_id,
            s.plan,
            s.currency,
            s.current_period_start,
            s.current_period_end
        from public.mavly_subscriptions s
        where lower(s.status) in ('active', 'trialing')
          and (s.current_period_end is null or s.current_period_end > now())
        order by s.user_id, s.created_at desc
    ),
    account as (
        select
            u.id,
            u.email,
            coalesce(
                nullif(btrim(u.raw_user_meta_data ->> 'full_name'), ''),
                nullif(btrim(u.raw_user_meta_data ->> 'name'), ''),
                nullif(btrim(u.raw_user_meta_data ->> 'display_name'), '')
            ) as full_name,
            coalesce(a.plan, 'Free') as plan,
            coalesce(st.account_status, 'active') as account_status,
            st.suspension_reason,
            st.suspended_at,
            st.reactivated_at,
            u.created_at as joined_at,
            a.currency,
            a.current_period_start,
            a.current_period_end,
            (
                select count(*)::bigint
                from public.totalum_projects tp
                where tp.owner_id = u.id
            ) as websites_count
        from auth.users u
        left join active_sub a on a.user_id = u.id
        left join public.mavly_account_status st on st.user_id = u.id
        where u.id = p_user_id
    )
    select jsonb_build_object(
        'user', (
            select jsonb_build_object(
                'id', f.id,
                'email', f.email,
                'name', f.full_name,
                'plan', f.plan,
                'status', case
                    when f.account_status = 'suspended' then 'Suspended'
                    else 'Active'
                end,
                'accountStatus', f.account_status,
                'credits', null,
                'joinedAt', f.joined_at,
                'websitesCount', f.websites_count,
                'suspensionReason', f.suspension_reason,
                'suspendedAt', f.suspended_at,
                'reactivatedAt', f.reactivated_at,
                'billingCycle', case
                    when f.plan = 'Free' then 'None'
                    when f.current_period_start is not null
                         and f.current_period_end is not null
                         and f.current_period_end - f.current_period_start
                             > interval '300 days'
                        then 'Yearly'
                    else 'Monthly'
                end,
                'billingCurrency', coalesce(f.currency, '—'),
                'renewalLabel', case
                    when f.plan = 'Free' then 'No active subscription'
                    when f.current_period_end is not null
                        then 'Renews ' || to_char(f.current_period_end, 'Mon DD, YYYY')
                    else 'Active subscription'
                end
            )
            from account f
        ),
        'audit', coalesce(
            (
                select jsonb_agg(
                    jsonb_build_object(
                        'id', a.id,
                        'action', a.action,
                        'reason', a.reason,
                        'performedBy', a.performed_by,
                        'performedByEmail', a.performed_by_email,
                        'createdAt', a.created_at
                    )
                    order by a.created_at desc
                )
                from public.mavly_account_audit a
                where a.user_id = p_user_id
            ),
            '[]'::jsonb
        )
    )
    into v_result;

    return v_result;
end;
$$;

revoke all on function public.admin_get_user(uuid) from public;
grant execute on function public.admin_get_user(uuid) to authenticated;

/* -------------------------------------------------------------------------- */
/* Suspension and reactivation                                                */
/* -------------------------------------------------------------------------- */

create or replace function public.admin_suspend_user(
    p_user_id uuid,
    p_reason text
)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
    v_reason text := btrim(coalesce(p_reason, ''));
    v_status text;
    v_admin_email text;
begin
    if not public.is_mavly_admin() then
        raise exception 'not authorized' using errcode = '42501';
    end if;

    if p_user_id is null then
        raise exception 'invalid user id' using errcode = '22023';
    end if;

    if p_user_id = auth.uid() then
        raise exception 'administrators cannot suspend their own account'
            using errcode = '22023';
    end if;

    if not exists (select 1 from auth.users u where u.id = p_user_id) then
        raise exception 'user not found' using errcode = 'P0002';
    end if;

    if char_length(v_reason) < 3 then
        raise exception 'suspension reason must be at least 3 characters'
            using errcode = '22023';
    end if;

    if char_length(v_reason) > 500 then
        raise exception 'suspension reason must be 500 characters or fewer'
            using errcode = '22023';
    end if;

    select st.account_status
    into v_status
    from public.mavly_account_status st
    where st.user_id = p_user_id;

    -- Idempotent: a repeated confirmation does not create duplicate audit
    -- records or move the original suspension timestamp.
    if v_status = 'suspended' then
        return public.admin_get_user(p_user_id);
    end if;

    select u.email into v_admin_email
    from auth.users u
    where u.id = auth.uid();

    insert into public.mavly_account_status (
        user_id,
        account_status,
        suspension_reason,
        suspended_at,
        suspended_by,
        reactivated_at,
        reactivated_by
    )
    values (
        p_user_id,
        'suspended',
        v_reason,
        now(),
        auth.uid(),
        null,
        null
    )
    on conflict (user_id) do update
        set account_status = 'suspended',
            suspension_reason = excluded.suspension_reason,
            suspended_at = excluded.suspended_at,
            suspended_by = excluded.suspended_by,
            reactivated_at = null,
            reactivated_by = null,
            updated_at = now();

    insert into public.mavly_account_audit (
        user_id,
        action,
        reason,
        performed_by,
        performed_by_email
    )
    values (
        p_user_id,
        'suspended',
        v_reason,
        auth.uid(),
        v_admin_email
    );

    return public.admin_get_user(p_user_id);
end;
$$;

revoke all on function public.admin_suspend_user(uuid, text) from public;
grant execute on function public.admin_suspend_user(uuid, text) to authenticated;

create or replace function public.admin_reactivate_user(p_user_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
    v_status text;
    v_admin_email text;
begin
    if not public.is_mavly_admin() then
        raise exception 'not authorized' using errcode = '42501';
    end if;

    if p_user_id is null then
        raise exception 'invalid user id' using errcode = '22023';
    end if;

    if not exists (select 1 from auth.users u where u.id = p_user_id) then
        raise exception 'user not found' using errcode = 'P0002';
    end if;

    select st.account_status
    into v_status
    from public.mavly_account_status st
    where st.user_id = p_user_id;

    -- Already active (or never suspended): no write, no duplicate audit row.
    if v_status is null or v_status = 'active' then
        return public.admin_get_user(p_user_id);
    end if;

    select u.email into v_admin_email
    from auth.users u
    where u.id = auth.uid();

    update public.mavly_account_status
    set account_status = 'active',
        suspension_reason = null,
        reactivated_at = now(),
        reactivated_by = auth.uid(),
        updated_at = now()
    where user_id = p_user_id;

    insert into public.mavly_account_audit (
        user_id,
        action,
        reason,
        performed_by,
        performed_by_email
    )
    values (
        p_user_id,
        'reactivated',
        null,
        auth.uid(),
        v_admin_email
    );

    return public.admin_get_user(p_user_id);
end;
$$;

revoke all on function public.admin_reactivate_user(uuid) from public;
grant execute on function public.admin_reactivate_user(uuid) to authenticated;

commit;
