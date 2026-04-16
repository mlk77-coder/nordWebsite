import React, { useState, useEffect } from "react";
import { Helmet } from "react-helmet";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, User, Calendar, Facebook, Instagram } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { BlogPost } from "@/services/Blogs_api"; 
import Header from "@/components/Header";
import { usePageVisitTracking } from "@/hooks/useAnalytics";
import { useControlStyles } from "@/hooks/useControlStyles";

const SingleBlog = () => {
  const { t } = useLanguage();
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const location = useLocation();

  const { styles, loading: stylesLoading } = useControlStyles();
  
  // Helper function to get style value with fallback
  const getStyle = (key: string, defaultValue: string = '') => {
    return styles[key] || defaultValue;
  };
  
  const [blog, setBlog] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Track page visits for individual blog posts
  usePageVisitTracking(`/blog/${id}`);

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        setLoading(true);
        
        // If you're using router state (for client-side navigation)
        if (location.state?.blog) {
          setBlog(location.state.blog);
          setLoading(false);
          return;
        }
        
        // Fetch from Laravel API
        if (id) {
          const response = await fetch(`${import.meta.env.VITE_LARAVEL_API_URL || 'http://localhost:8000/api'}/blogs/${id}`);
          
          if (!response.ok) {
            throw new Error('Blog not found');
          }
          
          const blogData = await response.json();
          setBlog(blogData);
        }
      } catch (err) {
        console.error('Error fetching blog:', err);
        setError('Failed to load blog');
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [id, location.state]);

  const extractVideoId = (url: string | null) => {
    if (!url) return null;
    const match = url.match(/(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/);
    return match ? match[1] : null;
  };

  const shareToFacebook = () => {
    const shareWindowWidth = parseInt(getStyle('blog_share_window_width', '600'));
    const shareWindowHeight = parseInt(getStyle('blog_share_window_height', '400'));
    const currentUrl = `${window.location.origin}/blog/${id}`;
    const facebookShareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(currentUrl)}`;
    window.open(facebookShareUrl, '_blank', `width=${shareWindowWidth},height=${shareWindowHeight}`);
  };

  const shareToInstagramAlternative = () => {
    const currentUrl = `${window.location.origin}/blog/${id}`;
    const shareText = `Check out this blog: ${blog?.title}`;
    
    if (navigator.share) {
      navigator.share({
        title: blog?.title,
        text: shareText,
        url: currentUrl,
      }).catch((error) => console.log('Error sharing:', error));
    } else {
      // Fallback for desktop
      const instagramUrl = `https://www.instagram.com/`;
      window.open(instagramUrl, '_blank');
      alert('To share on Instagram:\n1. Copy the blog URL\n2. Open Instagram\n3. Create a post and paste the URL in your caption');
    }
  };

  // Function to render paragraphs with image based on image_position
  const renderContentWithMedia = () => {
    if (!blog) return null;

    const paragraphs = [
      { id: 1, title: blog.paragraph1_title, content: blog.paragraph1 },
      { id: 2, title: blog.paragraph2_title, content: blog.paragraph2 },
      { id: 3, title: blog.paragraph3_title, content: blog.paragraph3 },
    ].filter(p => p.content); // Only include paragraphs with content

    const hasImage = !!blog.image_url;
    const hasYouTube = !!blog.youtube_url;
    const imagePosition = blog.image_position || 'before_all_paragraphs';
    
    // If no media, just render all paragraphs
    if (!hasImage && !hasYouTube) {
      return paragraphs.map((para, index) => (
        <div key={para.id} className="mb-8">
          {para.title && (
            <h2 
              className="text-2xl font-bold mb-4"
              style={{ color: getStyle('blog_foreground_color', '#000000') }}
            >
              {para.title}
            </h2>
          )}
          <div 
            className="whitespace-pre-line"
            style={{
              color: getStyle('blog_foreground_color', '#000000'),
              lineHeight: getStyle('blog_content_line_height', '1.75'),
              fontSize: getStyle('blog_content_font_size', '1rem')
            }}
          >
            {para.content}
          </div>
        </div>
      ));
    }

    const elements = [];
    let imageAdded = false;

    // Helper function to render media
    const renderMedia = () => {
      if (hasYouTube) {
        const videoId = extractVideoId(blog.youtube_url);
        return (
          <div className="mb-8" style={{ marginBottom: getStyle('blog_media_margin_bottom', '2rem') }}>
            <div className="relative w-full" style={{ aspectRatio: getStyle('blog_media_aspect_ratio', '16/9') }}>
              {videoId ? (
                <iframe
                  src={`https://www.youtube.com/embed/${videoId}`}
                  title={blog.title}
                  className="w-full h-full"
                  style={{ borderRadius: getStyle('blog_media_border_radius', '0.5rem') }}
                  allowFullScreen
                />
              ) : (
                <div 
                  className="w-full h-full flex items-center justify-center"
                  style={{ 
                    backgroundColor: getStyle('blog_loading_pulse_color', '#f3f4f6'),
                    borderRadius: getStyle('blog_media_border_radius', '0.5rem')
                  }}
                >
                  <p style={{ color: getStyle('blog_muted_foreground_color', '#6b7280') }}>
                    Invalid YouTube URL
                  </p>
                </div>
              )}
            </div>
          </div>
        );
      } else if (hasImage) {
        return (
          <div className="mb-8" style={{ marginBottom: getStyle('blog_media_margin_bottom', '2rem') }}>
            <img 
              src={blog.image_url!} 
              alt={`Featured image for ${blog.title} - ${blog.category} article`}
              className="w-full h-auto"
              style={{ borderRadius: getStyle('blog_media_border_radius', '0.5rem') }}
              loading="lazy"
            />
          </div>
        );
      }
      return null;
    };

    // Handle image positioning
    if (imagePosition === 'before_all_paragraphs' && (hasImage || hasYouTube)) {
      elements.push(renderMedia());
      imageAdded = true;
    }

    // Render paragraphs with media insertion
    paragraphs.forEach((para, index) => {
      // Add paragraph
      elements.push(
        <div key={para.id} className="mb-8">
          {para.title && (
            <h2 
              className="text-2xl font-bold mb-4"
              style={{ color: getStyle('blog_foreground_color', '#000000') }}
            >
              {para.title}
            </h2>
          )}
          <div 
            className="whitespace-pre-line"
            style={{
              color: getStyle('blog_foreground_color', '#000000'),
              lineHeight: getStyle('blog_content_line_height', '1.75'),
              fontSize: getStyle('blog_content_font_size', '1rem')
            }}
          >
            {para.content}
          </div>
        </div>
      );

      // Add media after this paragraph if applicable
      const shouldAddMediaAfter = 
        !imageAdded && 
        ((imagePosition === 'after_paragraph_1' && para.id === 1) ||
         (imagePosition === 'after_paragraph_2' && para.id === 2) ||
         (imagePosition === 'after_paragraph_3' && para.id === 3));

      if (shouldAddMediaAfter && (hasImage || hasYouTube)) {
        elements.push(renderMedia());
        imageAdded = true;
      }
    });

    return elements;
  };

  if (loading) {
    return (
      <div className="min-h-screen" style={{ backgroundColor: getStyle('blog_background_color', '#ffffff') }}>
        <Header />
        <div className="container mx-auto py-24 px-4 max-w-4xl">
          <div className="animate-pulse">
            <div 
              className="h-8 rounded mb-4 w-32" 
              style={{ 
                backgroundColor: getStyle('blog_loading_pulse_color', '#f3f4f6'),
                borderRadius: getStyle('blog_border_radius', '0.5rem')
              }}
            ></div>
            <div 
              className="h-12 rounded mb-4 w-3/4" 
              style={{ 
                backgroundColor: getStyle('blog_loading_pulse_color', '#f3f4f6'),
                borderRadius: getStyle('blog_border_radius', '0.5rem')
              }}
            ></div>
            <div 
              className="h-4 rounded mb-8 w-1/2" 
              style={{ 
                backgroundColor: getStyle('blog_loading_pulse_color', '#f3f4f6'),
                borderRadius: getStyle('blog_border_radius', '0.5rem')
              }}
            ></div>
            <div 
              className="h-64 rounded mb-8" 
              style={{ 
                backgroundColor: getStyle('blog_loading_pulse_color', '#f3f4f6'),
                borderRadius: getStyle('blog_border_radius', '0.5rem')
              }}
            ></div>
            <div className="space-y-4">
              <div 
                className="h-4 rounded w-full" 
                style={{ 
                  backgroundColor: getStyle('blog_loading_pulse_color', '#f3f4f6'),
                  borderRadius: getStyle('blog_border_radius', '0.5rem')
                }}
              ></div>
              <div 
                className="h-4 rounded w-full" 
                style={{ 
                  backgroundColor: getStyle('blog_loading_pulse_color', '#f3f4f6'),
                  borderRadius: getStyle('blog_border_radius', '0.5rem')
                }}
              ></div>
              <div 
                className="h-4 rounded w-3/4" 
                style={{ 
                  backgroundColor: getStyle('blog_loading_pulse_color', '#f3f4f6'),
                  borderRadius: getStyle('blog_border_radius', '0.5rem')
                }}
              ></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !blog) {
    return (
      <div className="min-h-screen" style={{ backgroundColor: getStyle('blog_background_color', '#ffffff') }}>
        <Header />
        <div className="container mx-auto py-24 px-4 text-center">
          <h1 
            className="text-2xl font-bold mb-4"
            style={{ color: getStyle('blog_foreground_color', '#000000') }}
          >
            {error || "Blog Post Not Found"}
          </h1>
          <p 
            className="mb-6"
            style={{ color: getStyle('blog_muted_foreground_color', '#6b7280') }}
          >
            The blog post you're looking for doesn't exist or has been removed.
          </p>
          <Button 
            onClick={() => navigate("/blogs")}
            style={{
              backgroundColor: getStyle('blog_button_background', '#ffffff'),
              color: getStyle('blog_button_text', '#374151'),
              borderColor: getStyle('blog_button_border', '#d1d5db'),
              borderWidth: getStyle('blog_button_border_width', '1px'),
              borderRadius: getStyle('blog_button_border_radius', '0.375rem'),
              padding: `${getStyle('blog_button_padding_y', '0.5rem')} ${getStyle('blog_button_padding_x', '0.75rem')}`,
              fontSize: getStyle('blog_button_font_size', '0.875rem')
            }}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Blogs
          </Button>
        </div>
      </div>
    );
  }

  // Get first non-empty paragraph for excerpt in schema
  const getExcerptForSchema = () => {
    const paragraphs = [blog.paragraph1, blog.paragraph2, blog.paragraph3];
    const firstParagraph = paragraphs.find(p => p && p.trim().length > 0);
    return firstParagraph || blog.paragraph1 || '';
  };

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": blog.title,
    "description": getExcerptForSchema(),
    "image": blog.image_url || (blog.youtube_url ? `https://img.youtube.com/vi/${extractVideoId(blog.youtube_url)}/maxresdefault.jpg` : undefined),
    "author": {
      "@type": "Person",
      "name": blog.author
    },
    "publisher": {
      "@type": "Organization",
      "name": "NordSafe EHS",
      "logo": {
        "@type": "ImageObject",
        "url": "https://nordsafe.lovable.app/nordsafe-logo.png"
      }
    },
    "datePublished": blog.published_at || blog.created_at,
    "dateModified": blog.published_at || blog.created_at,
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `${window.location.origin}/blog/${blog.id}`
    }
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: getStyle('blog_background_color', '#ffffff') }}>
      <Helmet>
        <title>{blog.title} - NordSafe EHS Blog</title>
        <meta name="description" content={getExcerptForSchema().substring(0, 160)} />
        <link rel="canonical" href={`${window.location.origin}/blog/${blog.id}`} />
        <script type="application/ld+json">
          {JSON.stringify(articleSchema)}
        </script>
      </Helmet>
      
      <Header />
      
      <div 
        className="container mx-auto py-24 px-4"
        style={{ 
          maxWidth: getStyle('blog_container_max_width', '56rem'),
          padding: getStyle('blog_container_padding', '2rem')
        }}
      >
        {/* Back Button */}
        <Button 
          variant="outline" 
          className="mb-8"
          style={{
            backgroundColor: getStyle('blog_button_background', '#ffffff'),
            color: getStyle('blog_button_text', '#374151'),
            borderColor: getStyle('blog_button_border', '#d1d5db'),
            borderWidth: getStyle('blog_button_border_width', '1px'),
            borderRadius: getStyle('blog_button_border_radius', '0.375rem'),
            marginTop: '28px',
            fontSize: getStyle('blog_button_font_size', '0.875rem')
          }}
          onClick={() => navigate("/blogs")}
        >
          <ArrowLeft 
            className="mr-2" 
            style={{ 
              width: getStyle('blog_social_button_size', '1rem'), 
              height: getStyle('blog_social_button_size', '1rem') 
            }} 
          />
          Back to Blogs
        </Button>

        {/* Blog Header */}
        <div className="mb-8">
          <Badge 
            className="mb-4" 
            style={{
              backgroundColor: getStyle('blog_badge_background', '#f3f4f6'),
              color: getStyle('blog_badge_text', '#374151'),
              padding: `${getStyle('blog_badge_padding_y', '0.25rem')} ${getStyle('blog_badge_padding_x', '0.75rem')}`,
              fontSize: getStyle('blog_badge_font_size', '0.75rem'),
              borderRadius: getStyle('blog_border_radius', '0.5rem')
            }}
          >
            {blog.category}
          </Badge>
          <h1 
            className="mb-4 leading-tight"
            style={{
              fontSize: getStyle('blog_title_font_size', '2.25rem'),
              fontWeight: getStyle('blog_title_font_weight', '700'),
              lineHeight: getStyle('blog_title_line_height', '1.2'),
              color: getStyle('blog_foreground_color', '#000000')
            }}
          >
            {blog.title}
          </h1>
          <div 
            className="flex items-center mb-6"
            style={{ color: getStyle('blog_muted_foreground_color', '#6b7280') }}
          >
            <User className="w-4 h-4 mr-1" />
            <span className="mr-4">{blog.author}</span>
            <Calendar className="w-4 h-4 mr-1" />
            <span>{blog.published_at ? new Date(blog.published_at).toLocaleDateString() : 'Not published'}</span>
          </div>
        </div>

        {/* Main Content with Media */}
        {renderContentWithMedia()}

        {/* Navigation */}
        <div 
          className="mt-12 pt-8 border-t"
          style={{ 
            marginTop: getStyle('blog_navigation_margin_top', '3rem'),
            paddingTop: getStyle('blog_navigation_padding_top', '2rem'),
            borderColor: getStyle('blog_border_color', '#e5e7eb')
          }}
        >
          <div 
            className="flex flex-col md:flex-row gap-4"
            style={{ gap: getStyle('blog_social_button_gap', '0.5rem') }}
          >
            <Button 
              variant="outline" 
              onClick={() => navigate("/blogs")}
              className="w-full md:w-auto"
              style={{
                backgroundColor: getStyle('blog_button_background', '#ffffff'),
                color: getStyle('blog_button_text', '#374151'),
                borderColor: getStyle('blog_button_border', '#d1d5db'),
                borderWidth: getStyle('blog_button_border_width', '1px'),
                borderRadius: getStyle('blog_button_border_radius', '0.375rem'),
                padding: `${getStyle('blog_button_padding_y', '0.5rem')} ${getStyle('blog_button_padding_x', '0.75rem')}`,
                fontSize: getStyle('blog_button_font_size', '0.875rem')
              }}
            >
              <ArrowLeft 
                className="mr-2" 
                style={{ 
                  width: getStyle('blog_social_button_size', '1rem'), 
                  height: getStyle('blog_social_button_size', '1rem') 
                }} 
              />
              Back to All Articles
            </Button>
            <Button 
              variant="outline" 
              onClick={shareToFacebook}
              className="w-full md:w-auto"
              style={{
                backgroundColor: getStyle('blog_button_background', '#ffffff'),
                color: getStyle('blog_button_text', '#374151'),
                borderColor: getStyle('blog_button_border', '#d1d5db'),
                borderWidth: getStyle('blog_button_border_width', '1px'),
                borderRadius: getStyle('blog_button_border_radius', '0.375rem'),
                padding: `${getStyle('blog_button_padding_y', '0.5rem')} ${getStyle('blog_button_padding_x', '0.75rem')}`,
                fontSize: getStyle('blog_button_font_size', '0.875rem')
              }}
            >
              <Facebook 
                className="mr-2" 
                style={{ 
                  width: getStyle('blog_social_button_size', '1rem'), 
                  height: getStyle('blog_social_button_size', '1rem') 
                }} 
              />
              Share to Facebook
            </Button>

            <Button 
              variant="outline" 
              onClick={shareToInstagramAlternative}
              className="w-full md:w-auto"
              style={{
                backgroundColor: getStyle('blog_button_background', '#ffffff'),
                color: getStyle('blog_button_text', '#374151'),
                borderColor: getStyle('blog_button_border', '#d1d5db'),
                borderWidth: getStyle('blog_button_border_width', '1px'),
                borderRadius: getStyle('blog_button_border_radius', '0.375rem'),
                padding: `${getStyle('blog_button_padding_y', '0.5rem')} ${getStyle('blog_button_padding_x', '0.75rem')}`,
                fontSize: getStyle('blog_button_font_size', '0.875rem')
              }}
            >
              <Instagram 
                className="mr-2" 
                style={{ 
                  width: getStyle('blog_social_button_size', '1rem'), 
                  height: getStyle('blog_social_button_size', '1rem') 
                }} 
              />
              Share to Instagram
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SingleBlog;