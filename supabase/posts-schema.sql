-- Run this in Supabase: SQL Editor → New query → paste → Run
-- This is separate from subscribers.sql, run both if you haven't already.

create table if not exists posts (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  excerpt text,
  content text not null,
  published boolean not null default true,
  published_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

alter table posts enable row level security;

-- The public (your live site) can only read posts marked published.
-- There is no public insert/update/delete policy, so nobody can write
-- through the API. You add and edit posts yourself from the Supabase
-- Table Editor, where your logged-in session bypasses this restriction.
create policy "Allow public read of published posts"
  on posts
  for select
  to anon
  using (published = true);

-- How to publish a new post:
-- 1. Table Editor → posts → Insert row
-- 2. slug: short-url-safe-name (e.g. "why-most-ai-projects-fail")
-- 3. title: the real title
-- 4. excerpt: one or two sentence teaser (shown on the list page)
-- 5. content: the full post. Leave a blank line between paragraphs,
--    that blank line is what splits it into separate paragraphs on the page.
-- 6. published: true (leave as false to save a draft without it going live)
-- 7. published_at: set to now, or backdate/postdate as you like
