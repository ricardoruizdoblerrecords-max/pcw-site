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

-- ===== Team members & site settings =====
create table if not exists team_members (
  id uuid primary key default gen_random_uuid(),
  name text not null, role text, bio text, photo text,
  sort int not null default 0, published boolean not null default true,
  created_at timestamptz default now()
);
create table if not exists site_settings (key text primary key, value jsonb not null);
alter table team_members enable row level security;
alter table site_settings enable row level security;
drop policy if exists "team public read" on team_members;
drop policy if exists "team admin all" on team_members;
drop policy if exists "settings public read" on site_settings;
drop policy if exists "settings admin all" on site_settings;
create policy "team public read" on team_members for select using (true);
create policy "team admin all" on team_members for all to authenticated using (true) with check (true);
create policy "settings public read" on site_settings for select using (true);
create policy "settings admin all" on site_settings for all to authenticated using (true) with check (true);
insert into team_members (name, role, bio, photo, sort)
select * from (values
  ('Todd Morrison', 'Principal Owner', 'With over 30 years of construction experience in the Vail Valley, Todd Morrison has built PCW into an industry leader known for taking on projects of all sizes, from complex mountain structures to expansive data centers. His hands-on leadership and commitment to quality have earned PCW a strong reputation for excellence. Outside work, Todd enjoys time with his family—Tyler, Scarlett, and Lexi—and his passions for boating, skiing, and live music.', 'assets/team/todd.webp', 0),
  ('Jose “Chewy” Rojas Lopez', 'President', 'Chewy Rojas, President of PCW, has been a Vail Valley fixture since 2006. Known for his management skills and integrity, Chewy leads with a commitment to quality and reliability, earning respect from his team, clients, and subcontractors alike. He is a dedicated family man to his wife, Iris, and their three children, Dolce, Little Chewy, and Marcos. Chewy''s leadership and work ethic continue to drive PCW''s success.', 'assets/team/chewy.webp', 1),
  ('Julio Ruiz', 'Senior Labor Foreman', 'Since joining PCW in 2017, Julio Ruiz has become known for his meticulous craftsmanship and leadership on job sites. His dedication to quality and eagerness to learn make him a valuable asset to PCW. Outside of work, Julio enjoys traveling with his wife, Martha, and is committed to continuous growth in his field.', 'assets/team/julio.webp', 2),
  ('Dana Hedrick', 'Office Manager & Assistant Project Manager', 'Dana Hedrick, a Vail Valley native and Colorado State University graduate, is PCW''s dedicated Office Manager. Known for her efficiency and "get-it-done" attitude, Dana ensures smooth operations at PCW. She is a proud dog mom to Mack and Tank and is an essential member of the team, known for her multitasking skills and unwavering commitment.', 'assets/team/dana.webp', 3),
  ('Tom Bogard', 'Project Supervisor', 'With five years at PCW and over 12 years in manufacturing, Tom Bogard brings a sharp eye for quality and detail to his role as Project Supervisor. A former business owner and high school coach, Tom values the supportive, family-like environment at PCW. In his free time, he enjoys hiking, biking, and spending time with his family.', 'assets/team/tom.webp', 4),
  ('John Boles', 'Project Supervisor', 'John Boles brings over 40 years of high-end construction experience, including 35 years running Boles Construction. With his impressive background, John has been an important part of PCW for three years. Outside work, he enjoys Colorado''s outdoors, camping, hiking, and spending time with his grandchildren.', 'assets/team/john.webp', 5),
  ('Tanner Williams', 'Assistant Project Supervisor', 'Tanner Williams joined PCW as an Assistant Supervisor, bringing experience from growing up in construction and an Economics degree. He values PCW''s teamwork and family atmosphere. An outdoor enthusiast, Tanner enjoys dirt biking, camping, music, and time with his dog. His diverse skills and dedication are valuable assets to PCW.', 'assets/team/tanner.webp', 6),
  ('Rory O''Halloran', 'Project Manager', 'A construction veteran since 1969, Rory O''Halloran brings unmatched expertise to his role as Foreman at PCW. Known for his precise project timelines and excellent communication, Rory is a respected leader on job sites. He lives in New Castle with his wife, Vicki, and enjoys hunting, skiing, and spending time with his family.', 'assets/logo.png', 7),
  ('Tracy Hoff', 'Controller', 'With 19 years at PCW, Tracy Hoff is an integral part of our team, bringing over 30 years of financial management experience and an MBA to her role. Known for her expertise in forecasting and cash management, Tracy ensures smooth project operations from budgeting to final financial closeout. Outside of work, she and her husband enjoy travel, camping, boating, and have even built three homes in the Vail Valley as their own general contractors. Tracy is a valued member of the PCW team.', 'assets/logo.png', 8)
) as v(name, role, bio, photo, sort)
where not exists (select 1 from team_members);

-- ===== Admin user management (callable only by logged-in admins) =====
create or replace function admin_list_users() returns table(id uuid, email text, created_at timestamptz, last_sign_in_at timestamptz)
language sql security definer set search_path = public, auth as $$
  select u.id, u.email::text, u.created_at, u.last_sign_in_at from auth.users u order by u.created_at;
$$;
create or replace function admin_create_user(p_email text, p_password text) returns uuid
language plpgsql security definer set search_path = public, auth, extensions as $$
declare uid uuid := gen_random_uuid(); em text := lower(trim(p_email));
begin
  if auth.uid() is null then raise exception 'not allowed'; end if;
  if length(p_password) < 8 then raise exception 'Password must be at least 8 characters'; end if;
  if exists (select 1 from auth.users where lower(email) = em) then raise exception 'That email already exists'; end if;
  insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at, raw_app_meta_data, raw_user_meta_data, created_at, updated_at,
    confirmation_token, recovery_token, email_change_token_new, email_change, email_change_token_current, phone_change, phone_change_token, reauthentication_token)
  values ('00000000-0000-0000-0000-000000000000', uid, 'authenticated', 'authenticated', em, crypt(p_password, gen_salt('bf')), now(),
    '{"provider":"email","providers":["email"]}', '{}', now(), now(), '', '', '', '', '', '', '', '');
  insert into auth.identities (id, user_id, provider_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
  values (gen_random_uuid(), uid, uid::text, jsonb_build_object('sub', uid::text, 'email', em, 'email_verified', true), 'email', now(), now(), now());
  return uid;
end $$;
create or replace function admin_delete_user(p_id uuid) returns void
language plpgsql security definer set search_path = public, auth as $$
begin
  if auth.uid() is null then raise exception 'not allowed'; end if;
  if p_id = auth.uid() then raise exception 'You cannot delete your own account'; end if;
  delete from auth.users where id = p_id;
end $$;
revoke all on function admin_list_users(), admin_create_user(text, text), admin_delete_user(uuid) from public, anon;
grant execute on function admin_list_users(), admin_create_user(text, text), admin_delete_user(uuid) to authenticated;

-- Realtime for the admin panel
alter publication supabase_realtime add table public.requests;

-- Contact form fields
alter table public.requests add column if not exists first_name text, add column if not exists last_name text, add column if not exists company text, add column if not exists heard_from text;
