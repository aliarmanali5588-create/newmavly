-- Mavly: repair totalum_projects owner-only RLS so authenticated users can
-- insert their own projects.
--
-- Why this exists: the launch route wrote through a client whose configured key
-- was not a service-role key, so the INSERT executed as `anon` against an
-- RLS-enabled table. The only INSERT policy was `to authenticated`, so Postgres
-- answered `new row violates row-level security policy for table
-- "totalum_projects"`. This migration is idempotent and can be re-run safely.
--
-- Security model:
--   * ownership column is public.totalum_projects.owner_id (uuid, references
--     auth.users).
--   * a row may only be inserted when auth.uid() = owner_id.
--   * anon has no write access at all.
--   * existing SELECT / UPDATE / DELETE policies are left exactly as they are;
--     only missing ones are added.

begin;

-- Fail loudly (instead of creating policies on the wrong shape) when the
-- ownership column is not the one this repair expects.
do $$
begin
  if not exists (
    select 1
    from information_schema.tables
    where table_schema = 'public' and table_name = 'totalum_projects'
  ) then
    raise exception
      'public.totalum_projects is missing. Apply 001_totalum_projects.sql first.';
  end if;

  if not exists (
    select 1
    from information_schema.columns
    where table_schema = 'public'
      and table_name = 'totalum_projects'
      and column_name = 'owner_id'
  ) then
    raise exception
      'public.totalum_projects.owner_id is missing; this repair expects owner_id to hold the auth.users id.';
  end if;
end $$;

alter table public.totalum_projects enable row level security;

-- Replace every existing INSERT policy on this one table. Other operations are
-- untouched, and no permissive rule for anon or public is left behind.
do $$
declare
  existing_policy record;
begin
  for existing_policy in
    select policyname
    from pg_policies
    where schemaname = 'public'
      and tablename = 'totalum_projects'
      and cmd = 'INSERT'
  loop
    execute format(
      'drop policy %I on public.totalum_projects',
      existing_policy.policyname
    );
  end loop;
end $$;

create policy "totalum_projects_insert_own"
  on public.totalum_projects
  for insert
  to authenticated
  with check (auth.uid() = owner_id);

-- If the table was created outside 001, the remaining owner-scoped policies may
-- be missing entirely. Add only what does not exist: an existing SELECT,
-- UPDATE or DELETE policy is never replaced or relaxed.
do $$
begin
  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'totalum_projects' and cmd = 'SELECT'
  ) then
    execute $policy$
      create policy "totalum_projects_select_own"
        on public.totalum_projects
        for select
        to authenticated
        using (auth.uid() = owner_id)
    $policy$;
  end if;

  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'totalum_projects' and cmd = 'UPDATE'
  ) then
    execute $policy$
      create policy "totalum_projects_update_own"
        on public.totalum_projects
        for update
        to authenticated
        using (auth.uid() = owner_id)
        with check (auth.uid() = owner_id)
    $policy$;
  end if;

  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'totalum_projects' and cmd = 'DELETE'
  ) then
    execute $policy$
      create policy "totalum_projects_delete_own"
        on public.totalum_projects
        for delete
        to authenticated
        using (auth.uid() = owner_id)
    $policy$;
  end if;
end $$;

-- Defense in depth: table privileges must not be broader than the policies.
revoke insert, update, delete on public.totalum_projects from anon;
grant select, insert, update, delete on public.totalum_projects to authenticated;
grant all on public.totalum_projects to service_role;

comment on policy "totalum_projects_insert_own" on public.totalum_projects is
  'Authenticated users may insert a project only when owner_id equals auth.uid().';

commit;
