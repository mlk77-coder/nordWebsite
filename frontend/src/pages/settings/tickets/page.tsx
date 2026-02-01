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
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import {
  Search,
  Plus,
  Filter,
  Download,
  User,
  MessageSquare,
  Calendar,
  Mail,
  Building,
  Phone,
  Edit,
  Trash2,
  Eye,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { useAuth } from "@/contexts/AuthContext";

const LARAVEL_API_URL =
  import.meta.env.VITE_LARAVEL_API_URL ||
  "https://backend.nordsafe-ehs.com/api";

interface Ticket {
  id: number;
  client_name: string;
  client_email: string;
  problem_description: string;
  responsable_person: string;
  status: string;
  created_at: string;
  updated_at: string;
}

const TicketsPage = () => {
  const { user } = useAuth();
  const isAdmin = user?.role === "admin";
  const checkPermission = (action: string) => {
    if (!isAdmin) {
      toast.error(`You don't have permission to ${action}`);
      return false;
    }
    return true;
  };

  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [pagination, setPagination] = useState({
    current_page: 1,
    last_page: 1,
    per_page: 15,
    total: 0,
  });

  // Modal states
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);

  // Form state
  const [formData, setFormData] = useState({
    client_name: "",
    client_email: "",
    problem_description: "",
    responsable_person: "",
    status: "open",
  });

  // Statistics state
  const [statistics, setStatistics] = useState({
    total: 0,
    open: 0,
    under_processing: 0,
    closed: 0,
  });

  // Load tickets
  useEffect(() => {
    loadTickets();
    loadStatistics();
  }, [pagination.current_page, statusFilter]);

  const loadTickets = async (page = 1) => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: page.toString(),
        per_page: pagination.per_page.toString(),
        ...(statusFilter !== "all" && { status: statusFilter }),
        ...(searchTerm && { search: searchTerm }),
      });

      const response = await fetch(`${LARAVEL_API_URL}/tickets?${params}`);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();

      if (result.success) {
        setTickets(result.data);
        setPagination(result.pagination);
      } else {
        throw new Error(result.message);
      }
    } catch (error) {
      //console.error("Error loading tickets:", error);
      toast.error("Failed to load tickets");
    } finally {
      setLoading(false);
    }
  };

  const loadStatistics = async () => {
    try {
      const response = await fetch(`${LARAVEL_API_URL}/tickets-statistics`);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();

      if (result.success) {
        setStatistics(result.data);
      }
    } catch (error) {
      console.error("Error loading statistics:");
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    loadTickets(1);
  };

  const handleCreateTicket = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await fetch(`${LARAVEL_API_URL}/tickets`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();

      if (result.success) {
        toast.success("Ticket created successfully");
        setIsCreateDialogOpen(false);
        resetForm();
        loadTickets();
        loadStatistics();
      } else {
        throw new Error(result.message);
      }
    } catch (error) {
      //   console.error("Error creating ticket:", error);
      toast.error("Failed to create ticket");
    }
  };

  const handleUpdateTicket = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedTicket) return;

    try {
      const response = await fetch(
        `${LARAVEL_API_URL}/tickets/${selectedTicket.id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();

      if (result.success) {
        toast.success("Ticket updated successfully");
        setIsEditDialogOpen(false);
        resetForm();
        loadTickets();
        loadStatistics();
      } else {
        throw new Error(result.message);
      }
    } catch (error) {
      //   console.error("Error updating ticket:", error);
      toast.error("Failed to update ticket");
    }
  };

  const handleStatusUpdate = async (id: number, newStatus: string) => {
    if (!checkPermission('update ticket status')) return;
    try {
      const response = await fetch(`${LARAVEL_API_URL}/tickets/${id}/status`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status: newStatus }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();

      if (result.success) {
        toast.success("Status updated successfully");
        // Update local state
        setTickets((prev) =>
          prev.map((ticket) =>
            ticket.id === id ? { ...ticket, status: newStatus } : ticket
          )
        );
        loadStatistics();
      } else {
        throw new Error(result.message);
      }
    } catch (error) {
      //   console.error("Error updating status:", error);
      toast.error("Failed to update status");
    }
  };

  const handleDeleteTicket = async (id: number) => {
    if (!checkPermission('delete tickets')) return;

    if (!confirm("Are you sure you want to delete this ticket?")) {
      return;
    }

    try {
      const response = await fetch(`${LARAVEL_API_URL}/tickets/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();

      if (result.success) {
        toast.success("Ticket deleted successfully");
        loadTickets();
        loadStatistics();
      } else {
        throw new Error(result.message);
      }
    } catch (error) {
      //   console.error("Error deleting ticket:", error);
      toast.error("Failed to delete ticket");
    }
  };

  const resetForm = () => {
    setFormData({
      client_name: "",
      client_email: "",
      problem_description: "",
      responsable_person: "",
      status: "open",
    });
    setSelectedTicket(null);
  };

  const openCreateDialog = () => {
    //if (!checkPermission('create tickets')) return;
    resetForm();
    setIsCreateDialogOpen(true);
  };

  const openViewDialog = (ticket: Ticket) => {
    setSelectedTicket(ticket);
    setIsViewDialogOpen(true);
  };

  const openEditDialog = (ticket: Ticket) => {
    if (!checkPermission('edit tickets')) return;
    setSelectedTicket(ticket);
    setFormData({
      client_name: ticket.client_name,
      client_email: ticket.client_email,
      problem_description: ticket.problem_description,
      responsable_person: ticket.responsable_person,
      status: ticket.status,
    });
    setIsEditDialogOpen(true);
  };

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      open: { variant: "destructive" as const, label: "Open" },
      "under processing": {
        variant: "secondary" as const,
        label: "Under Processing",
      },
      closed: { variant: "default" as const, label: "Closed" },
    };

    const config =
      statusConfig[status as keyof typeof statusConfig] || statusConfig.open;

    return <Badge variant={config.variant}>{config.label}</Badge>;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const exportToCSV = () => {
    if (tickets.length === 0) {
      toast.error("No data to export");
      return;
    }

    try {
      const headers = [
        "Ticket ID",
        "Client Name",
        "Client Email",
        "Problem Description",
        "Responsable Person",
        "Status",
        "Created Date",
        "Last Updated",
      ];
      const csvRows = tickets.map((ticket) => [
        `CMP-${ticket.id}`,
        `"${ticket.client_name.replace(/"/g, '""')}"`,
        `"${ticket.client_email.replace(/"/g, '""')}"`,
        `"${ticket.problem_description.replace(/"/g, '""')}"`,
        `"${ticket.responsable_person.replace(/"/g, '""')}"`,
        `"${ticket.status}"`,
        `"${ticket.created_at}"`,
        `"${ticket.updated_at}"`,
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
        `tickets-${new Date().toISOString().split("T")[0]}.csv`
      );
      link.style.visibility = "hidden";

      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      toast.success("CSV exported successfully");
    } catch (error) {
      //   console.error("Error exporting CSV:", error);
      toast.error("Failed to export CSV");
    }
  };

  return (
    <SettingsLayout>
      <div className="space-y-6">
        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-sm text-gray-500">Total Tickets</p>
                  <p className="text-2xl font-bold">{statistics.total}</p>
                </div>
                <div className="bg-blue-100 p-3 rounded-full">
                  <MessageSquare className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-sm text-gray-500">Open</p>
                  <p className="text-2xl font-bold">{statistics.open}</p>
                </div>
                <div className="bg-red-100 p-3 rounded-full">
                  <Eye className="h-6 w-6 text-red-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-sm text-gray-500">Under Processing</p>
                  <p className="text-2xl font-bold">
                    {statistics.under_processing}
                  </p>
                </div>
                <div className="bg-yellow-100 p-3 rounded-full">
                  <Filter className="h-6 w-6 text-yellow-600" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-sm text-gray-500">Closed</p>
                  <p className="text-2xl font-bold">{statistics.closed}</p>
                </div>
                <div className="bg-green-100 p-3 rounded-full">
                  <Calendar className="h-6 w-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Ticket Management</span>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={exportToCSV}>
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>
                <Button size="sm" onClick={openCreateDialog}>
                  <Plus className="h-4 w-4 mr-2" />
                  New Ticket
                </Button>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {/* Filters and Search */}
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <form onSubmit={handleSearch} className="flex-1 flex gap-2">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    placeholder="Search by client name, problem, or responsable person..."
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
                    <SelectItem value="open">Open</SelectItem>
                    <SelectItem value="under processing">
                      Under Processing
                    </SelectItem>
                    <SelectItem value="closed">Closed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Table */}
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Ticket ID</TableHead>
                    <TableHead>Client Name</TableHead>
                    <TableHead>Client Email</TableHead>
                    <TableHead>Problem Description</TableHead>
                    <TableHead>Responsable Person</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Created Date</TableHead>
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
                  ) : tickets.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={7} className="text-center py-8">
                        No tickets found.
                      </TableCell>
                    </TableRow>
                  ) : (
                    tickets.map((ticket) => (
                      <TableRow key={ticket.id}>
                        <TableCell className="font-medium">
                          CMP-{ticket.id}
                        </TableCell>
                        <TableCell className="font-medium">
                          {ticket.client_name}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Mail className="h-3 w-3" />
                            <span>{ticket.client_email}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="max-w-xs truncate">
                            {ticket.problem_description}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <User className="h-3 w-3" />
                            <span>{ticket.responsable_person}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Select
                            value={ticket.status}
                            onValueChange={(value) =>
                              handleStatusUpdate(ticket.id, value)
                            }
                            disabled={!isAdmin}
                          >
                            <SelectTrigger className="w-[150px]">
                              {getStatusBadge(ticket.status)}
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="open">Open</SelectItem>
                              <SelectItem value="under processing">
                                Under Processing
                              </SelectItem>
                              <SelectItem value="closed">Closed</SelectItem>
                            </SelectContent>
                          </Select>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Calendar className="h-3 w-3" />
                            <span className="text-sm">
                              {formatDate(ticket.created_at)}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => openViewDialog(ticket)}
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => openEditDialog(ticket)}
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleDeleteTicket(ticket.id)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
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
                    onClick={() => loadTickets(pagination.current_page - 1)}
                  >
                    Previous
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={pagination.current_page === pagination.last_page}
                    onClick={() => loadTickets(pagination.current_page + 1)}
                  >
                    Next
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Create Ticket Dialog */}
      <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Create New Ticket</DialogTitle>
            <DialogDescription>
              Add a new ticket to the system
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleCreateTicket}>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="client_name">Client Name</Label>
                <Input
                  id="client_name"
                  value={formData.client_name}
                  onChange={(e) =>
                    setFormData({ ...formData, client_name: e.target.value })
                  }
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="client_email">Client Email</Label>
                <Input
                  id="client_email"
                  type="email"
                  value={formData.client_email}
                  onChange={(e) =>
                    setFormData({ ...formData, client_email: e.target.value })
                  }
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="problem_description">Problem Description</Label>
                <Textarea
                  id="problem_description"
                  value={formData.problem_description}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      problem_description: e.target.value,
                    })
                  }
                  required
                  rows={4}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="responsable_person">Responsable Person</Label>
                <Input
                  id="responsable_person"
                  value={formData.responsable_person}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      responsable_person: e.target.value,
                    })
                  }
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="status">Status</Label>
                <Select
                  value={formData.status}
                  onValueChange={(value) =>
                    setFormData({ ...formData, status: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="open">Open</SelectItem>
                    <SelectItem value="under processing">
                      Under Processing
                    </SelectItem>
                    <SelectItem value="closed">Closed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter className="mt-6">
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsCreateDialogOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit">Create Ticket</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Edit Ticket Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Edit Ticket</DialogTitle>
            <DialogDescription>Update ticket information</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleUpdateTicket}>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="edit_client_name">Client Name</Label>
                <Input
                  id="edit_client_name"
                  value={formData.client_name}
                  onChange={(e) =>
                    setFormData({ ...formData, client_name: e.target.value })
                  }
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit_client_email">Client Email</Label>
                <Input
                  id="edit_client_email"
                  type="email"
                  value={formData.client_email}
                  onChange={(e) =>
                    setFormData({ ...formData, client_email: e.target.value })
                  }
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit_problem_description">
                  Problem Description
                </Label>
                <Textarea
                  id="edit_problem_description"
                  value={formData.problem_description}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      problem_description: e.target.value,
                    })
                  }
                  required
                  rows={4}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit_responsable_person">
                  Responsable Person
                </Label>
                <Input
                  id="edit_responsable_person"
                  value={formData.responsable_person}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      responsable_person: e.target.value,
                    })
                  }
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit_status">Status</Label>
                <Select
                  value={formData.status}
                  onValueChange={(value) =>
                    setFormData({ ...formData, status: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="open">Open</SelectItem>
                    <SelectItem value="under processing">
                      Under Processing
                    </SelectItem>
                    <SelectItem value="closed">Closed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter className="mt-6">
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsEditDialogOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit">Update Ticket</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* View Ticket Dialog */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Ticket Details</DialogTitle>
            <DialogDescription>
              Detailed information about this ticket
            </DialogDescription>
          </DialogHeader>

          {selectedTicket && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Ticket ID</Label>
                  <div className="p-2 border rounded font-mono font-bold">
                    CMP-{selectedTicket.id}
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Client Name</Label>
                  <div className="flex items-center gap-2 p-2 border rounded">
                    <User className="h-4 w-4" />
                    <span>{selectedTicket.client_name}</span>
                  </div>
                </div>
                <div className="col-span-2 space-y-2">
                  <Label className="flex items-center gap-2">
                    <MessageSquare className="h-4 w-4" />
                    Problem Description
                  </Label>
                  <div className="p-3 border rounded bg-gray-50 min-h-[100px]">
                    {selectedTicket.problem_description}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="flex items-center gap-2">
                    <Mail className="h-4 w-4" />
                    Client Email
                  </Label>
                  <div className="p-2 border rounded">
                    {selectedTicket.client_email}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Responsable Person</Label>
                  <div className="flex items-center gap-2 p-2 border rounded">
                    <User className="h-4 w-4" />
                    <span>{selectedTicket.responsable_person}</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Status</Label>
                  <div className="p-2 border rounded">
                    {getStatusBadge(selectedTicket.status)}
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    Created Date
                  </Label>
                  <div className="p-2 border rounded">
                    {formatDate(selectedTicket.created_at)}
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    Last Updated
                  </Label>
                  <div className="p-2 border rounded">
                    {formatDate(selectedTicket.updated_at)}
                  </div>
                </div>
              </div>
            </div>
          )}
          <DialogFooter className="mt-6">
            <Button onClick={() => setIsViewDialogOpen(false)}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </SettingsLayout>
  );
};

export default TicketsPage;
