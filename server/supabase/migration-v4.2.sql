begin;
alter table public.orders alter column vendor_id drop not null, alter column asset_id drop not null;
alter table public.vendors add column if not exists auth_user_id uuid references auth.users(id);
create unique index if not exists vendors_auth_user_unique on public.vendors(auth_user_id);
commit;
