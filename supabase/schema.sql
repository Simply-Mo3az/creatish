-- Profiles table
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique not null check (username ~ '^[a-zA-Z0-9_]{3,20}$'),
  created_at timestamptz not null default now()
);

-- Videos table
create table if not exists public.videos (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  username text not null,
  caption text not null default '',
  video_url text not null,
  likes int not null default 0,
  created_at timestamptz not null default now()
);

-- Enable RLS
alter table public.profiles enable row level security;
alter table public.videos enable row level security;

-- Expose tables to Data API roles
grant usage on schema public to anon, authenticated;
grant select on public.profiles to anon, authenticated;
grant insert on public.profiles to authenticated;
grant select on public.videos to anon, authenticated;
grant insert on public.videos to authenticated;

-- Profiles policies
create policy "Public profiles are viewable by everyone"
  on public.profiles for select using (true);

create policy "Users can insert their own profile"
  on public.profiles for insert to authenticated
  with check ((select auth.uid()) = id);

-- Videos policies
create policy "Public videos are viewable by everyone"
  on public.videos for select using (true);

create policy "Users can insert their own videos"
  on public.videos for insert to authenticated
  with check ((select auth.uid()) = user_id);

-- Storage bucket & policies ("videos")
insert into storage.buckets (id, name, public)
values ('videos', 'videos', true)
on conflict (id) do nothing;

create policy "Public can read videos bucket"
  on storage.objects for select
  using (bucket_id = 'videos');

create policy "Authenticated users can upload to videos bucket"
  on storage.objects for insert to authenticated
  with check (bucket_id = 'videos' and (storage.foldername(name))[1] = (select auth.uid())::text);
