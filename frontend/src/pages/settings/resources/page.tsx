"use client";

import { useState, useEffect } from "react";
import { SettingsLayout } from "@/components/settings/SettingsLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import { Plus, Edit, Trash2, Upload, X } from "lucide-react";

const LARAVEL_API_URL =
  import.meta.env.VITE_LARAVEL_API_URL ||
  "https://backend.nordsafe-ehs.com/api";

const ResourcesSettingsPage = () => {
  const [resources, setResources] = useState([]);
  const [isResourceDialogOpen, setIsResourceDialogOpen] = useState(false);
  const [editingResource, setEditingResource] = useState(null);
  const [resourceForm, setResourceForm] = useState({
    name: "",
    description: "",
    type: "",
    file: null,
  });
  const [resourceFileUploading, setResourceFileUploading] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadResources();
  }, []);

  const loadResources = async () => {
    try {
      const response = await fetch(`${LARAVEL_API_URL}/downloadable-resources`);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();

      if (result.success) {
        setResources(result.data || []);
      } else {
        throw new Error(result.message || "Failed to load resources");
      }
    } catch (error) {
      console.error("Error loading resources:", error);
      toast.error("Failed to load resources");
    }
  };

  const handleResourceSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("name", resourceForm.name);
      formData.append("description", resourceForm.description);
      formData.append("type", resourceForm.type);

      let url = `${LARAVEL_API_URL}/downloadable-resources`;
      let method = "POST";

      if (editingResource) {
        url = `${LARAVEL_API_URL}/downloadable-resources/${editingResource.id}`;
        method = "POST"; // Use POST for file uploads
        formData.append("_method", "PUT"); // Only add _method for edits
      }

      if (resourceForm.file) {
        formData.append("file", resourceForm.file);
      }

      // For new resources, file is required
      if (!editingResource && !resourceForm.file) {
        toast.error("Please upload a PDF file");
        setLoading(false);
        return;
      }

      const response = await fetch(url, {
        method: method,
        body: formData,
        // Don't set Content-Type header - let browser set it with boundary
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || `HTTP error! status: ${response.status}`
        );
      }

      toast.success(
        editingResource
          ? "Resource updated successfully"
          : "Resource created successfully"
      );

      setIsResourceDialogOpen(false);
      setEditingResource(null);
      setResourceForm({ name: "", description: "", type: "", file: null });
      loadResources();
    } catch (error) {
      console.error("Error saving resource:", error);

      // More detailed error message
      if (error.message.includes("Validation failed")) {
        toast.error("Please check all fields are filled correctly");
      } else {
        toast.error(error.message || "Failed to save resource");
      }
    } finally {
      setLoading(false);
      setResourceFileUploading(false);
    }
  };

  const handleEditResource = (resource) => {
    setEditingResource(resource);
    setResourceForm({
      name: resource.name,
      description: resource.description,
      type: resource.type,
      file: null,
    });
    setIsResourceDialogOpen(true);
  };

  const handleDeleteResource = async (resourceId) => {
    if (!confirm("Are you sure you want to delete this resource?")) return;

    try {
      const response = await fetch(
        `${LARAVEL_API_URL}/downloadable-resources/${resourceId}`,
        {
          method: "DELETE",
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || `HTTP error! status: ${response.status}`
        );
      }

      toast.success("Resource deleted successfully");
      loadResources();
    } catch (error) {
      console.error("Error deleting resource:", error);
      toast.error(error.message || "Failed to delete resource");
    }
  };

  const handleResourceFileChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type === "application/pdf") {
      setResourceForm((prev) => ({ ...prev, file }));
    } else {
      toast.error("Please select a PDF file");
      e.target.value = "";
    }
  };

  const removeResourceFile = () => {
    setResourceForm((prev) => ({ ...prev, file: null }));
  };

  return (
    <SettingsLayout>
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>System Instructions Management</CardTitle>
            <Dialog
              open={isResourceDialogOpen}
              onOpenChange={setIsResourceDialogOpen}
            >
              <DialogTrigger asChild>
                <Button
                  onClick={() => {
                    setEditingResource(null);
                    setResourceForm({
                      name: "",
                      description: "",
                      type: "",
                      file: null,
                    });
                  }}
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add Resource
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[525px]">
                <DialogHeader>
                  <DialogTitle>
                    {editingResource ? "Edit Resource" : "Add New Resource"}
                  </DialogTitle>
                </DialogHeader>
                <form onSubmit={handleResourceSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="resource-name">Name</Label>
                    <Input
                      id="resource-name"
                      value={resourceForm.name}
                      onChange={(e) =>
                        setResourceForm((prev) => ({
                          ...prev,
                          name: e.target.value,
                        }))
                      }
                      placeholder="Resource name"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="resource-description">Description</Label>
                    <Textarea
                      id="resource-description"
                      value={resourceForm.description}
                      onChange={(e) =>
                        setResourceForm((prev) => ({
                          ...prev,
                          description: e.target.value,
                        }))
                      }
                      placeholder="Resource description"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="resource-type">Type</Label>
                    <Select
                      value={resourceForm.type}
                      onValueChange={(value) =>
                        setResourceForm((prev) => ({ ...prev, type: value }))
                      }
                      required
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select resource type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Downloadable PDF">
                          Downloadable PDF
                        </SelectItem>
                        <SelectItem value="Guide">Guide</SelectItem>
                        <SelectItem value="Manual">Manual</SelectItem>
                        <SelectItem value="Checklist">Checklist</SelectItem>
                        <SelectItem value="Report">Report</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="resource-file">PDF File</Label>
                    <div className="flex flex-col gap-2">
                      {!resourceForm.file && !editingResource && (
                        <Input
                          id="resource-file"
                          type="file"
                          accept=".pdf"
                          onChange={handleResourceFileChange}
                          required={!editingResource}
                        />
                      )}
                      {resourceForm.file && (
                        <div className="flex items-center gap-2 p-2 bg-muted rounded-md">
                          <span className="text-sm flex-1">
                            {resourceForm.file.name}
                          </span>
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={removeResourceFile}
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      )}
                      {editingResource && !resourceForm.file && (
                        <div className="flex flex-col gap-2">
                          <p className="text-sm text-muted-foreground">
                            Current file will be kept if no new file is uploaded
                          </p>
                          <Input
                            type="file"
                            accept=".pdf"
                            onChange={handleResourceFileChange}
                          />
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex justify-end gap-2 pt-4">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setIsResourceDialogOpen(false)}
                    >
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      disabled={loading || resourceFileUploading}
                    >
                      {resourceFileUploading ? (
                        <>
                          <Upload className="h-4 w-4 mr-2 animate-spin" />
                          Uploading...
                        </>
                      ) : loading ? (
                        "Saving..."
                      ) : editingResource ? (
                        "Update Resource"
                      ) : (
                        "Add Resource"
                      )}
                    </Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {resources.length === 0 ? (
              <p className="text-muted-foreground text-center py-8">
                No resources available. Add your first resource to get started.
              </p>
            ) : (
              <div className="grid gap-4">
                {resources.map((resource) => (
                  <div
                    key={resource.id}
                    className="flex items-start justify-between p-4 border rounded-lg"
                  >
                    <div className="flex-1">
                      <h4 className="font-medium">{resource.name}</h4>
                      <p className="text-sm text-muted-foreground mt-1">
                        {resource.description}
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="text-xs bg-muted px-2 py-1 rounded">
                          {resource.type}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          Created:{" "}
                          {new Date(resource.created_at).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 ml-4">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEditResource(resource)}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDeleteResource(resource.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </SettingsLayout>
  );
};

export default ResourcesSettingsPage;
