-- Read-only inspection of totalum_projects authorization state.
-- Run in the Supabase SQL editor when verifying that migration 002 is applied.

-- 1. Ownership column and RLS state.
select
  c.column_name,
  c.data_type,
  c.is_nullable,
  pg_get_expr(d.adbin, d.adrelid) as default_value
from information_schema.columns c
left join pg_attrdef d
  on d.adrelid = 'public.totalum_projects'::regclass
 and d.adnum = c.ordinal_position
where c.table_schema = 'public'
  and c.table_name = 'totalum_projects'
order by c.ordinal_position;

select relrowsecurity as rls_enabled,
       relforcerowsecurity as rls_forced
from pg_class
where oid = 'public.totalum_projects'::regclass;

-- 2. Every policy on the table.
select policyname,
       cmd,
       roles,
       qual as using_expression,
       with_check as with_check_expression
from pg_policies
where schemaname = 'public'
  and tablename = 'totalum_projects'
order by cmd, policyname;

-- 3. Table privileges per role (anon must not have INSERT/UPDATE/DELETE).
select grantee, privilege_type
from information_schema.role_table_grants
where table_schema = 'public'
  and table_name = 'totalum_projects'
order by grantee, privilege_type;

-- 4. Existing rows keep their owner (no row should have a null owner_id).
select count(*) as projects,
       count(*) filter (where owner_id is null) as rows_without_owner
from public.totalum_projects;
