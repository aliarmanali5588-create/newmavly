-- Mavly: single-admin allowlist and server-verifiable admin authorization.
--
-- Apply this migration in the Supabase SQL Editor (or with the Supabase CLI)
-- before using /adminsh. It is idempotent and safe to re-run.
--
-- Security model:
--   * Exactly one allowlisted email may administer Mavly.
--   * `public.is_mavly_admin()` is SECURITY DEFINER and verifies the caller
--     against BOTH the authenticated JWT email and the trusted auth.users row
--     (including email_confirmed_at). It never trusts a client-supplied email.
--   * `public.admin_allowlist` is unreadable/unwritable for anon and
--     authenticated. The SECURITY DEFINER function is the only reader.
--   * Admin analytics use SECURITY DEFINER aggregate functions that raise
--     42501 unless is_mavly_admin() is true, so the dashboard can read
--     aggregates with only the public anon key + the admin's user JWT.

begin;

create table if not exists public.admin_allowlist (
    id uuid primary key default gen_random_uuid(),
    email text not null unique,
    created_at timestamptz not null default now()
);

insert into public.admin_allowlist (email)
values ('aliarmanali5588@gmail.com')
on conflict (email) do nothing;

create unique index if not exists admin_allowlist_email_lower_idx
    on public.admin_allowlist (lower(email));

alter table public.admin_allowlist enable row level security;

-- No client role may read or write the allowlist. The SECURITY DEFINER
-- function below still reads it with the migration owner's privileges.
revoke all on table public.admin_allowlist from public, anon, authenticated;
grant all on table public.admin_allowlist to service_role;

create or replace function public.is_mavly_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
    select exists (
        select 1
        from auth.users u
        join public.admin_allowlist a
          on lower(a.email) = lower(u.email)
        where u.id = auth.uid()
          and u.email_confirmed_at is not null
          and lower(u.email) = lower(auth.jwt() ->> 'email')
    );
$$;

revoke all on function public.is_mavly_admin() from public;
grant execute on function public.is_mavly_admin() to authenticated;

comment on function public.is_mavly_admin() is
  'True only for the single allowlisted admin whose auth.users email is confirmed and whose JWT email matches. Used by RLS and SECURITY DEFINER analytics functions.';

-- Defense in depth: the admin may read every Totalum project row through RLS.
-- The existing owner-only SELECT policy is left untouched.
do $$
begin
    if exists (
        select 1
        from information_schema.tables
        where table_schema = 'public' and table_name = 'totalum_projects'
    ) then
        execute 'drop policy if exists "totalum_projects_select_admin" on public.totalum_projects';
        execute $policy$
            create policy "totalum_projects_select_admin"
                on public.totalum_projects
                for select
                to authenticated
                using (public.is_mavly_admin())
        $policy$;
    end if;
end $$;

-- Aggregate-only user metrics. No email/name/PII is returned, and the caller
-- must be the single admin. SECURITY DEFINER lets it count auth.users without
-- granting any client role access to the auth schema.
create or replace function public.admin_user_metrics(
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
    v_total bigint;
    v_new bigint;
begin
    if not public.is_mavly_admin() then
        raise exception 'not authorized' using errcode = '42501';
    end if;

    select count(*)::bigint
    into v_total
    from auth.users u
    where u.email is not null;

    select count(*)::bigint
    into v_new
    from auth.users u
    where u.email is not null
      and u.created_at >= p_from
      and u.created_at < p_to;

    return jsonb_build_object('total', v_total, 'new', v_new);
end;
$$;

revoke all on function public.admin_user_metrics(timestamptz, timestamptz)
from public;
grant execute on function public.admin_user_metrics(timestamptz, timestamptz)
to authenticated;

-- Bucketed registration counts for the user-growth chart. One row per bucket
-- in ascending time order. The last bucket is clamped to p_to.
create or replace function public.admin_user_series(
    p_from timestamptz,
    p_to timestamptz,
    p_bucket_seconds integer
)
returns table (bucket_start timestamptz, user_count bigint)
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
    select b.bucket_start, count(u.id)::bigint as user_count
    from (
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
    ) b
    left join auth.users u
      on u.email is not null
     and u.created_at >= b.bucket_start
     and u.created_at < b.bucket_end
    group by b.bucket_start
    order by b.bucket_start;
end;
$$;

revoke all on function public.admin_user_series(
    timestamptz,
    timestamptz,
    integer
) from public;
grant execute on function public.admin_user_series(
    timestamptz,
    timestamptz,
    integer
) to authenticated;

commit;
