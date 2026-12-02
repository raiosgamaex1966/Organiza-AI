-- Add pago status to despesas and transacoes (default true so existing & WhatsApp entries remain paid)
ALTER TABLE public.despesas
  ADD COLUMN IF NOT EXISTS pago boolean NOT NULL DEFAULT true;

ALTER TABLE public.transacoes
  ADD COLUMN IF NOT EXISTS pago boolean NOT NULL DEFAULT true;
