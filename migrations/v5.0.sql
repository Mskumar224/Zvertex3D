-- Public catalog images only; guest and staged catalog uploads stay private.
update storage.buckets set file_size_limit=7340032 where id='vendor-catalog-images';
update storage.buckets set file_size_limit=greatest(coalesce(file_size_limit,7340032),7340032) where id='customer-uploads' and public=false;
