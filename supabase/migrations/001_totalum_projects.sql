-- Mavly + Totalum per-user project ownership mapping
-- Execute this migration in your Supabase SQL Editor before launching live Totalum projects.

create table if not exists public.totalum_projects (
  id uuid primary key default gen_random_uuid(),
  project_id text not null unique,
  requested_project_id text,
  owner_id uuid not null references auth.users (id) on delete cascade,
  owner_email text not null,
  ownership_hmac text not null,
  label text not null,
  description text,
  default_tier text not null default 'auto'
    check (default_tier in ('auto', 'cheap', 'normal', 'expensive')),
  credit_limits jsonb not null default '{"maxDevelopmentCreditsPerMonth":250,"maxInfrastructureCreditsPerMonth":50}'::jsonb,
  agent_status text not null default 'queued',
  preview_url text,
  production_url text,
  deployment_status text not null default 'not_deployed',
  last_build_error text,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_totalum_projects_owner_id
  on public.totalum_projects (owner_id, updated_at desc);

create index if not exists idx_totalum_projects_owner_project
  on public.totalum_projects (owner_id, project_id);

alter table public.totalum_projects enable row level security;

drop policy if exists "totalum_projects_select_own" on public.totalum_projects;
create policy "totalum_projects_select_own"
  on public.totalum_projects
  for select
  to authenticated
  using (auth.uid() = owner_id);

drop policy if exists "totalum_projects_insert_own" on public.totalum_projects;
create policy "totalum_projects_insert_own"
  on public.totalum_projects
  for insert
  to authenticated
  with check (auth.uid() = owner_id);

drop policy if exists "totalum_projects_update_own" on public.totalum_projects;
create policy "totalum_projects_update_own"
  on public.totalum_projects
  for update
  to authenticated
  using (auth.uid() = owner_id)
  with check (auth.uid() = owner_id);

drop policy if exists "totalum_projects_delete_own" on public.totalum_projects;
create policy "totalum_projects_delete_own"
  on public.totalum_projects
  for delete
  to authenticated
  using (auth.uid() = owner_id);

create or replace function public.set_totalum_projects_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

drop trigger if exists trg_totalum_projects_updated_at on public.totalum_projects;
create trigger trg_totalum_projects_updated_at
  before update on public.totalum_projects
  for each row
  execute function public.set_totalum_projects_updated_at();
