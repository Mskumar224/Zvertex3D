BEGIN;
ALTER TABLE public.orders ADD COLUMN IF NOT EXISTS advance_payment_reference text;
CREATE UNIQUE INDEX IF NOT EXISTS zv_payment_reference_unique ON public.orders (advance_payment_reference) WHERE advance_payment_reference IS NOT NULL;
-- Avoid truncating sequence numbers after 99999.
-- Use a minimum width rather than a fixed width for arbitrarily large sequences.
CREATE OR REPLACE FUNCTION public.zv_next_quote() RETURNS text LANGUAGE plpgsql SET search_path=public AS $$
DECLARE n text;
BEGIN n:=nextval('public.zv_quote_seq')::text; RETURN 'ZV-QT-'||to_char(now() AT TIME ZONE 'Asia/Kolkata','YYYY')||'-'||lpad(n,greatest(5,length(n)),'0'); END; $$;
ALTER TABLE public.orders ALTER COLUMN quotation_number SET DEFAULT public.zv_next_quote();
COMMIT;
