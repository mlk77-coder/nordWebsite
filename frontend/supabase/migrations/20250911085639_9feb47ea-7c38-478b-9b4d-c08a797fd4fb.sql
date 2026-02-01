-- Remove the dangerous "Anyone can manage pricing plans" policy
DROP POLICY IF EXISTS "Anyone can manage pricing plans" ON public.pricing_plans;

-- Keep the existing SELECT policy for public viewing of pricing plans
-- (The "Pricing plans are viewable by everyone" policy can remain)

-- Add secure policies for authenticated operations
CREATE POLICY "Only authenticated users can create pricing plans"
ON public.pricing_plans
FOR INSERT
TO authenticated
WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Only authenticated users can update pricing plans"
ON public.pricing_plans
FOR UPDATE
TO authenticated
USING (auth.uid() IS NOT NULL)
WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Only authenticated users can delete pricing plans"
ON public.pricing_plans
FOR DELETE
TO authenticated
USING (auth.uid() IS NOT NULL);