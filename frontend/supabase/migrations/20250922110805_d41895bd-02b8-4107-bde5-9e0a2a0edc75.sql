-- Create public function to get pricing-related settings without authentication
CREATE OR REPLACE FUNCTION public.get_public_pricing_settings()
RETURNS TABLE(key text, value jsonb)
LANGUAGE sql
STABLE SECURITY DEFINER 
SET search_path = 'public'
AS $$
  SELECT s.key, s.value 
  FROM public.settings s
  WHERE s.key IN (
    'pricing_starter_nok', 
    'pricing_professional_nok', 
    'pricing_enterprise_nok',
    'exchange_rate_nok_usd', 
    'exchange_rate_nok_eur', 
    'exchange_rate_nok_aed',
    'exchange_rate_nok_sek', 
    'exchange_rate_nok_dkk'
  )
$$;