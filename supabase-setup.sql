-- ============================================================
--  Atiley Cephas portfolio: gallery backend (run ONCE)
--  Supabase dashboard -> SQL Editor -> New query -> paste -> Run
--
--  1) Change the email on the line marked  <<< YOUR ADMIN EMAIL >>>
--     to the email you will log in with. Only this account can
--     upload, edit or delete.
--  2) Everyone else can only VIEW the gallery.
-- ============================================================

-- Table that lists every gallery item
create table if not exists public.gallery_items (
  id          uuid primary key default gen_random_uuid(),
  category    text not null check (category in ('net','hw','ux')),
  kind        text not null check (kind in ('image','video')),
  title       text not null default '',
  file_path   text not null,
  thumb_path  text,
  created_at  timestamptz not null default now()
);

-- Keep the admin email in one place
create or replace function public.is_gallery_admin() returns boolean
language sql stable as $$
  select coalesce(auth.jwt() ->> 'email', '') = lower('cephasatiley@gmail.com')  -- <<< YOUR ADMIN EMAIL >>>
$$;

alter table public.gallery_items enable row level security;

drop policy if exists "gallery: public can view"   on public.gallery_items;
drop policy if exists "gallery: admin can insert"  on public.gallery_items;
drop policy if exists "gallery: admin can update"  on public.gallery_items;
drop policy if exists "gallery: admin can delete"  on public.gallery_items;

create policy "gallery: public can view"  on public.gallery_items
  for select to anon, authenticated using (true);
create policy "gallery: admin can insert" on public.gallery_items
  for insert to authenticated with check (public.is_gallery_admin());
create policy "gallery: admin can update" on public.gallery_items
  for update to authenticated using (public.is_gallery_admin()) with check (public.is_gallery_admin());
create policy "gallery: admin can delete" on public.gallery_items
  for delete to authenticated using (public.is_gallery_admin());

-- Storage bucket for the photos and videos (public so visitors can see them)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('gallery', 'gallery', true, 52428800, array['image/*','video/*'])
on conflict (id) do update
  set public = true, file_size_limit = 52428800, allowed_mime_types = array['image/*','video/*'];

drop policy if exists "gallery files: public can view"  on storage.objects;
drop policy if exists "gallery files: admin can upload" on storage.objects;
drop policy if exists "gallery files: admin can update" on storage.objects;
drop policy if exists "gallery files: admin can delete" on storage.objects;

create policy "gallery files: public can view" on storage.objects
  for select to anon, authenticated using (bucket_id = 'gallery');
create policy "gallery files: admin can upload" on storage.objects
  for insert to authenticated with check (bucket_id = 'gallery' and public.is_gallery_admin());
create policy "gallery files: admin can update" on storage.objects
  for update to authenticated using (bucket_id = 'gallery' and public.is_gallery_admin());
create policy "gallery files: admin can delete" on storage.objects
  for delete to authenticated using (bucket_id = 'gallery' and public.is_gallery_admin());
