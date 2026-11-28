-- EMERGIO Education public website schema
-- Run in Supabase SQL Editor. Public visitors can INSERT only; they cannot read enquiries.

create extension if not exists pgcrypto;

create table if not exists public.programs (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  description text,
  display_order integer not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.courses (
  id uuid primary key default gen_random_uuid(),
  program_id uuid references public.programs(id) on delete set null,
  title text not null,
  description text,
  target_group text,
  display_order integer not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  full_name text not null check (char_length(full_name) between 1 and 100),
  email text check (email is null or char_length(email) <= 254),
  phone text not null check (char_length(phone) between 5 and 30),
  country text check (country is null or char_length(country) <= 100),
  grade text check (grade is null or char_length(grade) <= 30),
  program text check (program is null or char_length(program) <= 150),
  message text check (message is null or char_length(message) <= 1500),
  consent boolean not null default false,
  status text not null default 'new' check (status in ('new','contacted','closed')),
  created_at timestamptz not null default now()
);

create table if not exists public.demo_bookings (
  id uuid primary key default gen_random_uuid(),
  parent_name text not null check (char_length(parent_name) between 1 and 100),
  student_name text check (student_name is null or char_length(student_name) <= 100),
  email text check (email is null or char_length(email) <= 254),
  phone text not null check (char_length(phone) between 5 and 30),
  country text check (country is null or char_length(country) <= 100),
  grade text check (grade is null or char_length(grade) <= 30),
  program text check (program is null or char_length(program) <= 150),
  preferred_time text check (preferred_time is null or char_length(preferred_time) <= 150),
  consent boolean not null default false,
  status text not null default 'new' check (status in ('new','contacted','scheduled','closed')),
  created_at timestamptz not null default now()
);

create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  student_name text,
  parent_name text,
  feedback text not null,
  rating integer check (rating between 1 and 5),
  is_published boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.programs enable row level security;
alter table public.courses enable row level security;
alter table public.enquiries enable row level security;
alter table public.demo_bookings enable row level security;
alter table public.testimonials enable row level security;

-- Public read access only to published catalogue content.
create policy "Public can read published programs"
on public.programs for select to anon, authenticated
using (is_published = true);

create policy "Public can read published courses"
on public.courses for select to anon, authenticated
using (is_published = true);

create policy "Public can read published testimonials"
on public.testimonials for select to anon, authenticated
using (is_published = true);

-- Public visitors can submit enquiries, but cannot read, update or delete them.
create policy "Public can submit enquiries"
on public.enquiries for insert to anon, authenticated
with check (
  consent = true
  and char_length(full_name) between 1 and 100
  and char_length(phone) between 5 and 30
);

create policy "Public can request demo classes"
on public.demo_bookings for insert to anon, authenticated
with check (
  consent = true
  and char_length(parent_name) between 1 and 100
  and char_length(phone) between 5 and 30
);

-- No SELECT policy is intentionally created for enquiries or demo_bookings.
-- Keep the Supabase service-role key on trusted servers only.
-- Add CAPTCHA / Edge Function rate limiting before public production launch.

insert into public.programs (slug,title,description,display_order)
values
('school-tuition','Complete School Tuition','Online tuition support for KG to Grade 12.',1),
('language-mastery','Language Mastery','LingoVerse and Qalam language programmes.',2),
('stemvision','STEMVision','Science, mathematics, technology and innovation learning.',3)
on conflict (slug) do nothing;
