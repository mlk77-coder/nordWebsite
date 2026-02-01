import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Clock, User, Calendar, Search, ArrowRight, Loader2 } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { blogsApiService, BlogPost } from "@/services/Blogs_api";
import Header from "@/components/Header";
import { usePageVisitTracking, useAnalytics } from "@/hooks/useAnalytics";

const BlogsPage = () => {
  const { t, language } = useLanguage();
  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [categories, setCategories] = useState<string[]>(["all"]);
  const [archivedBlogs, setArchivedBlogs] = useState<BlogPost[]>([]);
  const [error, setError] = useState<string | null>(null);
  
  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [perPage] = useState(3); // 3 blogs per page

  usePageVisitTracking("/blogs");
  const { trackGetStartedClick } = useAnalytics();

  // Initial load
  useEffect(() => {
    fetchBlogs(1, true); // Load first page
  }, [language, searchTerm, selectedCategory]);

  const fetchBlogs = async (page = 1, reset = false) => {
    try {
      if (reset) {
        setLoading(true);
        setBlogs([]);
      } else {
        setLoadingMore(true);
      }
      
      setError(null);

      const response = await blogsApiService.getBlogs({
        status: "published",
        language: language,
        page: page,
        per_page: perPage,
        category: selectedCategory !== "all" ? selectedCategory : undefined,
        search: searchTerm.trim() ? searchTerm : undefined,
      });

      if (reset) {
        // Reset blogs for new search/filter
        setBlogs(response.data || []);
      } else {
        // Append new blogs for pagination
        setBlogs(prev => [...prev, ...(response.data || [])]);
      }

      // Update pagination info
      setCurrentPage(response.current_page || 1);
      setTotalPages(response.last_page || 1);
      setHasMore(response.has_more || response.current_page < response.last_page);

      // Extract unique categories (only on first load)
      if (reset) {
        const allBlogs = response.data || [];
        const uniqueCategories = [
          "all",
          ...new Set(allBlogs.map((blog) => blog.category)),
        ];
        setCategories(uniqueCategories as string[]);
      }

      // Store archived blogs for sidebar
      if (response.sidebar_data?.recent_archived) {
        setArchivedBlogs(response.sidebar_data.recent_archived);
      }
    } catch (error) {
      console.error("Error fetching blogs:", error);
      setError("Failed to load blogs.");
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  const handleLoadMore = () => {
    if (hasMore && !loadingMore) {
      const nextPage = currentPage + 1;
      fetchBlogs(nextPage, false);
    }
  };
  // Function to get YouTube thumbnail URL - ADD THIS
  const getYouTubeThumbnail = (url: string) => {
    if (!url) return null;

    // Extract video ID from different YouTube URL formats
    let videoId = '';
    
    if (url.includes('youtube.com/watch?v=')) {
      // Format: https://www.youtube.com/watch?v=VIDEO_ID
      videoId = url.split('watch?v=')[1]?.split('&')[0] || '';
    } else if (url.includes('youtu.be/')) {
      // Format: https://youtu.be/VIDEO_ID
      videoId = url.split('youtu.be/')[1]?.split('?')[0] || '';
    } else if (url.includes('youtube.com/embed/')) {
      // Format: https://www.youtube.com/embed/VIDEO_ID
      videoId = url.split('embed/')[1]?.split('?')[0] || '';
    }

    if (videoId) {
      // Try maxresdefault first, fallback to hqdefault
      return `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
    }
    
    return null;
  };

  
// Add this function to your component
const renderMedia = (post: BlogPost) => {
  if (post.youtube_url) {
    const thumbnailUrl = getYouTubeThumbnail(post.youtube_url);
    if (thumbnailUrl) {
      return (
        <img
          src={thumbnailUrl}
          alt={`Video thumbnail for ${post.title} - ${post.category} article by ${post.author}`}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      );
    }
  }

  if (post.image_url) {
    return (
      <img
        src={post.image_url}
        alt={`Featured image for ${post.title} - ${post.category} article about workplace safety`}
        className="w-full h-full object-cover"
        loading="lazy"
      />
    );
  }

  return (
    <img
      src="/placeholder.svg"
      alt={`Placeholder image for ${post.title}`}
      className="w-full h-full object-cover"
      loading="lazy"
    />
  );
};

  // Handle search with debounce
  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      if (!loading) {
        setCurrentPage(1);
        fetchBlogs(1, true);
      }
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [searchTerm]);

  // Handle category change
  useEffect(() => {
    if (!loading) {
      setCurrentPage(1);
      fetchBlogs(1, true);
    }
  }, [selectedCategory]);

  // ... keep your existing functions (getYouTubeThumbnail, renderMedia) ...

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>EHS & Workplace Safety Articles - NordSafe EHS Blog</title>
        <meta
          name="description"
          content="Expert insights on workplace safety, EHS compliance, risk assessment, and chemical safety management. Browse our comprehensive resource library."
        />
        <link rel="canonical" href="https://nordsafe.lovable.app/blogs" />
      </Helmet>
      <Header />

      <div className="container mx-auto py-24 px-4">
        {/* Flex container for sidebar + main content */}
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Archived Blogs Sidebar - Left Column */}
          {archivedBlogs.length > 0 && (
            <div className="lg:w-1/4">
              <Card className="sticky top-24">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    Archived Articles
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {archivedBlogs.map((blog) => (
                      <div
                        key={blog.id}
                        className="border-b pb-4 last:border-0 hover:bg-muted/50 p-2 rounded transition-colors cursor-pointer"
                        onClick={() =>
                          navigate(`/blog/${blog.id}`, { state: { blog } })
                        }
                      >
                        <h4 className="font-medium text-sm hover:text-primary line-clamp-2">
                          {blog.title}
                        </h4>
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center text-xs text-muted-foreground">
                            <Calendar className="w-3 h-3 mr-1" />
                            <span>
                              {new Date(blog.published_at).toLocaleDateString()}
                            </span>
                          </div>
                          <Badge variant="outline" className="text-xs">
                            {blog.category}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Main Content Area - Right Column */}
          <div className={archivedBlogs.length > 0 ? "lg:w-3/4" : "w-full"}>
            {/* Hero Section */}
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold text-foreground mb-4">
                {t("blogsPageTitle")}
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                {t("blogsPageDescription")}
              </p>
            </div>

            {/* Error Display */}
            {error && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-md">
                <p className="text-red-700">{error}</p>
                <Button
                  variant="outline"
                  size="sm"
                  className="mt-2"
                  onClick={() => fetchBlogs(1, true)}
                >
                  Retry
                </Button>
              </div>
            )}

            {/* Search and Filter Section */}
            <div className="mb-8 space-y-4 md:space-y-0 md:flex md:items-center md:justify-between">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder={t("searchArticles")}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>

              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <Button
                    key={category}
                    variant={
                      selectedCategory === category ? "default" : "outline"
                    }
                    size="sm"
                    onClick={() => setSelectedCategory(category)}
                    className="capitalize"
                  >
                    {category === "all" ? t("allCategories") : category}
                  </Button>
                ))}
              </div>
            </div>

            {/* Blog Posts Grid */}
            {loading ? (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {[1, 2, 3].map((i) => (
                  <Card key={i} className="overflow-hidden">
                    <div className="aspect-video bg-muted animate-pulse" />
                    <CardHeader className="pb-4">
                      <div className="h-4 bg-muted rounded animate-pulse mb-2" />
                      <div className="h-6 bg-muted rounded animate-pulse" />
                    </CardHeader>
                    <CardContent className="pt-0">
                      <div className="h-16 bg-muted rounded animate-pulse mb-4" />
                      <div className="h-10 bg-muted rounded animate-pulse" />
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : blogs.length === 0 ? (
              <div className="text-center py-12">
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {t("noArticlesFound")}
                </h3>
                <p className="text-muted-foreground">{t("tryAdjusting")}</p>
              </div>
            ) : (
              <>
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {blogs.map((post) => (
                    <Card
                      key={`${post.id}-${currentPage}`}
                      className="overflow-hidden hover:shadow-lg transition-shadow"
                    >
                      <div className="aspect-video bg-muted relative">
                        {renderMedia(post)}
                        <Badge
                          className="absolute top-4 left-4"
                          variant="secondary"
                        >
                          {post.category}
                        </Badge>
                      </div>

                      <CardHeader className="pb-4">
                        <div className="flex items-center text-sm text-muted-foreground mb-2">
                          <User className="w-4 h-4 mr-1" />
                          <span className="mr-3">
                            {t("by")} {post.author}
                          </span>
                          <Calendar className="w-4 h-4 mr-1" />
                          <span>
                            {new Date(post.published_at).toLocaleDateString()}
                          </span>
                        </div>
                        <CardTitle className="text-xl leading-tight hover:text-primary transition-colors">
                          {post.title}
                        </CardTitle>
                      </CardHeader>

                      <CardContent className="pt-0">
                        <p className="text-muted-foreground mb-4 line-clamp-3">
                          {post.paragraph1
                            ? post.paragraph1.substring(0, 150) + "..."
                            : "No content available"}
                        </p>
                        <Button
                          variant="outline"
                          className="w-full group"
                          onClick={() =>
                            navigate(`/blog/${post.id}`, {
                              state: { blog: post },
                            })
                          }
                        >
                          {t("readMore")}
                          <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {/* Load More Button */}
                {hasMore && (
                  <div className="text-center mt-12">
                    <Button
                      variant="outline"
                      size="lg"
                      onClick={handleLoadMore}
                      disabled={loadingMore}
                    >
                      {loadingMore ? (
                        <>
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                          Loading...
                        </>
                      ) : (
                        t("loadMoreArticles")
                      )}
                    </Button>
                    <p className="text-sm text-muted-foreground mt-2">
                      Showing {blogs.length} of {currentPage * perPage} articles
                    </p>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogsPage;