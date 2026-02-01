<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\VisitorAnalytics;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Http\JsonResponse;
use App\Models\Blog; 
use Carbon\Carbon;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Validator;
class AnalyticsController extends Controller
{
    
    public function clearBlogData(Request $request): JsonResponse
    {
        try {
            $validator = Validator::make($request->all(), [
                'start_date' => 'required|date',
                'end_date' => 'required|date|after_or_equal:start_date'
            ]);
    
            if ($validator->fails()) {
                return response()->json([
                    'success' => false,
                    'message' => 'Validation failed',
                    'errors' => $validator->errors()
                ], 422);
            }
    
            $startDate = Carbon::parse($request->start_date)->startOfDay();
            $endDate = Carbon::parse($request->end_date)->endOfDay();
    
            // Delete ONLY blog analytics data
            $deletedCount = VisitorAnalytics::whereBetween('created_at', [$startDate, $endDate])
                ->where('page_path', 'LIKE', '%/blog/%') // ONLY DELETE BLOG PAGES
                ->delete();
    
            return response()->json([
                'success' => true,
                'message' => "Successfully deleted {$deletedCount} blog analytics records",
                'deleted_count' => $deletedCount
            ]);
    
        } catch (\Exception $e) {
            Log::error('Clear blog analytics data error', [
                'error' => $e->getMessage(),
                'trace' => $e->getTraceAsString()
            ]);
    
            return response()->json([
                'success' => false,
                'message' => 'Failed to clear blog analytics data',
                'error' => config('app.debug') ? $e->getMessage() : 'Internal server error'
            ], 500);
        }
    }
        
    public function getBlogDetails(Request $request, $blogId): JsonResponse
    {
        try {
            $startDate = $request->get('start_date', Carbon::now()->subDays(30)->toDateString());
            $endDate = $request->get('end_date', Carbon::now()->toDateString());
            
            // Parse dates
            $startDate = Carbon::parse($startDate)->startOfDay();
            $endDate = Carbon::parse($endDate)->endOfDay();
    
            // Get visitor analytics for specific blog
            $blogAnalytics = VisitorAnalytics::whereBetween('created_at', [$startDate, $endDate])
                ->where('page_path', 'LIKE', "%/blog/{$blogId}%")
                ->orderBy('created_at', 'desc')
                ->get()
                ->map(function ($item) {
                    return [
                        'id' => $item->id,
                        'visit_time' => $item->created_at->toISOString(),
                        'page_visited' => $item->page_path,
                        'user_agent' => $item->user_agent,
                        'ip_address' => $item->ip_address,
                        'country_code' => $item->country_code,
                        'country_name' => $item->country_name,
                        'event_type' => $item->event_type,
                        'session_id' => $item->session_id
                    ];
                });
    
            return response()->json([
                'success' => true,
                'data' => [
                    'analytics' => $blogAnalytics,
                    'total_visits' => $blogAnalytics->where('event_type', 'page_visit')->count(),
                    'total_clicks' => $blogAnalytics->where('event_type', 'get_started_click')->count(),
                    'unique_visitors' => $blogAnalytics->pluck('session_id')->unique()->count()
                ]
            ]);
    
        } catch (\Exception $e) {
            Log::error('Blog analytics error', ['error' => $e->getMessage()]);
            return response()->json([
                'success' => false,
                'message' => 'Failed to load blog analytics'
            ], 500);
        }
    }
    
    
    public function getSummary(Request $request): JsonResponse
    {
        try {
            // Log::info('Analytics summary request received', [
            //     'start_date' => $request->get('start_date'),
            //     'end_date' => $request->get('end_date'),
            //     'country_code' => $request->get('country_code')
            // ]);

            // Get and validate dates
            $startDate = $request->get('start_date', Carbon::now()->subDays(30)->toDateString());
            $endDate = $request->get('end_date', Carbon::now()->toDateString());
            $countryCode = $request->get('country_code');

            // Parse dates with proper error handling
            try {
                $startDate = Carbon::parse($startDate)->startOfDay();
                $endDate = Carbon::parse($endDate)->endOfDay();
            } catch (\Exception $e) {
                Log::error('Date parsing error', ['error' => $e->getMessage()]);
                return response()->json([
                    'success' => false,
                    'message' => 'Invalid date format. Use YYYY-MM-DD.',
                    'error' => $e->getMessage()
                ], 400);
            }

            // Build query
            $query = VisitorAnalytics::whereBetween('created_at', [$startDate, $endDate])->where('page_path', 'NOT LIKE', '%/blog/%');

            if ($countryCode && $countryCode !== 'all') {
                $query->where('country_code', $countryCode);
            }

            // Get counts
            $totalVisits = (clone $query)->where('event_type', 'page_visit')->count();
            $totalGetStartedClicks = (clone $query)->where('event_type', 'get_started_click')->count();
            
            // Calculate conversion rate
            $conversionRate = $totalVisits > 0 ? ($totalGetStartedClicks / $totalVisits) * 100 : 0;

            // Log::info('Analytics summary calculated', [
            //     'total_visits' => $totalVisits,
            //     'total_get_started_clicks' => $totalGetStartedClicks,
            //     'conversion_rate' => $conversionRate
            // ]);

            return response()->json([
                'success' => true,
                'data' => [
                    'total_visits' => $totalVisits,
                    'total_get_started_clicks' => $totalGetStartedClicks,
                    'conversion_rate' => round($conversionRate, 2)
                ]
            ]);

        } catch (\Exception $e) {
            Log::error('Analytics summary error', [
                'error' => $e->getMessage(),
                'trace' => $e->getTraceAsString()
            ]);

            return response()->json([
                'success' => false,
                'message' => 'Failed to load analytics summary',
                'error' => config('app.debug') ? $e->getMessage() : 'Internal server error'
            ], 500);
        }
    }

