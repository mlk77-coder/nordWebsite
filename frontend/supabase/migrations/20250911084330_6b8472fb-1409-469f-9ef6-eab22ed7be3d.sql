-- Remove the dangerous "Anyone can manage blogs" policy
DROP POLICY IF EXISTS "Anyone can manage blogs" ON public.blogs;

-- Keep the existing SELECT policy for public viewing
-- (The "Blogs are viewable by everyone" policy is fine)

-- Add secure policies for authenticated operations
CREATE POLICY "Only authenticated users can create blogs"
ON public.blogs
FOR INSERT
TO authenticated
WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Only authenticated users can update blogs"
ON public.blogs
FOR UPDATE
TO authenticated
USING (auth.uid() IS NOT NULL)
WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Only authenticated users can delete blogs"
ON public.blogs
FOR DELETE
TO authenticated
USING (auth.uid() IS NOT NULL);