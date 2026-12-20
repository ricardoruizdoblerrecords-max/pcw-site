-- Run this once in Supabase: SQL Editor > New query > paste > Run.

create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  excerpt text default '',
  cat text default 'News',
  date date default current_date,
  image text,
  content text default '',
  published boolean default true,
  created_at timestamptz default now()
);

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  cat text default 'custom-homes',
  thumb text,
  images jsonb default '[]',
  location text,
  type text,
  size text,
  features jsonb default '[]',
  summary jsonb default '[]',
  architect text,
  designer text,
  partners text,
  managers text,
  published boolean default true,
  created_at timestamptz default now()
);

create table if not exists public.requests (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text,
  project_type text,
  message text not null,
  read boolean default false,
  created_at timestamptz default now()
);

alter table public.posts enable row level security;
alter table public.projects enable row level security;
alter table public.requests enable row level security;

-- Visitors: read content (also unpublished rows, used to hide static items) and send requests.
create policy "public read posts" on public.posts for select using (true);
create policy "public read projects" on public.projects for select using (true);
create policy "public send requests" on public.requests for insert to anon, authenticated
  with check (length(name) < 200 and length(email) < 200 and length(message) < 5000);

-- Logged-in admin: full control.
create policy "admin posts" on public.posts for all to authenticated using (true) with check (true);
create policy "admin projects" on public.projects for all to authenticated using (true) with check (true);
create policy "admin requests" on public.requests for all to authenticated using (true) with check (true);

-- Image storage
insert into storage.buckets (id, name, public) values ('media', 'media', true) on conflict (id) do nothing;
create policy "public read media" on storage.objects for select using (bucket_id = 'media');
create policy "admin upload media" on storage.objects for insert to authenticated with check (bucket_id = 'media');
create policy "admin update media" on storage.objects for update to authenticated using (bucket_id = 'media');
create policy "admin delete media" on storage.objects for delete to authenticated using (bucket_id = 'media');
