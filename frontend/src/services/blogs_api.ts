// src/services/blogs_api
const API_BASE_URL = import.meta.env.VITE_LARAVEL_API_URL || "http://localhost:8000/api";

export interface BlogPost {
  id: string | number;
  title: string;
  paragraph1: string | null;
  paragraph1_title: string | null;
  paragraph2: string | null;
  paragraph2_title: string | null;
  paragraph3: string | null;
  paragraph3_title: string | null;
  category: string;
  author: string;
  image_url: string | null;
  image_position:
    | "before_all_paragraphs"
    | "after_paragraph_1"
    | "after_paragraph_2"
    | "after_paragraph_3"
    | null;
  youtube_url: string | null;
  status: "draft" | "published" | "archived";
  language: string;
  published_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface ApiResponse<T> {
  data: T;
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
  has_more?: boolean; // ADD THIS
  sidebar_data?: {
    archived_count: number;
    recent_archived: BlogPost[];
  };
}

class BlogsApiService {
  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`;
    const config = {
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error("API request failed:", error);
      throw error;
    }
  }

  async getBlogs(params?: {
    category?: string;
    status?: string;
    language?: string;
    search?: string;
    per_page?: number;
    page?: number;
  }): Promise<ApiResponse<BlogPost[]>> { // Use the interface
    const queryParams = new URLSearchParams();

    // Add all parameters
    if (params?.language) queryParams.append("language", params.language);
    if (params?.category && params.category !== "all") {
      queryParams.append("category", params.category);
    }
    if (params?.status) {
      queryParams.append("status", params.status);
    }
    if (params?.search) {
      queryParams.append("search", params.search);
    }
    if (params?.per_page) {
      queryParams.append("per_page", params.per_page.toString());
    }
    if (params?.page) {
      queryParams.append("page", params.page.toString());
    }

    const queryString = queryParams.toString();
    const endpoint = `/blogs${queryString ? `?${queryString}` : ""}`;

    return this.request<ApiResponse<BlogPost[]>>(endpoint);
  }

  async getArchivedBlogs(params?: {
    language?: string;
    limit?: number;
  }): Promise<BlogPost[]> {
    const queryParams = new URLSearchParams();
    
    queryParams.append("status", "archived");
    if (params?.language) queryParams.append("language", params.language);
    if (params?.limit) queryParams.append("per_page", params.limit.toString());

    const queryString = queryParams.toString();
    const endpoint = `/blogs${queryString ? `?${queryString}` : ""}`;
    
    const response = await this.request<ApiResponse<BlogPost[]>>(endpoint);
    return response.data;
  }

  async getBlogById(id: string): Promise<BlogPost> {
    return this.request<BlogPost>(`/blogs/${id}`);
  }

  async getCategories(): Promise<string[]> {
    const response = await this.getBlogs({ per_page: 100 });
    const categories = [...new Set(response.data.map((blog) => blog.category))];
    return categories;
  }

  async createBlog(blogData: any): Promise<BlogPost> {
    return this.request<BlogPost>("/blogs", {
      method: "POST",
      body: JSON.stringify(blogData),
    });
  }

  async updateBlog(id: string, blogData: any): Promise<BlogPost> {
    return this.request<BlogPost>(`/blogs/${id}`, {
      method: "PUT",
      body: JSON.stringify(blogData),
    });
  }

  async deleteBlog(id: string): Promise<{ message: string }> {
    return this.request<{ message: string }>(`/blogs/${id}`, {
      method: "DELETE",
    });
  }

  async uploadImage(file: File): Promise<{ url: string }> {
    const formData = new FormData();
    formData.append("image", file);

    const response = await fetch(`${API_BASE_URL}/blogs/upload-image`, {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(
        `HTTP error! status: ${response.status}, message: ${errorText}`
      );
    }

    const result = await response.json();

    if (result.url) {
      return { url: result.url };
    } else if (result.data?.url) {
      return { url: result.data.url };
    } else {
      throw new Error("Invalid response format from server");
    }
  }
}

export const blogsApiService = new BlogsApiService();