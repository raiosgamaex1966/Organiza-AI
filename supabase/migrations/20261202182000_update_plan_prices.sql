-- Update plan prices: Mensal R$ 47,90 (4790 cents) and Anual R$ 479,00 (47900 cents, 2 months free)
UPDATE public.plans
SET price_cents = 4790
WHERE price_cents = 2990 OR slug IN ('mensal', 'monthly');

UPDATE public.plans
SET price_cents = 47900
WHERE price_cents = 29700 OR slug IN ('anual', 'yearly', 'annual');