    public function getTopCountries(Request $request): JsonResponse
    {
        try {
            // Log::info('Top countries request received', [
            //     'start_date' => $request->get('start_date'),
            //     'end_date' => $request->get('end_date')
            // ]);

            $startDate = $request->get('start_date', Carbon::now()->subDays(30)->toDateString());
            $endDate = $request->get('end_date', Carbon::now()->toDateString());

            // Parse dates
            try {
                $startDate = Carbon::parse($startDate)->startOfDay();
                $endDate = Carbon::parse($endDate)->endOfDay();
            } catch (\Exception $e) {
                return response()->json([
                    'success' => false,
                    'message' => 'Invalid date format'
                ], 400);
            }

            $topCountries = VisitorAnalytics::select(
                    'country_code',
                    'country_name',
                    DB::raw('COUNT(CASE WHEN event_type = "page_visit" THEN 1 END) as visits'),
                    DB::raw('COUNT(CASE WHEN event_type = "get_started_click" THEN 1 END) as clicks')
                )
                ->whereBetween('created_at', [$startDate, $endDate])
                ->where('page_path', 'NOT LIKE', '%/blog/%')
                ->whereNotNull('country_code')
                ->groupBy('country_code', 'country_name')
                ->orderByDesc('visits')
                //->limit(10)
                ->get()
                ->map(function ($item) {
                    return [
                        'country_code' => $item->country_code,
                        'country_name' => $item->country_name,
                        'visits' => (int)$item->visits,
                        'clicks' => (int)$item->clicks
                    ];
                });

            // Log::info('Top countries data fetched', [
            //     'count' => $topCountries->count()
            // ]);

            return response()->json([
                'success' => true,
                'data' => $topCountries
            ]);

        } catch (\Exception $e) {
            Log::error('Top countries error', [
                'error' => $e->getMessage(),
                'trace' => $e->getTraceAsString()
            ]);

            return response()->json([
                'success' => false,
                'message' => 'Failed to load top countries',
                'error' => config('app.debug') ? $e->getMessage() : 'Internal server error'
            ], 500);
        }
    }
    
    
    public function trackEvent(Request $request): JsonResponse
    {
        try {
            if (!class_exists(VisitorAnalytics::class)) {
                Log::error('VisitorAnalytics model does not exist');
                return response()->json([
                    'success' => false,
                    'message' => 'VisitorAnalytics model not found'
                ], 500);
            }
    
            $validator = Validator::make($request->all(), [
                'event_type' => 'required|in:page_visit,get_started_click',
                'page_path' => 'required|string',
                'user_agent' => 'nullable|string',
                'country_code' => 'nullable|string|max:10',
                'country_name' => 'nullable|string',
                'ip_address' => 'nullable|string',
                'referrer' => 'nullable|string',
                'session_id' => 'required|string',
                'created_at' => 'required|date'
            ]);
    
            if ($validator->fails()) {
                Log::error('Validation failed', $validator->errors()->toArray());
                return response()->json([
                    'success' => false,
                    'message' => 'Validation failed',
                    'errors' => $validator->errors()
                ], 422);
            }
    
            $analyticsData = $validator->validated();
    
            // Check if this page visit already exists in database for this session
            $existingVisit = VisitorAnalytics::where('session_id', $analyticsData['session_id'])
                ->where('event_type', 'page_visit')
                ->first();
    
            if ($existingVisit) {
                return response()->json([
                    'success' => true,
                    'message' => 'Page visit already recorded for this session',
                    'data' => $existingVisit
                ]);
            }
    
            // Create the analytics record
            $visitorAnalytics = VisitorAnalytics::create($analyticsData);
    
            return response()->json([
                'success' => true,
                'message' => 'Event tracked successfully',
                'data' => $visitorAnalytics
            ]);
    
        } catch (\Exception $e) {
            Log::error('=== ANALYTICS TRACK EVENT ERROR ===');
            Log::error('Error message: ' . $e->getMessage());
            Log::error('Error trace: ' . $e->getTraceAsString());
            Log::error('Request data: ', $request->all());
            Log::error('=== END ERROR ===');
    
            return response()->json([
                'success' => false,
                'message' => 'Failed to track event',
                'error' => $e->getMessage(),
                'debug_info' => 'Check laravel.log for details'
            ], 500);
        }
    }
    
    
    public function trackBlogVisit(Request $request): JsonResponse
    {
        try {
            if (!class_exists(VisitorAnalytics::class)) {
                Log::error('VisitorAnalytics model does not exist');
                return response()->json([
                    'success' => false,
                    'message' => 'VisitorAnalytics model not found'
                ], 500);
            }
    
            $validator = Validator::make($request->all(), [
                'event_type' => 'required|in:page_visit,get_started_click',
                'page_path' => 'required|string',
                'user_agent' => 'nullable|string',
                'country_code' => 'nullable|string|max:10',
                'country_name' => 'nullable|string',
                'ip_address' => 'nullable|string',
                'referrer' => 'nullable|string',
                'session_id' => 'required|string',
                'created_at' => 'required|date'
            ]);
    
            if ($validator->fails()) {
                Log::error('Blog visit validation failed', $validator->errors()->toArray());
                return response()->json([
                    'success' => false,
                    'message' => 'Validation failed',
                    'errors' => $validator->errors()
                ], 422);
            }
    
            $analyticsData = $validator->validated();
    
            // Extract blog ID from page path (e.g., "/blog/123" -> "123")
            $blogId = $this->extractBlogIdFromPath($analyticsData['page_path']);
            
            if (!$blogId) {
                return response()->json([
                    'success' => false,
                    'message' => 'Invalid blog page path'
                ], 400);
            }
    
            // Check if this blog visit already exists in database for this session and same blog
            $existingBlogVisit = VisitorAnalytics::where('session_id', $analyticsData['session_id'])
                ->where('page_path', 'LIKE', "%/blog/{$blogId}%")
                ->where('event_type', 'page_visit')
                ->first();
    
            if ($existingBlogVisit) {
                return response()->json([
                    'success' => true,
                    'message' => 'Blog visit already recorded for this session',
                    'data' => $existingBlogVisit
                ]);
            }
    
            // Create the analytics record
            $visitorAnalytics = VisitorAnalytics::create($analyticsData);
    
            return response()->json([
                'success' => true,
                'message' => 'Blog visit tracked successfully',
                'data' => $visitorAnalytics
            ]);
    
        } catch (\Exception $e) {
            Log::error('=== BLOG VISIT TRACKING ERROR ===');
            Log::error('Error message: ' . $e->getMessage());
            Log::error('Error trace: ' . $e->getTraceAsString());
            Log::error('Request data: ', $request->all());
            Log::error('=== END ERROR ===');
    
            return response()->json([
                'success' => false,
                'message' => 'Failed to track blog visit',
                'error' => $e->getMessage(),
                'debug_info' => 'Check laravel.log for details'
            ], 500);
        }
    }

/**
 * Extract blog ID from page path
 * Supports formats like: /blog/123, /blog/123/, /blog/123/slug, etc.
 */
private function extractBlogIdFromPath(string $pagePath): ?string
{
    // Match patterns like /blog/123, /blog/123/, /blog/123/slug-here
    if (preg_match('#/blog/(\d+)(?:/|$)#', $pagePath, $matches)) {
        return $matches[1];
    }
    
    return null;
}
    
