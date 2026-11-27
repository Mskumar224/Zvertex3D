alter table public.orders add column if not exists production_brief text;
alter table public.orders add column if not exists assignment_history jsonb not null default '[]'::jsonb;
update storage.buckets set file_size_limit=greatest(coalesce(file_size_limit,7340032),7340032) where id='vendor-portfolio' and public=false;
