-- =====================================================================
-- Eric Lazarus Ltd — database schema
-- Run this once in your Supabase project:  SQL Editor → New query → Run
-- =====================================================================

-- ---------- Training applications (the main form) ----------
create table if not exists public.training_applications (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  first_name text not null,
  surname text not null,
  other_names text,
  email text not null,
  date_of_birth text not null,
  age_range text not null,
  gender text not null,
  nin text not null,
  marital_status text not null,
  whatsapp_number text not null,
  education text not null,
  state_of_residence text not null,
  state_of_origin text not null,
  lga_of_origin text not null,
  lga_of_residence text not null,
  residential_address text not null,
  proficiency text not null,
  skill_frequency text not null,
  selection_reason text not null,
  guarantor_details text not null,
  guarantor_phone text not null,
  guarantor_relationship text not null,
  dress_decently text not null,
  photo_url text
);

-- ---------- Contact form ----------
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  phone text,
  message text not null
);

-- ---------- General course registration (homepage) ----------
create table if not exists public.training_registrations (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  full_name text not null,
  email text not null,
  phone text not null,
  course text not null,
  message text
);

-- ---------- Row Level Security ----------
alter table public.training_applications enable row level security;
alter table public.contact_messages       enable row level security;
alter table public.training_registrations enable row level security;

-- Allow the public site (anon key) to INSERT only. Reading is done
-- server-side with the secret key, so no public SELECT policy is added.
drop policy if exists "public insert applications" on public.training_applications;
create policy "public insert applications"
  on public.training_applications for insert to anon with check (true);

drop policy if exists "public insert contact" on public.contact_messages;
create policy "public insert contact"
  on public.contact_messages for insert to anon with check (true);

drop policy if exists "public insert registrations" on public.training_registrations;
create policy "public insert registrations"
  on public.training_registrations for insert to anon with check (true);

-- ---------- Storage bucket for passport photos ----------
insert into storage.buckets (id, name, public)
values ('passport-photos', 'passport-photos', true)
on conflict (id) do nothing;

-- Anyone (anon) can upload; anyone can read (bucket is public).
drop policy if exists "public upload passports" on storage.objects;
create policy "public upload passports"
  on storage.objects for insert to anon
  with check (bucket_id = 'passport-photos');

drop policy if exists "public read passports" on storage.objects;
create policy "public read passports"
  on storage.objects for select to anon
  using (bucket_id = 'passport-photos');
