"use client";

import { useState, useEffect } from "react";
import { SettingsLayout } from "@/components/settings/SettingsLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  BarChart3,
  Eye,
  Users,
  Calendar,
  Folder,
  User,
  Trash,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const LARAVEL_API_URL =
  import.meta.env.VITE_LARAVEL_API_URL ||
  "https://backend.nordsafe-ehs.com/api";

interface BlogStat {
  blog_id: number;
  title: string;
  category: string;
  author: string;
  status: string;
  published_at: string;
  view_count: number;
  unique_visitors: number;
  image_url: string | null;
}

const BlogStatisticsPage = () => {
  const [blogStats, setBlogStats] = useState<BlogStat[]>([]);
  const [loading, setLoading] = useState(false);

  const [selectedBlog, setSelectedBlog] = useState<BlogStat | null>(null);
  const [isBlogDetailsOpen, setIsBlogDetailsOpen] = useState(false);
  const [blogDetailsLoading, setBlogDetailsLoading] = useState(false);

  const [isClearDialogOpen, setIsClearDialogOpen] = useState(false);
  const [clearStartDate, setClearStartDate] = useState("");
  const [clearEndDate, setClearEndDate] = useState("");
  const [isClearing, setIsClearing] = useState(false);

  const [startDate, setStartDate] = useState<string>(() => {
    const date = new Date();
    date.setDate(date.getDate() - 30);
    return date.toISOString().split("T")[0];
  });
  const [endDate, setEndDate] = useState<string>(() => {
    return new Date().toISOString().split("T")[0];
  });

  // Add this useEffect hook
  useEffect(() => {
    loadBlogStatistics();
  }, [startDate, endDate]);

  const [blogAnalytics, setBlogAnalytics] = useState<any[]>([]);
  const [blogAnalyticsLoading, setBlogAnalyticsLoading] = useState(false);

  const handleBlogClick = async (blog: BlogStat) => {
    setSelectedBlog(blog);
    setIsBlogDetailsOpen(true);
    setBlogAnalyticsLoading(true);

    try {
      const params = new URLSearchParams({
        start_date: startDate,
        end_date: endDate,
      });

      const response = await fetch(
        `${LARAVEL_API_URL}/analytics/blog-details/${blog.blog_id}?${params}`
      );

      if (response.ok) {
        const result = await response.json();
        setBlogAnalytics(result.data.analytics || []);
      }
    } catch (error) {
      console.error("Error loading blog analytics:", error);
      toast.error("Failed to load blog analytics");
    } finally {
      setBlogAnalyticsLoading(false);
    }
  };

  // Add this function
  const loadBlogStatistics = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        start_date: startDate,
        end_date: endDate,
      });
      const response = await fetch(
        `${LARAVEL_API_URL}/analytics/blog-statistics?${params}`
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();

      let statisticsData;
      if (result.success !== undefined) {
        statisticsData = result.data;
      } else {
        statisticsData = result.data || result;
      }

      setBlogStats(Array.isArray(statisticsData) ? statisticsData : []);
    } catch (error) {
      console.error("Error loading blog statistics:", error);
      toast.error("Failed to load blog statistics");
      setBlogStats([]);
    } finally {
      setLoading(false);
    }
  };
  const formatDateTime = (dateTime: string) => {
    return new Date(dateTime).toLocaleString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  };

  const handleClearData = async () => {
    setIsClearing(true);
    try {
      const response = await fetch(
        `${LARAVEL_API_URL}/analytics/clear-blog-data`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            start_date: clearStartDate,
            end_date: clearEndDate,
          }),
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();

      if (result.success) {
        toast.success("Blog analytics data cleared successfully");
        setIsClearDialogOpen(false);
        loadBlogStatistics(); // Refresh the data
      } else {
        throw new Error(result.message || "Failed to clear data");
      }
    } catch (error) {
      console.error("Error clearing blog analytics data:", error);
      toast.error("Failed to clear blog analytics data");
    } finally {
      setIsClearing(false);
    }
  };

  const exportToCSV = () => {
    if (blogStats.length === 0) {
      toast.error("No data to export");
      return;
    }

    try {
      const headers = [
        "Rank",
        "Title",
        "Category",
        "Author",
        "Status",
        "Published Date",
        "Views",
        "Unique Visitors",
        "Views Per Visitor",
      ];

      const csvRows = blogStats.map((blog, index) => [
        (index + 1).toString(),
        `"${blog.title.replace(/"/g, '""')}"`,
        `"${blog.category}"`,
        `"${blog.author}"`,
        `"${blog.status}"`,
        `"${formatDate(blog.published_at)}"`,
        blog.view_count.toString(),
        blog.unique_visitors.toString(),
        blog.view_count > 0
          ? (blog.view_count / blog.unique_visitors).toFixed(2)
          : "0",
      ]);

      const csvContent = [
        headers.join(","),
        ...csvRows.map((row) => row.join(",")),
      ].join("\n");

      const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
      const link = document.createElement("a");
      const url = URL.createObjectURL(blob);

      link.setAttribute("href", url);
      link.setAttribute(
        "download",
        `blog-statistics-${new Date().toISOString().split("T")[0]}.csv`
      );
      link.style.visibility = "hidden";

      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      toast.success("CSV exported successfully");
    } catch (error) {
      console.error("Error exporting CSV:", error);
      toast.error("Failed to export CSV");
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "published":
        return "text-green-600 bg-green-100";
      case "draft":
        return "text-yellow-600 bg-yellow-100";
      case "archived":
        return "text-gray-600 bg-gray-100";
      default:
        return "text-blue-600 bg-blue-100";
    }
  };

  const totalViews = blogStats.reduce((sum, blog) => sum + blog.view_count, 0);
  const totalUniqueVisitors = blogStats.reduce(
    (sum, blog) => sum + blog.unique_visitors,
    0
  );

  return (
    <SettingsLayout>
      <Card>
        <CardHeader>
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              Blog Statistics & Performance
            </CardTitle>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              {/* Date Range Filters */}
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="space-y-2">
                  <Label
                    htmlFor="start-date"
                    className="text-sm font-medium flex items-center gap-2"
                  >
                    <Calendar className="h-3 w-3" />
                    Start Date
                  </Label>
                  <Input
                    id="start-date"
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full sm:w-40"
                  />
                </div>
                <div className="space-y-2">
                  <Label
                    htmlFor="end-date"
                    className="text-sm font-medium flex items-center gap-2"
                  >
                    <Calendar className="h-3 w-3" />
                    End Date
                  </Label>
                  <Input
                    id="end-date"
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full sm:w-40"
                    max={new Date().toISOString().split("T")[0]}
                  />
                </div>
              </div>

              {/* Action Buttons Group */}
              <div className="flex flex-col space-y-2">
                <Label className="text-sm font-medium">Actions</Label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={exportToCSV}
                    disabled={blogStats.length === 0 || loading}
                    className="flex items-center justify-center"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Export CSV
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setClearStartDate(startDate);
                      setClearEndDate(endDate);
                      setIsClearDialogOpen(true);
                    }}
                    className="flex items-center justify-center"
                  >
                    <Trash className="h-4 w-4 mr-2" />
                    Clear Data
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </CardHeader>

        <CardContent>
          {loading ? (
            <div className="flex items-center justify-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Summary Cards */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-muted/50 p-4 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Folder className="h-4 w-4 text-blue-600" />
                    <span className="text-sm font-medium">Total Blogs</span>
                  </div>
                  <p className="text-2xl font-bold text-primary">
                    {blogStats.length}
                  </p>
                </div>
                <div className="bg-muted/50 p-4 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Eye className="h-4 w-4 text-green-600" />
                    <span className="text-sm font-medium">Total Views</span>
                  </div>
                  <p className="text-2xl font-bold text-primary">
                    {totalViews.toLocaleString()}
                  </p>
                </div>
                <div className="bg-muted/50 p-4 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Users className="h-4 w-4 text-orange-600" />
                    <span className="text-sm font-medium">Unique Visitors</span>
                  </div>
                  <p className="text-2xl font-bold text-primary">
                    {totalUniqueVisitors.toLocaleString()}
                  </p>
                </div>
                <div className="bg-muted/50 p-4 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <BarChart3 className="h-4 w-4 text-purple-600" />
                    <span className="text-sm font-medium">Avg. Views</span>
                  </div>
                  <p className="text-2xl font-bold text-primary">
                    {blogStats.length > 0
                      ? Math.round(totalViews / blogStats.length)
                      : 0}
                  </p>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
      {/* Blog Statistics Table */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Blog Performance</h3>
        {blogStats.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <p>No blog view data available yet.</p>
            <p className="text-sm mt-2">
              Blog views will appear here as visitors read your content.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {blogStats.map((blog, index) => (
              <div
                key={blog.blog_id}
                className="border rounded-lg p-4 hover:bg-muted/30 transition-colors cursor-pointer"
                onClick={() => handleBlogClick(blog)}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-start gap-3">
                      {blog.image_url && (
                        <img
                          src={blog.image_url}
                          alt={blog.title}
                          className="w-16 h-16 object-cover rounded-lg flex-shrink-0"
                        />
                      )}
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-semibold text-lg">
                            {blog.title}
                          </h4>
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
                              blog.status
                            )}`}
                          >
                            {blog.status.charAt(0).toUpperCase() +
                              blog.status.slice(1)}
                          </span>
                        </div>

                        <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-2">
                          <div className="flex items-center gap-1">
                            <User className="h-3 w-3" />
                            <span>{blog.author}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Folder className="h-3 w-3" />
                            <span>{blog.category}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            <span>{formatDate(blog.published_at)}</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-6 mt-2">
                          <div className="flex items-center gap-2">
                            <Eye className="h-4 w-4 text-green-600" />
                            <span className="font-medium">
                              {blog.view_count} views
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Users className="h-4 w-4 text-orange-600" />
                            <span className="font-medium">
                              {blog.unique_visitors} unique visitors
                            </span>
                          </div>
                          {blog.view_count > 0 && (
                            <div className="text-sm text-muted-foreground">
                              Views per visitor:{" "}
                              {(blog.view_count / blog.unique_visitors).toFixed(
                                1
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="text-right ml-4">
                    <div className="text-2xl font-bold text-primary">
                      #{index + 1}
                    </div>
                    <div className="text-sm text-muted-foreground mt-1">
                      Rank
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* sd */}

      <Dialog open={isBlogDetailsOpen} onOpenChange={setIsBlogDetailsOpen}>
        <DialogContent className="max-w-6xl max-h-[80vh] overflow-hidden flex flex-col">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Eye className="h-5 w-5" />
              Blog Analytics: {selectedBlog?.title}
            </DialogTitle>
            <DialogDescription>
              Visitor analytics for this blog between {startDate} and {endDate}
            </DialogDescription>
          </DialogHeader>

          <div className="flex-1 overflow-auto">
            {blogAnalyticsLoading ? (
              <div className="flex items-center justify-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
              </div>
            ) : blogAnalytics.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <p>No visitor data available for this blog.</p>
              </div>
            ) : (
              <div className="border rounded-lg">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Time</TableHead>
                      <TableHead>Action Type</TableHead>
                      <TableHead>Country</TableHead>
                      <TableHead>User Agent</TableHead>
                      <TableHead>IP Address</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {blogAnalytics.map((analytic) => (
                      <TableRow key={analytic.id}>
                        <TableCell className="whitespace-nowrap">
                          {formatDateTime(analytic.visit_time)}
                        </TableCell>
                        <TableCell>
                          <span
                            className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                              analytic.event_type === "get_started_click"
                                ? "bg-green-100 text-green-800"
                                : "bg-blue-100 text-blue-800"
                            }`}
                          >
                            {analytic.event_type === "get_started_click"
                              ? "Get Started Click"
                              : "Page Visit"}
                          </span>
                        </TableCell>
                        <TableCell>
                          {analytic.country_name || "Unknown"} (
                          {analytic.country_code || "N/A"})
                        </TableCell>
                        <TableCell className="max-w-xs truncate">
                          {analytic.user_agent || "N/A"}
                        </TableCell>
                        <TableCell className="whitespace-nowrap">
                          {analytic.ip_address || "N/A"}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between pt-4 border-t">
            <p className="text-sm text-muted-foreground">
              Showing {blogAnalytics.length} visitor records
            </p>
            <Button
              variant="outline"
              onClick={() => setIsBlogDetailsOpen(false)}
            >
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>
      {/* sd */}

      {/* new dialog */}
      {/* Add this Dialog at the end of your component, before the closing SettingsLayout */}
      <Dialog open={isClearDialogOpen} onOpenChange={setIsClearDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Clear Blog Analytics Data</DialogTitle>
            <DialogDescription>
              This will permanently delete all blog analytics records between
              the selected dates.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="clear-start-date">Start Date</Label>
              <Input
                id="clear-start-date"
                type="date"
                value={clearStartDate}
                onChange={(e) => setClearStartDate(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="clear-end-date">End Date</Label>
              <Input
                id="clear-end-date"
                type="date"
                value={clearEndDate}
                onChange={(e) => setClearEndDate(e.target.value)}
              />
            </div>
          </div>

          <div className="flex justify-end space-x-2">
            <Button
              variant="outline"
              onClick={() => setIsClearDialogOpen(false)}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleClearData}
              disabled={isClearing || !clearStartDate || !clearEndDate}
            >
              {isClearing ? "Deleting..." : "Delete Data"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* new dialog end */}
    </SettingsLayout>
  );
};

export default BlogStatisticsPage;
