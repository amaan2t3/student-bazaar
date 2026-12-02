-- Run this once in the Supabase SQL editor. This migration keeps the earlier
-- resume_templates table intact and creates the production cv_templates table.
create table if not exists public.cv_templates (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  category text not null default 'Professional',
  file_type text not null default 'image',
  preview_image_url text,
  file_url text,
  tags text[] not null default '{}',
  pricing_type text not null default 'free' check (pricing_type in ('free', 'premium')),
  status text not null default 'inactive' check (status in ('active', 'inactive')),
  is_featured boolean not null default false,
  layout text not null default 'classic',
  accent_color text not null default '#0F172A',
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

grant usage on schema public to anon, authenticated;
grant select on public.cv_templates to anon, authenticated;
grant insert, update, delete on public.cv_templates to authenticated;

alter table public.cv_templates enable row level security;

drop policy if exists "Public can view active CV templates" on public.cv_templates;
create policy "Public can view active CV templates" on public.cv_templates for select to anon, authenticated using (status = 'active');

drop policy if exists "Admins can manage CV templates" on public.cv_templates;
create policy "Admins can manage CV templates" on public.cv_templates for all to authenticated
  using (exists (select 1 from public.profiles where id = auth.uid() and role = 'admin'))
  with check (exists (select 1 from public.profiles where id = auth.uid() and role = 'admin'));

insert into storage.buckets (id, name, public, file_size_limit)
values ('cv-template-files', 'cv-template-files', true, 52428800),
       ('cv-template-previews', 'cv-template-previews', true, 10485760),
       ('cv-edited-documents', 'cv-edited-documents', false, 52428800)
on conflict (id) do update set public = excluded.public, file_size_limit = excluded.file_size_limit;

drop policy if exists "Admins can upload CV template assets" on storage.objects;
create policy "Admins can upload CV template assets" on storage.objects for insert to authenticated
  with check (bucket_id in ('cv-template-files', 'cv-template-previews') and exists (select 1 from public.profiles where id = auth.uid() and role = 'admin'));

drop policy if exists "Anyone can view public CV template assets" on storage.objects;
create policy "Anyone can view public CV template assets" on storage.objects for select to public
  using (bucket_id in ('cv-template-files', 'cv-template-previews'));

drop policy if exists "Admins can manage CV template assets" on storage.objects;
create policy "Admins can manage CV template assets" on storage.objects for all to authenticated
  using (bucket_id in ('cv-template-files', 'cv-template-previews') and exists (select 1 from public.profiles where id = auth.uid() and role = 'admin'))
  with check (bucket_id in ('cv-template-files', 'cv-template-previews') and exists (select 1 from public.profiles where id = auth.uid() and role = 'admin'));

drop policy if exists "Users can manage their edited CV documents" on storage.objects;
create policy "Users can manage their edited CV documents" on storage.objects for all to authenticated
  using (bucket_id = 'cv-edited-documents' and owner_id = auth.uid()::text)
  with check (bucket_id = 'cv-edited-documents' and owner_id = auth.uid()::text);

-- The legacy table remains below for compatibility with installations that
-- already used the first version of the CV template feature.
create table if not exists public.resume_templates (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  layout text not null default 'classic',
  accent_color text not null default '#0F172A',
  preview_url text,
  template_url text,
  is_published boolean not null default false,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

insert into public.cv_templates (title, description, layout, accent_color, preview_image_url, file_url, status, created_by, created_at, updated_at)
select title, description, layout, accent_color, preview_url, template_url, case when is_published then 'active' else 'inactive' end, created_by, created_at, updated_at
from public.resume_templates
where not exists (select 1 from public.cv_templates);

-- RLS policies decide which rows are visible, but PostgREST still needs
-- table and schema privileges before it can evaluate those policies.
grant usage on schema public to anon, authenticated;
grant select on public.resume_templates to anon, authenticated;
grant insert, update, delete on public.resume_templates to authenticated;

alter table public.resume_templates enable row level security;

drop policy if exists "Public can view published resume templates" on public.resume_templates;
create policy "Public can view published resume templates"
  on public.resume_templates for select
  using (is_published = true);

drop policy if exists "Admins can manage resume templates" on public.resume_templates;
create policy "Admins can manage resume templates"
  on public.resume_templates for all
  using (exists (select 1 from public.profiles where id = auth.uid() and role = 'admin'))
  with check (exists (select 1 from public.profiles where id = auth.uid() and role = 'admin'));

insert into storage.buckets (id, name, public)
values ('resume-templates', 'resume-templates', true)
on conflict (id) do update set public = true;

drop policy if exists "Admins can upload resume templates" on storage.objects;
create policy "Admins can upload resume templates"
  on storage.objects for insert to authenticated
  with check (bucket_id = 'resume-templates' and exists (select 1 from public.profiles where id = auth.uid() and role = 'admin'));

drop policy if exists "Anyone can view resume templates" on storage.objects;
create policy "Anyone can view resume templates"
  on storage.objects for select to public
  using (bucket_id = 'resume-templates');

drop policy if exists "Admins can update resume templates" on storage.objects;
create policy "Admins can update resume templates"
  on storage.objects for update to authenticated
  using (bucket_id = 'resume-templates' and exists (select 1 from public.profiles where id = auth.uid() and role = 'admin'));

drop policy if exists "Admins can delete resume templates" on storage.objects;
create policy "Admins can delete resume templates"
  on storage.objects for delete to authenticated
  using (bucket_id = 'resume-templates' and exists (select 1 from public.profiles where id = auth.uid() and role = 'admin'));
