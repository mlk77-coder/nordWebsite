-- Create analytics table for visitor tracking
CREATE TABLE public.visitor_analytics (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  event_type TEXT NOT NULL, -- 'page_visit' or 'get_started_click'
  page_path TEXT NOT NULL DEFAULT '/',
  user_agent TEXT,
  country_code TEXT,
  country_name TEXT,
  ip_address TEXT,
  referrer TEXT,
  session_id TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.visitor_analytics ENABLE ROW LEVEL SECURITY;

-- Create policies for analytics access
CREATE POLICY "Analytics are viewable by authenticated users only" 
ON public.visitor_analytics 
FOR SELECT 
USING (auth.uid() IS NOT NULL);

CREATE POLICY "Anyone can insert analytics data" 
ON public.visitor_analytics 
FOR INSERT 
WITH CHECK (true);

-- Create index for better performance on common queries
CREATE INDEX idx_visitor_analytics_event_type ON public.visitor_analytics(event_type);
CREATE INDEX idx_visitor_analytics_created_at ON public.visitor_analytics(created_at);
CREATE INDEX idx_visitor_analytics_country_code ON public.visitor_analytics(country_code);

-- Create function to get analytics summary
CREATE OR REPLACE FUNCTION public.get_analytics_summary(
  start_date TIMESTAMP WITH TIME ZONE DEFAULT (now() - interval '30 days'),
  end_date TIMESTAMP WITH TIME ZONE DEFAULT now(),
  country_filter TEXT DEFAULT NULL
)
RETURNS TABLE(
  total_visits BIGINT,
  total_get_started_clicks BIGINT,
  conversion_rate NUMERIC,
  top_countries JSONB
) 
LANGUAGE sql
STABLE SECURITY DEFINER
SET search_path = 'public'
AS $$
  WITH filtered_data AS (
    SELECT *
    FROM public.visitor_analytics
    WHERE created_at >= start_date 
      AND created_at <= end_date
      AND (country_filter IS NULL OR country_code = country_filter)
  ),
  visits AS (
    SELECT COUNT(*) as count
    FROM filtered_data
    WHERE event_type = 'page_visit'
  ),
  clicks AS (
    SELECT COUNT(*) as count
    FROM filtered_data
    WHERE event_type = 'get_started_click'
  ),
  countries AS (
    SELECT jsonb_agg(
      jsonb_build_object(
        'country_code', country_code,
        'country_name', country_name,
        'visits', visit_count,
        'clicks', click_count
      ) ORDER BY visit_count DESC
    ) as data
    FROM (
      SELECT 
        country_code,
        country_name,
        COUNT(*) FILTER (WHERE event_type = 'page_visit') as visit_count,
        COUNT(*) FILTER (WHERE event_type = 'get_started_click') as click_count
      FROM filtered_data
      WHERE country_code IS NOT NULL
      GROUP BY country_code, country_name
      LIMIT 10
    ) grouped
  )
  SELECT 
    visits.count,
    clicks.count,
    CASE 
      WHEN visits.count > 0 THEN ROUND((clicks.count::NUMERIC / visits.count::NUMERIC) * 100, 2)
      ELSE 0
    END,
    COALESCE(countries.data, '[]'::jsonb)
  FROM visits, clicks, countries;
$$;