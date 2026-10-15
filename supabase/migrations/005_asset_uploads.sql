-- Public portfolio images / CVs. Writes require the same authenticated access as admin content.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('portfolio-assets', 'portfolio-assets', true, 10485760, array['application/pdf', 'image/jpeg', 'image/png', 'image/webp', 'image/gif'])
on conflict (id) do update set public = excluded.public, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "portfolio_assets_insert" on storage.objects;
create policy "portfolio_assets_insert" on storage.objects for insert to authenticated
with check (bucket_id = 'portfolio-assets' and (storage.foldername(name))[1] = (select auth.uid())::text);