    public function getCountryInfo(Request $request)
    {
        try {
            $clientIP = $request->ip(); // Get client IP from request
            
            // If you need to get IP from query parameter (for frontend)
            $ip = $request->get('ip', $clientIP);
            
            // Use a free IP geolocation service from server-side (no CORS issues)
            $response = Http::get("http://ip-api.com/json/{$ip}?fields=status,countryCode,country");
            
            if ($response->successful()) {
                $data = $response->json();
                
                if ($data['status'] === 'success') {
                    return response()->json([
                        'country_code' => $data['countryCode'],
                        'country_name' => $data['country']
                    ]);
                }
            }
            
            // Fallback service
            $fallbackResponse = Http::get("https://api.country.is/{$ip}");
            if ($fallbackResponse->successful()) {
                $fallbackData = $fallbackResponse->json();
                return response()->json([
                    'country_code' => $fallbackData['country'] ?? 'Unknown',
                    'country_name' => 'Unknown'
                ]);
            }
            
            return response()->json([
                'country_code' => 'Unknown',
                'country_name' => 'Unknown'
            ]);
            
        } catch (\Exception $e) {
            Log::error('Country info error: ' . $e->getMessage());
            
            return response()->json([
                'country_code' => 'Unknown',
                'country_name' => 'Unknown'
            ]);
        }
    }

    public function getBlogStatistics(Request $request): JsonResponse
    {
        try {
            // Log::info('Blog statistics request received', [
            //     'start_date' => $request->get('start_date'),
            //     'end_date' => $request->get('end_date'),
            //     'all_params' => $request->all()
            // ]);
    
            // Get and validate dates - UPDATED FOR CONSISTENCY
            $startDate = $request->get('start_date', Carbon::now()->subDays(30)->toDateString());
            $endDate = $request->get('end_date', Carbon::now()->toDateString());
    
            // Parse dates with proper error handling - ADDED VALIDATION
            try {
                $startDate = Carbon::parse($startDate)->startOfDay();
                $endDate = Carbon::parse($endDate)->endOfDay();
            } catch (\Exception $e) {
                return response()->json([
                    'success' => false,
                    'message' => 'Invalid date format. Use YYYY-MM-DD.'
                ], 400);
            }
    
            // Parse dates
            try {
                $startDate = Carbon::parse($startDate)->startOfDay();
                $endDate = Carbon::parse($endDate)->endOfDay();
            } catch (\Exception $e) {
                return response()->json([
                    'success' => false,
                    'message' => 'Invalid date format'
                ], 400);
            }
    
            // DEBUG: Check what data we're querying
            // Log::info('Querying blog statistics', [
            //     'start_date' => $startDate,
            //     'end_date' => $endDate
            // ]);
    
            // Get blog views from analytics - FIXED QUERY
            $blogStats = VisitorAnalytics::select(
                    DB::raw("SUBSTRING_INDEX(SUBSTRING_INDEX(page_path, '/blog/', -1), '/', 1) as blog_id"),
                    DB::raw('COUNT(*) as view_count'),
                    DB::raw('COUNT(DISTINCT session_id) as unique_visitors')
                )
                ->whereBetween('created_at', [$startDate, $endDate])
                ->where('page_path', 'LIKE', '/blog/%')
                ->where('event_type', 'page_visit')
                ->groupBy('blog_id')
                ->having('blog_id', '!=', '') // Ensure we have valid blog IDs
                ->orderByDesc('view_count')
                ->get();
    
            // DEBUG: Log the raw results
            // Log::info('Raw blog stats query results', [
            //     'results' => $blogStats->toArray(),
            //     'count' => $blogStats->count()
            // ]);
    
            // Get blog details
            $blogIds = $blogStats->pluck('blog_id')->filter()->toArray();
            // Log::info('Found blog IDs', ['blog_ids' => $blogIds]);
    
            $blogs = Blog::whereIn('id', $blogIds)->get()->keyBy('id');
            // Log::info('Found blogs', ['blogs_count' => $blogs->count()]);
    
            // Combine analytics with blog data
            $blogStatistics = $blogStats->map(function ($stat) use ($blogs) {
                $blog = $blogs->get($stat->blog_id);
                
                $result = [
                    'blog_id' => (int)$stat->blog_id,
                    'title' => $blog ? $blog->title : 'Blog Not Found',
                    'category' => $blog ? $blog->category : 'Unknown',
                    'author' => $blog ? $blog->author : 'Unknown',
                    'status' => $blog ? $blog->status : 'Unknown',
                    'published_at' => $blog ? $blog->published_at : null,
                    'view_count' => (int)$stat->view_count,
                    'unique_visitors' => (int)$stat->unique_visitors,
                    'image_url' => $blog ? $this->transformBlogData($blog)['image_url'] : null
                ];
                
                // Log::info('Processed blog stat', $result);
                return $result;
            });
    
            // Log::info('Final blog statistics', [
            //     'total_blogs' => $blogStatistics->count(),
            //     'data' => $blogStatistics->toArray()
            // ]);
    
            return response()->json([
                'success' => true,
                'data' => $blogStatistics
            ]);
    
        } catch (\Exception $e) {
            Log::error('Blog statistics error', [
                'error' => $e->getMessage(),
                'trace' => $e->getTraceAsString()
            ]);
    
            return response()->json([
                'success' => false,
                'message' => 'Failed to load blog statistics',
                'error' => config('app.debug') ? $e->getMessage() : 'Internal server error'
            ], 500);
        }
    }
    
    /**
     * Transform blog data to include correct image URLs for API response
     */
    private function transformBlogData($blog)
    {
        $data = $blog->toArray();
        
        // Handle image_url - could be local file or external URL
        if (!empty($blog->image_url)) {
            // Check if it's an external URL (starts with http)
            if (filter_var($blog->image_url, FILTER_VALIDATE_URL)) {
                // It's an external URL, use as-is
                $data['image_url'] = $blog->image_url;
            } else {
                // It's a local filename, build the local URL
                $filename = basename($blog->image_url);
                $data['image_url'] = url('public/images/blog-images/' . $filename);
            }
        }
        
        return $data;
    }

    public function getCountryDetails(Request $request): JsonResponse
    {
        try {
            // Log::info('Country details request received', [
            //     'start_date' => $request->get('start_date'),
            //     'end_date' => $request->get('end_date'),
            //     'country_code' => $request->get('country_code')
            // ]);
    
            // Get and validate parameters
            $startDate = $request->get('start_date', Carbon::now()->subDays(30)->toDateString());
            $endDate = $request->get('end_date', Carbon::now()->toDateString());
            $countryCode = $request->get('country_code');
    
            if (!$countryCode) {
                return response()->json([
                    'success' => false,
                    'message' => 'Country code is required'
                ], 400);
            }
    
            // Parse dates
            try {
                $startDate = Carbon::parse($startDate)->startOfDay();
                $endDate = Carbon::parse($endDate)->endOfDay();
            } catch (\Exception $e) {
                return response()->json([
                    'success' => false,
                    'message' => 'Invalid date format'
                ], 400);
            }
    
            // Query for country details
            $countryDetails = VisitorAnalytics::whereBetween('created_at', [$startDate, $endDate])
                ->where('country_code', $countryCode)
                ->where('page_path', 'NOT LIKE', '%/blog/%')
                ->orderBy('created_at', 'desc')
                ->get()
                ->map(function ($item) {
                    return [
                        'id' => $item->id,
                        'country_code' => $item->country_code,
                        'country_name' => $item->country_name,
                        'visit_time' => $item->created_at->toISOString(),
                        'page_visited' => $item->page_path,
                        'user_agent' => $item->user_agent,
                        'ip_address' => $item->ip_address, // Make sure you have this field
                        'action_type' => $item->event_type === 'get_started_click' ? 'click' : 'visit',
                        'click_time' => $item->event_type === 'get_started_click' ? $item->created_at->toISOString() : null
                    ];
                });
    
            // Log::info('Country details fetched', [
            //     'country_code' => $countryCode,
            //     'records_count' => $countryDetails->count()
            // ]);
    
            return response()->json([
                'success' => true,
                'data' => $countryDetails
            ]);
    
        } catch (\Exception $e) {
            Log::error('Country details error', [
                'error' => $e->getMessage(),
                'trace' => $e->getTraceAsString()
            ]);
    
            return response()->json([
                'success' => false,
                'message' => 'Failed to load country details',
                'error' => config('app.debug') ? $e->getMessage() : 'Internal server error'
            ], 500);
        }
    }

    public function clearData(Request $request): JsonResponse
    {
        try {
            $validator = Validator::make($request->all(), [
                'start_date' => 'required|date',
                'end_date' => 'required|date|after_or_equal:start_date'
            ]);
    
            if ($validator->fails()) {
                return response()->json([
                    'success' => false,
                    'message' => 'Validation failed',
                    'errors' => $validator->errors()
                ], 422);
            }
    
            $startDate = Carbon::parse($request->start_date)->startOfDay();
            $endDate = Carbon::parse($request->end_date)->endOfDay();
    
            $deletedCount = VisitorAnalytics::whereBetween('created_at', [$startDate, $endDate])->where('page_path', 'NOT LIKE', '%/blog/%')->delete();
    
            // Log::info('Analytics data cleared', [
            //     'start_date' => $startDate,
            //     'end_date' => $endDate,
            //     'deleted_count' => $deletedCount
            // ]);
    
            return response()->json([
                'success' => true,
                'message' => "Successfully deleted {$deletedCount} analytics records",
                'deleted_count' => $deletedCount
            ]);
    
        } catch (\Exception $e) {
            Log::error('Clear analytics data error', [
                'error' => $e->getMessage(),
                'trace' => $e->getTraceAsString()
            ]);
    
            return response()->json([
                'success' => false,
                'message' => 'Failed to clear analytics data',
                'error' => config('app.debug') ? $e->getMessage() : 'Internal server error'
            ], 500);
        }
    }
  

}