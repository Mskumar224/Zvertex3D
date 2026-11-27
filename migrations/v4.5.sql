-- Public catalog images only; never upload customer or confidential files here.
alter table public.vendors add column if not exists business_address text;
insert into storage.buckets (id,name,public,file_size_limit,allowed_mime_types)
values ('vendor-catalog-images','vendor-catalog-images',true,2097152,array['image/jpeg','image/png','image/webp'])
on conflict (id) do update set public=true,file_size_limit=2097152,allowed_mime_types=excluded.allowed_mime_types;
-- No anonymous write policies; uploads are authorized by the backend.
