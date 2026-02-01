-- Remove the policy that makes all settings publicly readable
DROP POLICY IF EXISTS "Settings are viewable by everyone" ON public.settings;

-- Add policy to restrict direct settings access to authenticated users only
CREATE POLICY "Only authenticated users can view settings"
ON public.settings
FOR SELECT
TO authenticated
USING (auth.uid() IS NOT NULL);

-- Create a security definer function to safely expose only non-sensitive offer settings to public
CREATE OR REPLACE FUNCTION public.get_public_offer_settings()
RETURNS TABLE(key text, value jsonb)
LANGUAGE SQL
SECURITY DEFINER
STABLE
SET search_path = public
AS $$
  SELECT s.key, s.value 
  FROM public.settings s
  WHERE s.key IN ('offer_active', 'offer_percentage', 'offer_duration')
$$;

-- Grant execute permission to anonymous users for the public function
GRANT EXECUTE ON FUNCTION public.get_public_offer_settings() TO anon;
GRANT EXECUTE ON FUNCTION public.get_public_offer_settings() TO authenticated;