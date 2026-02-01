-- Add pricing settings to the settings table
INSERT INTO public.settings (key, value, description) VALUES
  ('pricing_starter_nok', '1999', 'Base price for Starter plan in Norwegian Krone'),
  ('pricing_professional_nok', '3999', 'Base price for Professional plan in Norwegian Krone'),
  ('pricing_enterprise_nok', '7999', 'Base price for Enterprise plan in Norwegian Krone')
ON CONFLICT (key) DO NOTHING;

-- Add exchange rates (NOK to other currencies)
INSERT INTO public.settings (key, value, description) VALUES
  ('exchange_rate_nok_usd', '0.092', 'Exchange rate from NOK to USD'),
  ('exchange_rate_nok_eur', '0.084', 'Exchange rate from NOK to EUR'),
  ('exchange_rate_nok_aed', '0.337', 'Exchange rate from NOK to AED'),
  ('exchange_rate_nok_sek', '0.98', 'Exchange rate from NOK to SEK'),
  ('exchange_rate_nok_dkk', '0.63', 'Exchange rate from NOK to DKK')
ON CONFLICT (key) DO NOTHING;