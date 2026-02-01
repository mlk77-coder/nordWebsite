import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Plus,
  Edit,
  Trash2,
  Upload,
  Image as ImageIcon,
  Youtube,
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { BlogPost } from "@/services/Blogs_api";
import { toast } from "sonner";
import Header from "@/components/Header";

interface BlogFormData {
  id?: string | number;
  title: string;
  paragraph1: string;
  paragraph1_title: string;
  paragraph2: string;
  paragraph2_title: string;
  paragraph3: string;
  paragraph3_title: string;
  category: string;
  author: string;
  status: "draft" | "published" | "archived";
  image_url?: string;
  image_position:
    | "before_all_paragraphs"
    | "after_paragraph_1"
    | "after_paragraph_2"
    | "after_paragraph_3";
  youtube_url?: string;
  published_at?: string;
  language: string;
}

const BlogManagement = () => {
  const { t } = useLanguage();

  const [imageInputType, setImageInputType] = useState<"upload" | "url">(
    "upload"
  );
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingBlog, setEditingBlog] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [perPage, setPerPage] = useState(10);

  // Add this with your other state declarations in BlogManagement component
  const [statistics, setStatistics] = useState({
    total: 0,
    published: 0,
    draft: 0,
    archived: 0,
    loading: true,
  });

  const [formData, setFormData] = useState<BlogFormData>({
    title: "",
    paragraph1: "",
    paragraph1_title: "",
    paragraph2: "",
    paragraph2_title: "",
    paragraph3: "",
    paragraph3_title: "",
    category: "",
    author: "",
    status: "draft",
    image_url: "",
    image_position: "before_all_paragraphs",
    youtube_url: "",
    language: "en",
  });

  useEffect(() => {
    fetchBlogs();
    fetchStatistics();
  }, [currentPage]);

  const fetchBlogs = async () => {
    try {
      setLoading(true);
      const response = await fetch(
        `${
          import.meta.env.VITE_API_URL || "https://backend.nordsafe-ehs.com"
        }/api/admin/blogs?page=${currentPage}&per_page=${perPage}`
      );

      if (!response.ok) {
        throw new Error("Failed to fetch blogs");
      }

      const data = await response.json();
      setBlogs(data.data || []);
      setTotalPages(data.last_page || 1);
    } catch (error) {
      console.error("Error fetching blogs:", error);
      toast.error("Failed to load blogs");
    } finally {
      setLoading(false);
    }
  };

  const fetchStatistics = async () => {
    try {
      setStatistics((prev) => ({ ...prev, loading: true }));
      const response = await fetch(
        `${
          import.meta.env.VITE_API_URL || "https://backend.nordsafe-ehs.com"
        }/api/admin/blogs/getStatistics`
      );

      if (!response.ok) {
        throw new Error("Failed to fetch statistics");
      }

      const data = await response.json();
      if (data.success && data.statistics) {
        setStatistics({
          total: data.statistics.total || 0,
          published: data.statistics.published || 0,
          draft: data.statistics.draft || 0,
          archived: data.statistics.archived || 0,
          loading: false,
        });
      }
    } catch (error) {
      console.error("Error fetching statistics:", error);
      toast.error("Failed to load statistics");
      setStatistics((prev) => ({ ...prev, loading: false }));
    }
  };

  const resetForm = () => {
    setFormData({
      title: "",
      paragraph1: "",
      paragraph1_title: "",
      paragraph2: "",
      paragraph2_title: "",
      paragraph3: "",
      paragraph3_title: "",
      category: "",
      author: "",
      status: "draft",
      image_url: "",
      image_position: "before_all_paragraphs",
      youtube_url: "",
      language: "en",
    });
    setEditingBlog(null);
    setImageInputType("upload");
  };

  const openDialog = (blog?: BlogPost) => {
    if (blog) {
      setEditingBlog(blog);

      // Determine if image is external URL or local file
      let imageUrl = blog.image_url || "";
      let inputType: "upload" | "url" = "upload";

      if (imageUrl) {
        // Check if it's an external URL
        if (imageUrl.startsWith("http")) {
          inputType = "url";
        } else {
          // It's a local file - extract filename
          imageUrl = imageUrl.split("/").pop() || "";
          inputType = "upload";
        }
      }

      setImageInputType(inputType);
      setFormData({
        title: blog.title,
        paragraph1: blog.paragraph1 || "",
        paragraph1_title: blog.paragraph1_title || "",
        paragraph2: blog.paragraph2 || "",
        paragraph2_title: blog.paragraph2_title || "",
        paragraph3: blog.paragraph3 || "",
        paragraph3_title: blog.paragraph3_title || "",
        category: blog.category,
        author: blog.author,
        status: blog.status as "draft" | "published" | "archived",
        image_url: imageUrl,
        image_position: blog.image_position || "before_all_paragraphs",
        youtube_url: blog.youtube_url || "",
        published_at: blog.published_at || "",
        language: blog.language || "en",
      });
    } else {
      resetForm();
    }
    setIsDialogOpen(true);
  };

  const handleImageUpload = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file type
    const allowedTypes = ["image/jpeg", "image/png", "image/webp", "image/gif"];
    if (!allowedTypes.includes(file.type)) {
      toast.error("Please select a valid image file (JPEG, PNG, WebP, or GIF)");
      return;
    }

    // Validate file size (5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image size must be less than 5MB");
      return;
    }

    try {
      setUploading(true);
      // Upload to Laravel API
      const formDataObj = new FormData();
      formDataObj.append("image", file);

      // Add CSRF token if needed (Laravel Sanctum/Session)
      const token = document
        .querySelector('meta[name="csrf-token"]')
        ?.getAttribute("content");

      const response = await fetch(
        `${
          import.meta.env.VITE_API_URL || "https://backend.nordsafe-ehs.com"
        }/api/blogs/upload-image`,
        {
          method: "POST",
          body: formDataObj,
          headers: token
            ? {
                "X-CSRF-TOKEN": token,
                Accept: "application/json",
              }
            : {
                Accept: "application/json",
              },
          credentials: "include", // Include cookies for session
        }
      );

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || "Upload failed");
      }

      const data = await response.json();

      if (data.success && data.url) {
        setFormData({ ...formData, image_url: data.url });
        toast.success("Image uploaded successfully");
      } else {
        toast.error("Failed to get image URL from server");
      }
    } catch (error) {
      console.error("Error uploading image:", error);
      toast.error(error.message || "Failed to upload image");
    } finally {
      setUploading(false);
    }
  };
  const handleSubmit = async () => {
    if (!formData.title || !formData.category || !formData.author) {
      toast.error("Please fill in all required fields");
      return;
    }

    setLoading(true);
    try {
      const submitData = {
        ...formData,
        published_at:
          formData.status === "published" ? new Date().toISOString() : null,
      };

      // Remove id from data for create
      const { id, ...createData } = submitData;

      if (editingBlog) {
        // Update existing blog
        const response = await fetch(
          `${
            import.meta.env.VITE_API_URL || "https://backend.nordsafe-ehs.com"
          }/api/blogs/${editingBlog.id}`,
          {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
            },
            body: JSON.stringify(submitData),
          }
        );

        if (!response.ok) {
          throw new Error("Update failed");
        }

        toast.success("Blog updated successfully");
      } else {
        // Create new blog
        const response = await fetch(
          `${
            import.meta.env.VITE_API_URL || "https://backend.nordsafe-ehs.com"
          }/api/blogs`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
            },
            body: JSON.stringify(createData),
          }
        );

        if (!response.ok) {
          throw new Error("Create failed");
        }

        toast.success("Blog created successfully");
      }

      setIsDialogOpen(false);
      resetForm();
      fetchBlogs(); // Refresh the list
    } catch (error) {
      console.error("Error saving blog:", error);
      toast.error("Failed to save blog");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string | number) => {
    if (!confirm("Are you sure you want to delete this blog post?")) return;

    try {
      const response = await fetch(
        `${
          import.meta.env.VITE_API_URL || "https://backend.nordsafe-ehs.com"
        }/api/blogs/${id}`,
        {
          method: "DELETE",
        }
      );

      if (!response.ok) {
        throw new Error("Delete failed");
      }

      toast.success("Blog deleted successfully");
      fetchBlogs(); // Refresh the list
    } catch (error) {
      console.error("Error deleting blog:", error);
      toast.error("Failed to delete blog");
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="container mx-auto py-24 px-4">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-foreground mb-4">
              Blog Management
            </h1>
            <p className="text-lg text-muted-foreground">
              Create, edit, and manage your blog posts
            </p>
          </div>

          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={() => openDialog()}>
                <Plus className="w-4 h-4 mr-2" />
                Add New Blog
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>
                  {editingBlog ? "Edit Blog Post" : "Create New Blog Post"}
                </DialogTitle>
                <DialogDescription>
                  Fill in the details below to{" "}
                  {editingBlog ? "update" : "create"} your blog post.
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-4">
                {/* Basic Info */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium">Title *</label>
                    <Input
                      value={formData.title}
                      onChange={(e) =>
                        setFormData({ ...formData, title: e.target.value })
                      }
                      placeholder="Enter blog title"
                      required
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium">Category *</label>
                    <Input
                      value={formData.category}
                      onChange={(e) =>
                        setFormData({ ...formData, category: e.target.value })
                      }
                      placeholder="e.g., Safety, Environment, Health"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium">Author *</label>
                    <Input
                      value={formData.author}
                      onChange={(e) =>
                        setFormData({ ...formData, author: e.target.value })
                      }
                      placeholder="Author name"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium">Language</label>
                    <select
                      value={formData.language}
                      onChange={(e) =>
                        setFormData({ ...formData, language: e.target.value })
                      }
                      className="w-full p-2 border border-input rounded-md bg-background"
                    >
                      <option value="en">English</option>
                      <option value="da">Danish</option>
                      <option value="sv">Swedish</option>
                      <option value="fi">Finnish</option>
                      <option value="no">Norwegian</option>
                      <option value="de">German</option>
                      <option value="fr">French</option>
                    </select>
                  </div>
                </div>

                {/* Paragraph 1 */}
                <div className="border rounded-lg p-4">
                  <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
                    <span className="bg-primary text-primary-foreground rounded-full w-6 h-6 flex items-center justify-center text-sm">
                      1
                    </span>
                    First Paragraph
                  </h3>
                  <div className="space-y-2">
                    <div>
                      <label className="text-sm font-medium">
                        Title (Optional)
                      </label>
                      <Input
                        value={formData.paragraph1_title}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            paragraph1_title: e.target.value,
                          })
                        }
                        placeholder="Paragraph 1 title"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium">Content</label>
                      <Textarea
                        value={formData.paragraph1}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            paragraph1: e.target.value,
                          })
                        }
                        placeholder="Enter first paragraph content"
                        rows={4}
                      />
                    </div>
                  </div>
                </div>

                {/* Paragraph 2 */}
                <div className="border rounded-lg p-4">
                  <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
                    <span className="bg-primary text-primary-foreground rounded-full w-6 h-6 flex items-center justify-center text-sm">
                      2
                    </span>
                    Second Paragraph
                  </h3>
                  <div className="space-y-2">
                    <div>
                      <label className="text-sm font-medium">
                        Title (Optional)
                      </label>
                      <Input
                        value={formData.paragraph2_title}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            paragraph2_title: e.target.value,
                          })
                        }
                        placeholder="Paragraph 2 title"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium">Content</label>
                      <Textarea
                        value={formData.paragraph2}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            paragraph2: e.target.value,
                          })
                        }
                        placeholder="Enter second paragraph content"
                        rows={4}
                      />
                    </div>
                  </div>
                </div>

                {/* Paragraph 3 */}
                <div className="border rounded-lg p-4">
                  <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
                    <span className="bg-primary text-primary-foreground rounded-full w-6 h-6 flex items-center justify-center text-sm">
                      3
                    </span>
                    Third Paragraph
                  </h3>
                  <div className="space-y-2">
                    <div>
                      <label className="text-sm font-medium">
                        Title (Optional)
                      </label>
                      <Input
                        value={formData.paragraph3_title}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            paragraph3_title: e.target.value,
                          })
                        }
                        placeholder="Paragraph 3 title"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium">Content</label>
                      <Textarea
                        value={formData.paragraph3}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            paragraph3: e.target.value,
                          })
                        }
                        placeholder="Enter third paragraph content"
                        rows={4}
                      />
                    </div>
                  </div>
                </div>

                {/* Media Section */}
                <div className="border rounded-lg p-4">
                  <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
                    <ImageIcon className="w-5 h-5" />
                    Media Settings
                  </h3>

                  <div className="space-y-4">
                    {/* Image Upload/URL */}
                    <div>
                      <label className="text-sm font-medium">Blog Image</label>

                      <div className="flex space-x-2 mb-3">
                        <Button
                          type="button"
                          variant={
                            imageInputType === "upload" ? "default" : "outline"
                          }
                          size="sm"
                          onClick={() => setImageInputType("upload")}
                        >
                          Upload Image
                        </Button>
                        <Button
                          type="button"
                          variant={
                            imageInputType === "url" ? "default" : "outline"
                          }
                          size="sm"
                          onClick={() => setImageInputType("url")}
                        >
                          External URL
                        </Button>
                      </div>

                      {/* Upload Section */}
                      {imageInputType === "upload" && (
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <Input
                              type="file"
                              accept="image/jpeg,image/png,image/webp,image/gif"
                              onChange={handleImageUpload}
                              disabled={uploading}
                              className="file:mr-2 file:py-1 file:px-2 file:rounded file:border-0 file:text-sm file:bg-muted file:text-muted-foreground hover:file:bg-muted/80"
                            />
                            {uploading && (
                              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                                <Upload className="w-3 h-3 animate-spin" />
                                Uploading...
                              </div>
                            )}
                          </div>
                        </div>
                      )}

                      {/* External URL Section */}
                      {imageInputType === "url" && (
                        <div className="space-y-2">
                          <Input
                            value={formData.image_url}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                image_url: e.target.value,
                              })
                            }
                            placeholder="https://example.com/image.jpg"
                            className="w-full"
                          />
                          <p className="text-xs text-muted-foreground">
                            Enter the full URL of the external image
                          </p>
                        </div>
                      )}

                      {/* Image Preview */}
                      {formData.image_url && (
                        <div className="space-y-2 mt-3">
                          <p className="text-sm font-medium">Image Preview:</p>
                          <div className="flex items-start gap-3">
                            <img
                              src={
                                imageInputType === "upload" &&
                                !formData.image_url.startsWith("http")
                                  ? `${
                                      import.meta.env.VITE_API_URL ||
                                      "https://backend.nordsafe-ehs.com"
                                    }/storage/${formData.image_url}`
                                  : formData.image_url
                              }
                              alt="Blog preview"
                              className="w-32 h-20 object-cover rounded border"
                              onError={(e) => {
                                e.currentTarget.style.display = "none";
                              }}
                            />
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              onClick={() => {
                                setFormData({ ...formData, image_url: "" });
                              }}
                            >
                              Remove Image
                            </Button>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Image Position */}
                    <div>
                      <label className="text-sm font-medium">
                        Image Position
                      </label>
                      <select
                        value={formData.image_position}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            image_position: e.target
                              .value as BlogFormData["image_position"],
                          })
                        }
                        className="w-full p-2 border border-input rounded-md bg-background"
                      >
                        <option value="before_all_paragraphs">
                          Before All Paragraphs
                        </option>
                        <option value="after_paragraph_1">
                          After Paragraph 1
                        </option>
                        <option value="after_paragraph_2">
                          After Paragraph 2
                        </option>
                        <option value="after_paragraph_3">
                          After Paragraph 3
                        </option>
                      </select>
                      <p className="text-xs text-muted-foreground mt-1">
                        Choose where the image should appear in relation to the
                        paragraphs
                      </p>
                    </div>

                    {/* YouTube URL */}
                    <div>
                      <label className="text-sm font-medium flex items-center gap-2">
                        <Youtube className="w-4 h-4" />
                        YouTube URL (Optional)
                      </label>
                      <Input
                        value={formData.youtube_url}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            youtube_url: e.target.value,
                          })
                        }
                        placeholder="https://www.youtube.com/watch?v=..."
                      />
                      {formData.youtube_url && (
                        <div className="mt-2">
                          <p className="text-sm font-medium">
                            YouTube Preview:
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {formData.youtube_url}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Status */}
                <div>
                  <label className="text-sm font-medium">Status</label>
                  <select
                    value={formData.status}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        status: e.target.value as
                          | "draft"
                          | "published"
                          | "archived",
                      })
                    }
                    className="w-full p-2 border border-input rounded-md bg-background"
                  >
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                    <option value="archived">Archived</option>
                  </select>
                </div>

                <div className="flex justify-end space-x-2 pt-4 border-t">
                  <Button
                    variant="outline"
                    onClick={() => setIsDialogOpen(false)}
                    disabled={loading}
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={handleSubmit}
                    disabled={loading || uploading}
                  >
                    {loading ? "Saving..." : editingBlog ? "Update" : "Create"}{" "}
                    Blog
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* statistics for all blogs */}

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          {/* Total Blogs Card */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    Total Blogs
                  </p>
                  <h3 className="text-2xl font-bold mt-2">
                    {statistics.loading ? (
                      <div className="h-8 w-12 bg-muted animate-pulse rounded"></div>
                    ) : (
                      statistics.total
                    )}
                  </h3>
                </div>
                <div className="h-12 w-12 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                  <span className="text-blue-600 dark:text-blue-400 font-semibold">
                    T
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Published Blogs Card */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    Published
                  </p>
                  <h3 className="text-2xl font-bold mt-2">
                    {statistics.loading ? (
                      <div className="h-8 w-12 bg-muted animate-pulse rounded"></div>
                    ) : (
                      statistics.published
                    )}
                  </h3>
                </div>
                <div className="h-12 w-12 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                  <span className="text-green-600 dark:text-green-400 font-semibold">
                    P
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Draft Blogs Card */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    Draft
                  </p>
                  <h3 className="text-2xl font-bold mt-2">
                    {statistics.loading ? (
                      <div className="h-8 w-12 bg-muted animate-pulse rounded"></div>
                    ) : (
                      statistics.draft
                    )}
                  </h3>
                </div>
                <div className="h-12 w-12 rounded-full bg-yellow-100 dark:bg-yellow-900/30 flex items-center justify-center">
                  <span className="text-yellow-600 dark:text-yellow-400 font-semibold">
                    D
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Archived Blogs Card */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    Archived
                  </p>
                  <h3 className="text-2xl font-bold mt-2">
                    {statistics.loading ? (
                      <div className="h-8 w-12 bg-muted animate-pulse rounded"></div>
                    ) : (
                      statistics.archived
                    )}
                  </h3>
                </div>
                <div className="h-12 w-12 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                  <span className="text-red-600 dark:text-red-400 font-semibold">
                    A
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/*  */}
        {/* statistics for current page */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    Published
                  </p>
                  <h3 className="text-2xl font-bold mt-2">
                    {blogs.filter((blog) => blog.status === "published").length}
                  </h3>
                </div>
                <div className="h-12 w-12 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                  <span className="text-green-600 dark:text-green-400 font-semibold">
                    P
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    Draft
                  </p>
                  <h3 className="text-2xl font-bold mt-2">
                    {blogs.filter((blog) => blog.status === "draft").length}
                  </h3>
                </div>
                <div className="h-12 w-12 rounded-full bg-yellow-100 dark:bg-yellow-900/30 flex items-center justify-center">
                  <span className="text-yellow-600 dark:text-yellow-400 font-semibold">
                    D
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    Archived
                  </p>
                  <h3 className="text-2xl font-bold mt-2">
                    {blogs.filter((blog) => blog.status === "archived").length}
                  </h3>
                </div>
                <div className="h-12 w-12 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                  <span className="text-red-600 dark:text-red-400 font-semibold">
                    A
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/*  */}

        <Card>
          <CardHeader>
            <CardTitle>
              All Blog Posts (
              {totalPages > 1
                ? `Page ${currentPage} of ${totalPages}`
                : `Total ${blogs.length}`}
              )
            </CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="text-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
                <p className="mt-2 text-muted-foreground">Loading blogs...</p>
              </div>
            ) : blogs.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-muted-foreground">No blog posts found.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                {/*  */}

                <div className="flex items-center justify-between mb-4">
                  <div className="text-sm text-muted-foreground">
                    Showing {blogs.length} blogs per page
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm">Items per page:</span>
                    <select
                      value={perPage}
                      onChange={(e) => {
                        setPerPage(Number(e.target.value));
                        setCurrentPage(1); // Reset to first page when changing items per page
                      }}
                      className="p-2 border rounded-md text-sm"
                    >
                      <option value="5">5</option>
                      <option value="10">10</option>
                      <option value="25">25</option>
                      <option value="50">50</option>
                    </select>
                  </div>
                </div>

                {/*  */}
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Title</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Author</TableHead>
                      <TableHead>Language</TableHead>
                      <TableHead>Paragraphs</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Published Date</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {blogs.map((blog) => {
                      // Count non-empty paragraphs
                      const paragraphCount = [
                        blog.paragraph1,
                        blog.paragraph2,
                        blog.paragraph3,
                      ].filter((p) => p && p.trim().length > 0).length;

                      return (
                        <TableRow key={blog.id}>
                          <TableCell className="font-medium max-w-xs truncate">
                            {blog.title}
                          </TableCell>
                          <TableCell>{blog.category}</TableCell>
                          <TableCell>{blog.author}</TableCell>
                          <TableCell>
                            <Badge variant="outline">
                              {blog.language?.toUpperCase() || "EN"}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <Badge variant="secondary">
                              {paragraphCount} paragraphs
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <Badge
                              variant={
                                blog.status === "published"
                                  ? "default"
                                  : blog.status === "archived"
                                  ? "destructive"
                                  : "secondary"
                              }
                            >
                              {blog.status.charAt(0).toUpperCase() +
                                blog.status.slice(1)}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            {blog.published_at
                              ? new Date(blog.published_at).toLocaleDateString()
                              : new Date(blog.created_at).toLocaleDateString()}
                          </TableCell>
                          <TableCell>
                            <div className="flex space-x-2">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => openDialog(blog)}
                              >
                                <Edit className="w-4 h-4" />
                              </Button>
                              <Button
                                variant="destructive"
                                size="sm"
                                onClick={() => handleDelete(blog.id)}
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>

                {/*  */}

                {/* Add this after the Table component */}
                {blogs.length > 0 && totalPages > 1 && (
                  <div className="flex items-center justify-between mt-4">
                    <div className="text-sm text-muted-foreground">
                      Page {currentPage} of {totalPages} • Total {blogs.length}{" "}
                      blogs
                    </div>
                    <div className="flex items-center space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() =>
                          setCurrentPage((prev) => Math.max(prev - 1, 1))
                        }
                        disabled={currentPage === 1 || loading}
                      >
                        Previous
                      </Button>
                      <div className="flex items-center space-x-1">
                        {Array.from(
                          { length: Math.min(5, totalPages) },
                          (_, i) => {
                            let pageNum;
                            if (totalPages <= 5) {
                              pageNum = i + 1;
                            } else if (currentPage <= 3) {
                              pageNum = i + 1;
                            } else if (currentPage >= totalPages - 2) {
                              pageNum = totalPages - 4 + i;
                            } else {
                              pageNum = currentPage - 2 + i;
                            }

                            return (
                              <Button
                                key={pageNum}
                                variant={
                                  currentPage === pageNum
                                    ? "default"
                                    : "outline"
                                }
                                size="sm"
                                onClick={() => setCurrentPage(pageNum)}
                                disabled={loading}
                              >
                                {pageNum}
                              </Button>
                            );
                          }
                        )}
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() =>
                          setCurrentPage((prev) =>
                            Math.min(prev + 1, totalPages)
                          )
                        }
                        disabled={currentPage === totalPages || loading}
                      >
                        Next
                      </Button>
                    </div>
                  </div>
                )}

                {/*  */}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default BlogManagement;
