-- Create blogs table
CREATE TABLE public.blogs (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  excerpt TEXT NOT NULL,
  content TEXT NOT NULL,
  category TEXT NOT NULL,
  author TEXT NOT NULL,
  image_url TEXT,
  youtube_url TEXT,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published')),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  published_at TIMESTAMP WITH TIME ZONE
);

-- Create settings table
CREATE TABLE public.settings (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  key TEXT NOT NULL UNIQUE,
  value JSONB NOT NULL,
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create pricing_plans table  
CREATE TABLE public.pricing_plans (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  currency_code TEXT NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  period TEXT NOT NULL,
  description TEXT,
  features JSONB NOT NULL DEFAULT '[]',
  is_popular BOOLEAN NOT NULL DEFAULT false,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.blogs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pricing_plans ENABLE ROW LEVEL SECURITY;

-- Create policies for blogs (public read, no auth required for now)
CREATE POLICY "Blogs are viewable by everyone" 
ON public.blogs 
FOR SELECT 
USING (true);

CREATE POLICY "Anyone can manage blogs" 
ON public.blogs 
FOR ALL 
USING (true);

-- Create policies for settings (public read, no auth required for now)
CREATE POLICY "Settings are viewable by everyone" 
ON public.settings 
FOR SELECT 
USING (true);

CREATE POLICY "Anyone can manage settings" 
ON public.settings 
FOR ALL 
USING (true);

-- Create policies for pricing_plans (public read, no auth required for now)
CREATE POLICY "Pricing plans are viewable by everyone" 
ON public.pricing_plans 
FOR SELECT 
USING (true);

CREATE POLICY "Anyone can manage pricing plans" 
ON public.pricing_plans 
FOR ALL 
USING (true);

-- Create function to update timestamps
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

-- Create triggers for automatic timestamp updates
CREATE TRIGGER update_blogs_updated_at
  BEFORE UPDATE ON public.blogs
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_settings_updated_at
  BEFORE UPDATE ON public.settings
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_pricing_plans_updated_at
  BEFORE UPDATE ON public.pricing_plans
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

-- Insert default pricing plans
INSERT INTO public.pricing_plans (name, currency_code, price, period, description, features, is_popular) VALUES
('starter', 'USD', 99.00, 'month', 'Perfect for small businesses', '["Basic safety assessments", "Monthly reports", "Email support", "Up to 50 employees"]', false),
('starter', 'EUR', 89.00, 'month', 'Perfect for small businesses', '["Basic safety assessments", "Monthly reports", "Email support", "Up to 50 employees"]', false),
('starter', 'NOK', 1099.00, 'month', 'Perfect for small businesses', '["Basic safety assessments", "Monthly reports", "Email support", "Up to 50 employees"]', false),
('professional', 'USD', 199.00, 'month', 'For growing companies', '["Advanced safety protocols", "Weekly reports", "Priority support", "Up to 200 employees", "Custom compliance tracking"]', true),
('professional', 'EUR', 179.00, 'month', 'For growing companies', '["Advanced safety protocols", "Weekly reports", "Priority support", "Up to 200 employees", "Custom compliance tracking"]', true),
('professional', 'NOK', 2199.00, 'month', 'For growing companies', '["Advanced safety protocols", "Weekly reports", "Priority support", "Up to 200 employees", "Custom compliance tracking"]', true),
('enterprise', 'USD', 399.00, 'month', 'For large organizations', '["Complete safety management", "Real-time monitoring", "24/7 support", "Unlimited employees", "API access", "White-label solutions"]', false),
('enterprise', 'EUR', 359.00, 'month', 'For large organizations', '["Complete safety management", "Real-time monitoring", "24/7 support", "Unlimited employees", "API access", "White-label solutions"]', false),
('enterprise', 'NOK', 4399.00, 'month', 'For large organizations', '["Complete safety management", "Real-time monitoring", "24/7 support", "Unlimited employees", "API access", "White-label solutions"]', false);

-- Insert default settings
INSERT INTO public.settings (key, value, description) VALUES
('offer_active', 'false', 'Whether the limited time offer is active'),
('offer_percentage', '20', 'Discount percentage for the offer'),
('offer_duration', '7', 'Duration of the offer in days');