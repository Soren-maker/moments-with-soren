create table if not exists public.videos (
  id text primary key,
  title text not null,
  description text not null,
  content text not null,
  category text not null check (category in ('Travel', 'Drone', 'Ski', 'Family', 'Projects')),
  date date not null,
  thumbnail_url text not null,
  video_url text not null,
  featured boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists videos_date_idx on public.videos (date desc);
create index if not exists videos_category_idx on public.videos (category);
create index if not exists videos_featured_idx on public.videos (featured);

alter table public.videos enable row level security;

create policy "Public videos are readable"
on public.videos
for select
using (true);

-- For production, connect admin writes to Supabase Auth and replace this policy
-- with an authenticated-user or role-based rule.
create policy "Anonymous admin dashboard can manage videos"
on public.videos
for all
to anon
using (true)
with check (true);

-- This matches the requested no-account admin prototype. For a public
-- production deployment, place the dashboard behind site-level protection
-- or replace this with Supabase Auth / role-based policies.
