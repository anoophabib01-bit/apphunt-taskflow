-- Shared tables for all 4 apps (idempotent)

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Taskflow AI tables
create table if not exists public.tasks (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users on delete cascade not null,
  title text not null,
  description text,
  priority text not null default 'medium',
  deadline text,
  status text not null default 'pending',
  subtasks jsonb default '[]'::jsonb,
  category text not null default 'general',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.tasks enable row level security;

drop policy if exists "Users can view own tasks" on public.tasks;
drop policy if exists "Users can insert own tasks" on public.tasks;
drop policy if exists "Users can update own tasks" on public.tasks;
drop policy if exists "Users can delete own tasks" on public.tasks;

create policy "Users can view own tasks" on public.tasks
  for select using (auth.uid() = user_id);
create policy "Users can insert own tasks" on public.tasks
  for insert with check (auth.uid() = user_id);
create policy "Users can update own tasks" on public.tasks
  for update using (auth.uid() = user_id);
create policy "Users can delete own tasks" on public.tasks
  for delete using (auth.uid() = user_id);

drop index if exists idx_tasks_user_id;
create index idx_tasks_user_id on public.tasks(user_id);

-- Profiles (shared across all apps)
create table if not exists public.profiles (
  id uuid references auth.users on delete cascade primary key,
  email text,
  full_name text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.profiles enable row level security;

drop policy if exists "Users can view own profile" on public.profiles;
drop policy if exists "Users can update own profile" on public.profiles;
drop policy if exists "Users can insert own profile" on public.profiles;

create policy "Users can view own profile" on public.profiles
  for select using (auth.uid() = id);
create policy "Users can update own profile" on public.profiles
  for update using (auth.uid() = id);
create policy "Users can insert own profile" on public.profiles
  for insert with check (auth.uid() = id);

-- Reconcilr tables
create table public.reconciliations (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users on delete cascade not null,
  name text not null default 'Reconciliation',
  status text not null default 'pending',
  total_transactions integer default 0,
  matched_count integer default 0,
  unmatched_count integer default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.reconciliations enable row level security;

drop policy if exists "Users can view own reconciliations" on public.reconciliations;
drop policy if exists "Users can insert own reconciliations" on public.reconciliations;
drop policy if exists "Users can update own reconciliations" on public.reconciliations;
drop policy if exists "Users can delete own reconciliations" on public.reconciliations;

create policy "Users can view own reconciliations" on public.reconciliations
  for select using (auth.uid() = user_id);
create policy "Users can insert own reconciliations" on public.reconciliations
  for insert with check (auth.uid() = user_id);
create policy "Users can update own reconciliations" on public.reconciliations
  for update using (auth.uid() = user_id);
create policy "Users can delete own reconciliations" on public.reconciliations
  for delete using (auth.uid() = user_id);

drop index if exists idx_reconciliations_user_id;
create index idx_reconciliations_user_id on public.reconciliations(user_id);

create table public.transactions (
  id uuid default gen_random_uuid() primary key,
  reconciliation_id uuid references public.reconciliations on delete cascade not null,
  user_id uuid references auth.users on delete cascade not null,
  date text not null,
  processor text not null,
  processor_amount numeric not null,
  bank_amount numeric,
  status text not null default 'unmatched',
  notes text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.transactions enable row level security;

drop policy if exists "Users can view own transactions" on public.transactions;
drop policy if exists "Users can insert own transactions" on public.transactions;
drop policy if exists "Users can update own transactions" on public.transactions;
drop policy if exists "Users can delete own transactions" on public.transactions;

create policy "Users can view own transactions" on public.transactions
  for select using (auth.uid() = user_id);
create policy "Users can insert own transactions" on public.transactions
  for insert with check (auth.uid() = user_id);
create policy "Users can update own transactions" on public.transactions
  for update using (auth.uid() = user_id);
create policy "Users can delete own transactions" on public.transactions
  for delete using (auth.uid() = user_id);

drop index if exists idx_transactions_reconciliation_id;
drop index if exists idx_transactions_user_id;
create index idx_transactions_reconciliation_id on public.transactions(reconciliation_id);
create index idx_transactions_user_id on public.transactions(user_id);

-- SubscriptionGuard tables
create table public.subscriptions (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users on delete cascade not null,
  service_name text not null,
  amount numeric not null,
  cycle text not null default 'monthly',
  status text not null default 'active',
  next_billing_date text,
  category text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.subscriptions enable row level security;

drop policy if exists "Users can view own subscriptions" on public.subscriptions;
drop policy if exists "Users can insert own subscriptions" on public.subscriptions;
drop policy if exists "Users can update own subscriptions" on public.subscriptions;
drop policy if exists "Users can delete own subscriptions" on public.subscriptions;

create policy "Users can view own subscriptions" on public.subscriptions
  for select using (auth.uid() = user_id);
create policy "Users can insert own subscriptions" on public.subscriptions
  for insert with check (auth.uid() = user_id);
create policy "Users can update own subscriptions" on public.subscriptions
  for update using (auth.uid() = user_id);
create policy "Users can delete own subscriptions" on public.subscriptions
  for delete using (auth.uid() = user_id);

drop index if exists idx_subscriptions_user_id;
create index idx_subscriptions_user_id on public.subscriptions(user_id);

create table public.savings_log (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users on delete cascade not null,
  subscription_id uuid references public.subscriptions on delete set null,
  action text not null,
  amount_saved numeric,
  date text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.savings_log enable row level security;

drop policy if exists "Users can view own savings log" on public.savings_log;
drop policy if exists "Users can insert own savings log" on public.savings_log;

create policy "Users can view own savings log" on public.savings_log
  for select using (auth.uid() = user_id);
create policy "Users can insert own savings log" on public.savings_log
  for insert with check (auth.uid() = user_id);

drop index if exists idx_savings_log_user_id;
create index idx_savings_log_user_id on public.savings_log(user_id);

-- Repostr tables
create table public.video_projects (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users on delete cascade not null,
  source_url text,
  title text not null,
  status text not null default 'processing',
  total_duration integer,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.video_projects enable row level security;

drop policy if exists "Users can view own projects" on public.video_projects;
drop policy if exists "Users can insert own projects" on public.video_projects;
drop policy if exists "Users can update own projects" on public.video_projects;
drop policy if exists "Users can delete own projects" on public.video_projects;

create policy "Users can view own projects" on public.video_projects
  for select using (auth.uid() = user_id);
create policy "Users can insert own projects" on public.video_projects
  for insert with check (auth.uid() = user_id);
create policy "Users can update own projects" on public.video_projects
  for update using (auth.uid() = user_id);
create policy "Users can delete own projects" on public.video_projects
  for delete using (auth.uid() = user_id);

drop index if exists idx_video_projects_user_id;
create index idx_video_projects_user_id on public.video_projects(user_id);

create table public.clips (
  id uuid default gen_random_uuid() primary key,
  project_id uuid references public.video_projects on delete cascade not null,
  user_id uuid references auth.users on delete cascade not null,
  title text not null,
  caption text,
  duration_start integer not null,
  duration_end integer not null,
  platform text not null default 'tiktok',
  status text not null default 'ready',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.clips enable row level security;

drop policy if exists "Users can view own clips" on public.clips;
drop policy if exists "Users can insert own clips" on public.clips;
drop policy if exists "Users can update own clips" on public.clips;
drop policy if exists "Users can delete own clips" on public.clips;

create policy "Users can view own clips" on public.clips
  for select using (auth.uid() = user_id);
create policy "Users can insert own clips" on public.clips
  for insert with check (auth.uid() = user_id);
create policy "Users can update own clips" on public.clips
  for update using (auth.uid() = user_id);
create policy "Users can delete own clips" on public.clips
  for delete using (auth.uid() = user_id);

drop index if exists idx_clips_project_id;
drop index if exists idx_clips_user_id;
create index idx_clips_project_id on public.clips(project_id);
create index idx_clips_user_id on public.clips(user_id);

-- Auto-create profile on signup
drop trigger if exists on_auth_user_created on auth.users;
drop function if exists public.handle_new_user;

create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, full_name)
  values (new.id, new.email, new.raw_user_meta_data->>'full_name');
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
