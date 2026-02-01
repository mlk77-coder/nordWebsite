-- Create downloadable_resources table
CREATE TABLE public.downloadable_resources (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  type TEXT NOT NULL,
  file_url TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.downloadable_resources ENABLE ROW LEVEL SECURITY;

-- Create policies for public viewing
CREATE POLICY "Resources are viewable by everyone" 
ON public.downloadable_resources 
FOR SELECT 
USING (true);

-- Create policies for authenticated users to manage resources
CREATE POLICY "Only authenticated users can create resources" 
ON public.downloadable_resources 
FOR INSERT 
WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Only authenticated users can update resources" 
ON public.downloadable_resources 
FOR UPDATE 
USING (auth.uid() IS NOT NULL);

CREATE POLICY "Only authenticated users can delete resources" 
ON public.downloadable_resources 
FOR DELETE 
USING (auth.uid() IS NOT NULL);

-- Create trigger for automatic timestamp updates
CREATE TRIGGER update_downloadable_resources_updated_at
BEFORE UPDATE ON public.downloadable_resources
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Create storage bucket for resource files
INSERT INTO storage.buckets (id, name, public) VALUES ('resource-files', 'resource-files', true);

-- Create storage policies for resource files
CREATE POLICY "Resource files are publicly accessible" 
ON storage.objects 
FOR SELECT 
USING (bucket_id = 'resource-files');

CREATE POLICY "Authenticated users can upload resource files" 
ON storage.objects 
FOR INSERT 
WITH CHECK (bucket_id = 'resource-files' AND auth.uid() IS NOT NULL);

CREATE POLICY "Authenticated users can update resource files" 
ON storage.objects 
FOR UPDATE 
USING (bucket_id = 'resource-files' AND auth.uid() IS NOT NULL);

CREATE POLICY "Authenticated users can delete resource files" 
ON storage.objects 
FOR DELETE 
USING (bucket_id = 'resource-files' AND auth.uid() IS NOT NULL);