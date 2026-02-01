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
import { Plus, Edit, Trash2, Calendar } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { advertiseApiService, Advertise } from "@/services/Advertise_api";
import { toast } from "sonner";
import Header from "@/components/Header";

interface AdvertiseFormData {
  id?: string;
  advertise_text: string;
  promo_code: string;
  status: "active" | "inactive";
  start_date: string;
  end_date: string;
}

const AdvertiseManagement = () => {
  const { t } = useLanguage();
  
  const [advertisements, setAdvertisements] = useState<Advertise[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingAdvertise, setEditingAdvertise] = useState<Advertise | null>(null);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<AdvertiseFormData>({
    advertise_text: "",
    promo_code: "",
    status: "inactive",
    start_date: "",
    end_date: ""
  });

  useEffect(() => {
    fetchAdvertisements();
  }, []);

  const fetchAdvertisements = async () => {
    try {
      setLoading(true);
      const response = await advertiseApiService.getAdvertisements();
      setAdvertisements(response.data || []);
    } catch (error) {
      console.error('Error fetching advertisements:', error);
      toast.error('Failed to load advertisements');
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      advertise_text: "",
      promo_code: "",
      status: "inactive",
      start_date: "",
      end_date: ""
    });
    setEditingAdvertise(null);
  };

  const openDialog = (advertise?: Advertise) => {
    if (advertise) {
      setEditingAdvertise(advertise);
      setFormData({
        advertise_text: advertise.advertise_text,
        promo_code: advertise.promo_code || "",
        status: advertise.status as "active" | "inactive",
        start_date: advertise.start_date ? new Date(advertise.start_date).toISOString().split('T')[0] : "",
        end_date: advertise.end_date ? new Date(advertise.end_date).toISOString().split('T')[0] : ""
      });
    } else {
      resetForm();
    }
    setIsDialogOpen(true);
  };

  const handleSubmit = async () => {
    if (!formData.advertise_text) {
      toast.error('Please fill in all required fields');
      return;
    }

    // Validate dates
    if (formData.start_date && formData.end_date && new Date(formData.start_date) > new Date(formData.end_date)) {
      toast.error('End date cannot be before start date');
      return;
    }

    setLoading(true);
    try {
      const submitData = {
        ...formData,
        start_date: formData.start_date ? new Date(formData.start_date).toISOString() : null,
        end_date: formData.end_date ? new Date(formData.end_date).toISOString() : null
      };

      if (editingAdvertise) {
        await advertiseApiService.updateAdvertise(editingAdvertise.id, submitData);
        toast.success('Advertisement updated successfully');
      } else {
        await advertiseApiService.createAdvertise(submitData);
        toast.success('Advertisement created successfully');
      }
      
      setIsDialogOpen(false);
      resetForm();
      fetchAdvertisements();
    } catch (error) {
      console.error('Error saving advertisement:', error);
      toast.error('Failed to save advertisement');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this advertisement?")) return;

    try {
      await advertiseApiService.deleteAdvertise(id);
      toast.success('Advertisement deleted successfully');
      fetchAdvertisements();
    } catch (error) {
      console.error('Error deleting advertisement:', error);
      toast.error('Failed to delete advertisement');
    }
  };

  const getStatusBadge = (advertise: Advertise) => {
    const now = new Date();
    const startDate = new Date(advertise.start_date);
    const endDate = advertise.end_date ? new Date(advertise.end_date) : null;

    if (advertise.status === 'inactive') {
      return <Badge variant="secondary">Inactive</Badge>;
    }

    if (now < startDate) {
      return <Badge variant="outline">Scheduled</Badge>;
    }

    if (endDate && now > endDate) {
      return <Badge variant="destructive">Expired</Badge>;
    }

    return <Badge variant="default">Active</Badge>;
  };

  const isCurrentlyActive = (advertise: Advertise) => {
    const now = new Date();
    const startDate = new Date(advertise.start_date);
    const endDate = advertise.end_date ? new Date(advertise.end_date) : null;

    return advertise.status === 'active' && 
           now >= startDate && 
           (!endDate || now <= endDate);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="container mx-auto py-24 px-4">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-foreground mb-4">Advertisement Management</h1>
            <p className="text-lg text-muted-foreground">Create, edit, and manage your advertisements</p>
          </div>
          
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={() => openDialog()}>
                <Plus className="w-4 h-4 mr-2" />
                Add New Advertisement
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>{editingAdvertise ? "Edit Advertisement" : "Create New Advertisement"}</DialogTitle>
                <DialogDescription>
                  Fill in the details below to {editingAdvertise ? "update" : "create"} your advertisement.
                </DialogDescription>
              </DialogHeader>
              
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium">Advertisement Text *</label>
                  <Textarea
                    value={formData.advertise_text}
                    onChange={(e) => setFormData({...formData, advertise_text: e.target.value})}
                    placeholder="Enter your advertisement text"
                    rows={4}
                    required
                  />
                </div>
                
                <div>
                  <label className="text-sm font-medium">Promo Code</label>
                  <Input
                    value={formData.promo_code}
                    onChange={(e) => setFormData({...formData, promo_code: e.target.value})}
                    placeholder="e.g., SUMMER20, WELCOME10"
                  />
                </div>               
              
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium">Start Date</label>
                    <Input
                      type="date"
                      value={formData.start_date}
                      onChange={(e) => setFormData({...formData, start_date: e.target.value})}
                    />
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium">End Date</label>
                    <Input
                      type="date"
                      value={formData.end_date}
                      onChange={(e) => setFormData({...formData, end_date: e.target.value})}
                    />
                  </div>
                </div>
                
                <div>
                  <label className="text-sm font-medium">Status</label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({...formData, status: e.target.value as "active" | "inactive"})}
                    className="w-full p-2 border border-input rounded-md bg-background"
                  >
                    <option value="inactive">Inactive</option>
                    <option value="active">Active</option>
                  </select>
                </div>
                
                <div className="flex justify-end space-x-2 pt-4">
                  <Button variant="outline" onClick={() => setIsDialogOpen(false)} disabled={loading}>
                    Cancel
                  </Button>
                  <Button onClick={handleSubmit} disabled={loading}>
                    {loading ? "Saving..." : editingAdvertise ? "Update" : "Create"} Advertisement
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>All Advertisements</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Advertisement Text</TableHead>
                  <TableHead>Promo Code</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Start Date</TableHead>
                  <TableHead>End Date</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {advertisements.map((advertise) => (
                  <TableRow key={advertise.id} className={isCurrentlyActive(advertise) ? "bg-green-50" : ""}>
                    <TableCell className="font-medium max-w-xs truncate">
                      {advertise.advertise_text}
                    </TableCell>
                    <TableCell>
                      {advertise.promo_code ? (
                        <Badge variant="outline">{advertise.promo_code}</Badge>
                      ) : (
                        <span className="text-muted-foreground">-</span>
                      )}
                    </TableCell>

                    <TableCell>
                      {getStatusBadge(advertise)}
                    </TableCell>
                    <TableCell>
                      {advertise.start_date ? new Date(advertise.start_date).toLocaleDateString() : '-'}
                    </TableCell>
                    <TableCell>
                      {advertise.end_date ? new Date(advertise.end_date).toLocaleDateString() : 'No end date'}
                    </TableCell>
                    <TableCell>
                      <div className="flex space-x-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => openDialog(advertise)}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => handleDelete(advertise.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdvertiseManagement;