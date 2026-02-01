<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Blog;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class BlogController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request): JsonResponse
    {
        $query = Blog::query();
        
        if ($request->has('language')) {
            $query->where('language', $request->language);
        }
        
        // Filter by status if provided - default to published if not specified
        if ($request->has('status')) {
            $query->where('status', $request->status);
        } else {
            // Default to published for public facing API
            $query->where('status', 'published');
        }
        
        // Filter by category if provided
        if ($request->has('category') && $request->category !== 'all') {
            $query->where('category', $request->category);
        }
        
        if ($request->has('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                  ->orWhere('paragraph1', 'like', "%{$search}%")
                  ->orWhere('paragraph2', 'like', "%{$search}%")
                  ->orWhere('paragraph3', 'like', "%{$search}%")
                  ->orWhere('author', 'like', "%{$search}%");
            });
        }
        
        // Default to 3 blogs per page for initial load
        $perPage = $request->get('per_page', 3);
        $page = $request->get('page', 1);
        
        $blogs = $query->orderBy('published_at', 'desc')->paginate($perPage, ['*'], 'page', $page);
        
        // Transform the data
        $transformedBlogs = $blogs->getCollection()->map(function ($blog) {
            return $this->transformBlogData($blog);
        });
        
        $blogs->setCollection($transformedBlogs);
        
        // Get archived blogs for sidebar (limit to 5)
        $archivedQuery = Blog::where('status', 'archived');
        if ($request->has('language')) {
            $archivedQuery->where('language', $request->language);
        }
        
        $archivedSidebar = $archivedQuery->orderBy('published_at', 'desc')
            ->limit(5)
            ->get()
            ->map(function ($blog) {
                return $this->transformBlogData($blog);
            });
        
        $response = [
            'data' => $blogs->items(),
            'current_page' => $blogs->currentPage(),
            'last_page' => $blogs->lastPage(),
            'per_page' => $blogs->perPage(),
            'total' => $blogs->total(),
            'has_more' => $blogs->hasMorePages(),
            'sidebar_data' => [
                'archived_count' => $archivedQuery->count(),
                'recent_archived' => $archivedSidebar
            ]
        ];
        
        return response()->json($response);
    }

    /**
     * Get archived blogs for sidebar
     */
    public function getArchivedBlogs(Request $request): JsonResponse
    {
        $query = Blog::where('status', 'archived');
        
        if ($request->has('language')) {
            $query->where('language', $request->language);
        }
        
        // Get only recent archived blogs for sidebar
        $archivedBlogs = $query->orderBy('published_at', 'desc')
                              ->limit(10) // Limit for sidebar
                              ->get()
                              ->map(function ($blog) {
                                  return $this->transformBlogData($blog);
                              });
        
        return response()->json([
            'data' => $archivedBlogs,
            'count' => $archivedBlogs->count()
        ]);
    }    


    /**
     * Admin index to show all blogs
     */
    public function adminIndex(Request $request): JsonResponse
    {
        $query = Blog::query();
        
        // Admin can filter by status if needed
        if ($request->has('status') && $request->status !== 'all') {
            $query->where('status', $request->status);
        }
        
        // Filter by language if provided
        if ($request->has('language')) {
            $query->where('language', $request->language);
        }
        
        // Filter by category if provided
        if ($request->has('category')) {
            $query->where('category', $request->category);
        }

        // Search in title and paragraphs
        if ($request->has('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                  ->orWhere('paragraph1', 'like', "%{$search}%")
                  ->orWhere('paragraph2', 'like', "%{$search}%")
                  ->orWhere('paragraph3', 'like', "%{$search}%")
                  ->orWhere('paragraph1_title', 'like', "%{$search}%")
                  ->orWhere('paragraph2_title', 'like', "%{$search}%")
                  ->orWhere('paragraph3_title', 'like', "%{$search}%")
                  ->orWhere('author', 'like', "%{$search}%");
            });
        }

        // Pagination
        $perPage = $request->get('per_page', 10); // Show more for admin
        $blogs = $query->orderBy('created_at', 'desc')->paginate($perPage);

        // Transform the data
        $transformedBlogs = $blogs->getCollection()->map(function ($blog) {
            return $this->transformBlogData($blog);
        });

        $blogs->setCollection($transformedBlogs);

        return response()->json($blogs);
    }


    /**
     * Get statistics for all blogs
     */
    public function getStatistics(): JsonResponse
    {
        try {
            $statistics = [
                'total' => Blog::count(),
                'published' => Blog::where('status', 'published')->count(),
                'draft' => Blog::where('status', 'draft')->count(),
                'archived' => Blog::where('status', 'archived')->count(),
            ];
    
            return response()->json([
                'success' => true,
                'statistics' => $statistics
            ]);
        } catch (\Exception $e) {
            \Log::error('Error fetching blog statistics: ' . $e->getMessage());
            return response()->json([
                'success' => false,
                'message' => 'Failed to fetch statistics'
            ], 500);
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(Blog $blog): JsonResponse
    {
        $transformedBlog = $this->transformBlogData($blog);
        return response()->json($transformedBlog);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'paragraph1' => 'nullable|string',
            'paragraph1_title' => 'nullable|string|max:255',
            'paragraph2' => 'nullable|string',
            'paragraph2_title' => 'nullable|string|max:255',
            'paragraph3' => 'nullable|string',
            'paragraph3_title' => 'nullable|string|max:255',
            'category' => 'required|string|max:255',
            'author' => 'required|string|max:255',
            'image_url' => 'nullable|string',
            'image_position' => 'nullable|in:before_all_paragraphs,after_paragraph_1,after_paragraph_2,after_paragraph_3',
            'youtube_url' => 'nullable|url',
            'status' => 'required|in:draft,published,archived',
            'published_at' => 'nullable|date',
            'language' => 'required|string|max:10',
        ]);

        // Set default image_position if not provided
        if (!isset($validated['image_position'])) {
            $validated['image_position'] = 'before_all_paragraphs';
        }

        // Extract filename from image_url before storing
        if (isset($validated['image_url'])) {
            $validated['image_url'] = $this->extractImageFilename($validated['image_url']);
        }

        // Set published_at if status is published and no date provided
        if ($validated['status'] === 'published' && empty($validated['published_at'])) {
            $validated['published_at'] = now();
        }

        // Remove old excerpt/content fields if they're sent (for backward compatibility)
        unset($validated['excerpt']);
        unset($validated['content']);

        $blog = Blog::create($validated);

        // Return transformed data (with full URLs)
        $transformedBlog = $this->transformBlogData($blog);
        return response()->json($transformedBlog, 201);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Blog $blog): JsonResponse
    {
        $validated = $request->validate([
            'title' => 'sometimes|required|string|max:255',
            'paragraph1' => 'nullable|string',
            'paragraph1_title' => 'nullable|string|max:255',
            'paragraph2' => 'nullable|string',
            'paragraph2_title' => 'nullable|string|max:255',
            'paragraph3' => 'nullable|string',
            'paragraph3_title' => 'nullable|string|max:255',
            'category' => 'sometimes|required|string|max:255',
            'author' => 'sometimes|required|string|max:255',
            'image_url' => 'nullable|string',
            'image_position' => 'nullable|in:before_all_paragraphs,after_paragraph_1,after_paragraph_2,after_paragraph_3',
            'youtube_url' => 'nullable|url',
            'status' => 'sometimes|required|in:draft,published,archived',
            'published_at' => 'nullable|date',
            'language' => 'sometimes|required|string|max:10',
        ]);

        // Update published_at if status changed to published and no date provided
        if (isset($validated['status']) && $validated['status'] === 'published') {
            if (empty($validated['published_at']) && $blog->status !== 'published') {
                $validated['published_at'] = now();
            }
        }

        // Extract filename from image_url before updating
        if (isset($validated['image_url'])) {
            $validated['image_url'] = $this->extractImageFilename($validated['image_url']);
        }

        // Remove old excerpt/content fields if they're sent (for backward compatibility)
        unset($validated['excerpt']);
        unset($validated['content']);

        $blog->update($validated);

        // Return transformed data (with full URLs)
        $transformedBlog = $this->transformBlogData($blog);
        return response()->json($transformedBlog);
    }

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

    /**
     * Extract filename from image URL for database storage
     */
    private function extractImageFilename($imageUrl)
    {
        if (empty($imageUrl)) {
            return null;
        }
        
        // If it's already just a filename, return as-is
        if (!filter_var($imageUrl, FILTER_VALIDATE_URL)) {
            return $imageUrl;
        }
        
        // If it's a full URL to our local images, extract filename
        if (str_contains($imageUrl, 'public/images/blog-images/')) {
            return basename($imageUrl);
        }
        
        // If it's an external URL, keep the full URL
        return $imageUrl;
    }

    public function uploadImage(Request $request): JsonResponse
    {
        $request->validate([
            'image' => 'required|image|mimes:jpeg,png,jpg,gif,webp|max:5120',
        ]);

        try {
            if ($request->hasFile('image')) {
                $image = $request->file('image');
                
                // Generate unique filename
                $filename = 'blog_' . Str::random(20) . '_' . time() . '.' . $image->getClientOriginalExtension();
                
                // Create directory if it doesn't exist (old method)
                $directory = public_path('images/blog-images');
                if (!is_dir($directory)) {
                    mkdir($directory, 0755, true);
                }
                
                // Store image in public/images/blog-images (old method)
                $image->move($directory, $filename);
                
                // Return just the filename for database storage
                return response()->json([
                    'success' => true,
                    'url' => $filename, // Just filename for database
                    'full_url' => url('public/images/blog-images/' . $filename), // Full URL for display
                    'message' => 'Image uploaded successfully'
                ]);
            }
            
            return response()->json([
                'success' => false,
                'message' => 'No image file provided'
            ], 400);
            
        } catch (\Exception $e) {
            \Log::error('Image upload error: ' . $e->getMessage());
            return response()->json([
                'success' => false,
                'message' => 'Failed to upload image: ' . $e->getMessage()
            ], 500);
        }
    }

    public function destroy(Blog $blog): JsonResponse
    {
        try {
            // Delete the associated image file if it exists and is local
            if ($blog->image_url && !filter_var($blog->image_url, FILTER_VALIDATE_URL)) {
                $filename = basename($blog->image_url);
                $imagePath = public_path('images/blog-images/' . $filename);
                
                if (file_exists($imagePath)) {
                    unlink($imagePath);
                }
            }

            $blog->delete();

            return response()->json([
                'message' => 'Blog deleted successfully'
            ], 200);
            
        } catch (\Exception $e) {
            \Log::error('Error deleting blog: ' . $e->getMessage());
            return response()->json([
                'message' => 'Failed to delete blog'
            ], 500);
        }
    }

    public function share($id)
    {
        $blog = Blog::findOrFail($id);

        $imageUrl = $blog->image_url;
        if (!filter_var($imageUrl, FILTER_VALIDATE_URL)) {
            $imageUrl = url('public/images/blog-images/' . basename($imageUrl));
        }

        return response()->view('share.blog', [
            'blog' => $blog,
            'imageUrl' => $imageUrl,
        ]);
    }

}