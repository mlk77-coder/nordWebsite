-- Remove the dangerous "Anyone can manage settings" policy
DROP POLICY IF EXISTS "Anyone can manage settings" ON public.settings;

-- Keep the existing SELECT policy for public viewing of certain settings
-- (The "Settings are viewable by everyone" policy can remain for non-sensitive settings)

-- Add secure policies for authenticated operations
CREATE POLICY "Only authenticated users can create settings"
ON public.settings
FOR INSERT
TO authenticated
WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Only authenticated users can update settings"
ON public.settings
FOR UPDATE
TO authenticated
USING (auth.uid() IS NOT NULL)
WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Only authenticated users can delete settings"
ON public.settings
FOR DELETE
TO authenticated
USING (auth.uid() IS NOT NULL);