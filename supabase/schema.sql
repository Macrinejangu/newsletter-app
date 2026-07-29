-- Run this in Supabase: Project → SQL Editor → New query → paste → Run

create table if not exists subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  created_at timestamptz not null default now(),
  confirmed boolean not null default true,
  source text default 'portfolio'
);

-- Row Level Security: locked down by default, only allow anonymous INSERT.
-- Nobody can read, update, or delete the list through the public API key.
alter table subscribers enable row level security;

create policy "Allow public signup"
  on subscribers
  for insert
  to anon
  with check (true);

-- No select/update/delete policy for anon = those stay blocked.
-- You'll read the list from the Supabase Table Editor directly, or via
-- the service role key in a future admin-only export script.
