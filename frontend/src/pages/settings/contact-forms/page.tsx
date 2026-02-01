"use client";

import { useState, useEffect } from "react";
import { SettingsLayout } from "@/components/settings/SettingsLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { toast } from "sonner";
import {
  Search,
  Mail,
  Building,
  Phone,
  Calendar,
  Filter,
  Download,
  User,
  MessageSquare,
  Clock,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const LARAVEL_API_URL =
  import.meta.env.VITE_LARAVEL_API_URL ||
  "https://backend.nordsafe-ehs.com/api";

interface ContactForm {
  id: number;
  name: string;
  email: string;
  company: string;
  phone_number: string;
  service_type: string;
  message: string;
  status: string;
  created_at: string;
  consultation_booking?: {
    date: string;
    start_time: string;
    end_time: string;
  };
}

const ContactFormsPage = () => {
  const [submissions, setSubmissions] = useState<ContactForm[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [pagination, setPagination] = useState({
    current_page: 1,
    last_page: 1,
    per_page: 15,
    total: 0,
  });

  const [selectedSubmission, setSelectedSubmission] =
    useState<ContactForm | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const exportToCSV = () => {
    if (submissions.length === 0) {
      toast.error("No data to export");
      return;
    }

    try {
      const headers = [
        "ID",
        "Name",
        "Email",
        "Company",
        "Phone",
        "Service Type",
        "Status",
        "Message",
        "Date",
      ];
      const csvRows = submissions.map((submission) => [
        `"MSG-${submission.id}"`, 
        `"${submission.name.replace(/"/g, '""')}"`,
        `"${submission.email}"`,
        `"${submission.company.replace(/"/g, '""')}"`,
        `"${submission.phone_number}"`,
        `"${submission.service_type}"`,
        `"${submission.status}"`,
        `"${submission.message.replace(/"/g, '""')}"`,
        `"${submission.created_at}"`,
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
        `contact-forms-${new Date().toISOString().split("T")[0]}.csv`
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

  useEffect(() => {
    loadSubmissions();
  }, [pagination.current_page, statusFilter]);

  const loadSubmissions = async (page = 1) => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: page.toString(),
        per_page: pagination.per_page.toString(),
        ...(statusFilter !== "all" && { status: statusFilter }),
        ...(searchTerm && { search: searchTerm }),
      });

      const response = await fetch(`${LARAVEL_API_URL}/contact-form?${params}`);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();

      if (result.success) {
        setSubmissions(result.data);
        setPagination(result.pagination);
      } else {
        throw new Error(result.message);
      }
    } catch (error) {
      console.error("Error loading contact forms:", error);
      toast.error("Failed to load contact forms");
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    loadSubmissions(1);
  };

  const handleStatusUpdate = async (id: number, newStatus: string) => {
    try {
      const response = await fetch(
        `${LARAVEL_API_URL}/contact-form/${id}/status`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ status: newStatus }),
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();

      if (result.success) {
        toast.success("Status updated successfully");
        // Update local state
        setSubmissions((prev) =>
          prev.map((sub) =>
            sub.id === id ? { ...sub, status: newStatus } : sub
          )
        );
      } else {
        throw new Error(result.message);
      }
    } catch (error) {
      console.error("Error updating status:", error);
      toast.error("Failed to update status");
    }
  };

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      new: { variant: "default" as const, label: "New" },
      contacted: { variant: "secondary" as const, label: "Contacted" },
      quoted: { variant: "outline" as const, label: "Quoted" },
      converted: { variant: "default" as const, label: "Converted" },
      archived: { variant: "secondary" as const, label: "Archived" },
    };

    const config =
      statusConfig[status as keyof typeof statusConfig] || statusConfig.new;

    return <Badge variant={config.variant}>{config.label}</Badge>;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <SettingsLayout>
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Contact Form Submissions</span>

              <Button variant="outline" size="sm" onClick={exportToCSV}>
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {/* Filters and Search */}
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <form onSubmit={handleSearch} className="flex-1 flex gap-2">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    placeholder="Search by name, email, company..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Button type="submit">Search</Button>
              </form>

              <div className="flex gap-2">
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-[180px]">
                    <Filter className="h-4 w-4 mr-2" />
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="new">New</SelectItem>
                    <SelectItem value="contacted">Contacted</SelectItem>
                    <SelectItem value="quoted">Quoted</SelectItem>
                    <SelectItem value="converted">Converted</SelectItem>
                    <SelectItem value="archived">Archived</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Table */}
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Contact</TableHead>
                    <TableHead>Company</TableHead>
                    <TableHead>Service</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {loading ? (
                    <TableRow>
                      <TableCell colSpan={7} className="text-center py-8">
                        Loading...
                      </TableCell>
                    </TableRow>
                  ) : submissions.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={7} className="text-center py-8">
                        No contact form submissions found.
                      </TableCell>
                    </TableRow>
                  ) : (
                    submissions.map((submission) => (
                      <TableRow key={submission.id}>
                        <TableCell className="font-medium">
                          MSG-{submission.id} {/* Add this */}
                        </TableCell>
                        <TableCell className="font-medium">
                          {submission.name}
                        </TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <Mail className="h-3 w-3" />
                              <span className="text-sm">
                                {submission.email}
                              </span>
                            </div>
                            {submission.phone_number && (
                              <div className="flex items-center gap-2">
                                <Phone className="h-3 w-3" />
                                <span className="text-sm">
                                  {submission.phone_number}
                                </span>
                              </div>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Building className="h-3 w-3" />
                            <span>{submission.company}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" className="capitalize">
                            {submission.service_type.replace("-", " ")}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Select
                            value={submission.status}
                            onValueChange={(value) =>
                              handleStatusUpdate(submission.id, value)
                            }
                          >
                            <SelectTrigger className="w-[130px]">
                              {getStatusBadge(submission.status)}
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="new">New</SelectItem>
                              <SelectItem value="contacted">
                                Contacted
                              </SelectItem>
                              <SelectItem value="quoted">Quoted</SelectItem>
                              <SelectItem value="converted">
                                Converted
                              </SelectItem>
                              <SelectItem value="archived">Archived</SelectItem>
                            </SelectContent>
                          </Select>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Calendar className="h-3 w-3" />
                            <span className="text-sm">
                              {formatDate(submission.created_at)}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              setSelectedSubmission(submission);
                              setIsDialogOpen(true);
                            }}
                          >
                            View
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>

            {/* Pagination */}
            {pagination.last_page > 1 && (
              <div className="flex items-center justify-between mt-4">
                <div className="text-sm text-gray-500">
                  Showing{" "}
                  {(pagination.current_page - 1) * pagination.per_page + 1} to{" "}
                  {Math.min(
                    pagination.current_page * pagination.per_page,
                    pagination.total
                  )}{" "}
                  of {pagination.total} entries
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={pagination.current_page === 1}
                    onClick={() => loadSubmissions(pagination.current_page - 1)}
                  >
                    Previous
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={pagination.current_page === pagination.last_page}
                    onClick={() => loadSubmissions(pagination.current_page + 1)}
                  >
                    Next
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/*  */}

      {/* View Submission Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="w-[95vw] max-w-2xl sm:w-full max-h-[90vh] overflow-y-auto">

          <DialogHeader>
            <DialogTitle>Contact Form Submission</DialogTitle>
            <DialogDescription>
              Detailed information about this submission
            </DialogDescription>
          </DialogHeader>

          {selectedSubmission && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                <div className="space-y-2">
                  <Label>Consultation ID</Label>
                  <div className="p-2 border rounded font-mono font-bold">
                  MSG-{selectedSubmission.id}
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Name</Label>
                  <div className="flex items-center gap-2 p-2 border rounded">
                    <User className="h-4 w-4" />
                    <span>{selectedSubmission.name}</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Email</Label>
                  <div className="flex items-center gap-2 p-2 border rounded">
                    <Mail className="h-4 w-4" />
                    <span>{selectedSubmission.email}</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Company</Label>
                  <div className="flex items-center gap-2 p-2 border rounded">
                    <Building className="h-4 w-4" />
                    <span>{selectedSubmission.company}</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Phone</Label>
                  <div className="flex items-center gap-2 p-2 border rounded">
                    <Phone className="h-4 w-4" />
                    <span>
                      {selectedSubmission.phone_number || "Not provided"}
                    </span>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Service Type</Label>
                  <div className="p-2 border rounded capitalize">
                    {selectedSubmission.service_type.replace("-", " ")}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Status</Label>
                  <div className="p-2 border rounded">
                    {getStatusBadge(selectedSubmission.status)}
                  </div>
                </div>

                {selectedSubmission.consultation_booking && (
                <div className="sm:col-span-2 rounded-lg border p-4 bg-muted/40 space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        Consultation Date
                      </Label>
                      <div className="p-2 border rounded bg-background">
                        {new Date(
                          selectedSubmission.consultation_booking.date
                        ).toLocaleDateString()}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label className="flex items-center gap-2">
                        <Clock className="h-4 w-4" />
                        Consultation Time
                      </Label>
                      <div className="p-2 border rounded bg-background">
                        {selectedSubmission.consultation_booking.start_time.slice(0, 5)} –{" "}
                        {selectedSubmission.consultation_booking.end_time.slice(0, 5)}
                      </div>
                    </div>
                  </div>
                </div>
              )}




              </div>

              <div className="space-y-2">
                <Label className="flex items-center gap-2">
                  <MessageSquare className="h-4 w-4" />
                  Message
                </Label>
                <div className="p-3 border rounded bg-gray-50 min-h-[100px]">
                  {selectedSubmission.message}
                </div>
              </div>

              <div className="space-y-2">
                <Label className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  Submitted Date
                </Label>
                <div className="p-2 border rounded">
                  {formatDate(selectedSubmission.created_at)}
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/*  */}
    </SettingsLayout>
  );
};

export default ContactFormsPage;
