"use client";

import { useState, useEffect } from "react";
import { SettingsLayout } from "@/components/settings/SettingsLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const LARAVEL_API_URL =
  import.meta.env.VITE_LARAVEL_API_URL ||
  "https://backend.nordsafe-ehs.com/api";

interface ControlStyle {
  id: number;
  key: string;
  value: string;
  type: string;
  group: string;
  description: string;
}

const StyleSettingsPage = () => {
  const [styles, setStyles] = useState<ControlStyle[]>([]);
  const [originalStyles, setOriginalStyles] = useState<ControlStyle[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadStylesFromLaravel();
  }, []);

  const loadStylesFromLaravel = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${LARAVEL_API_URL}/control-styles`);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();

      if (result.success && result.data) {
        setStyles(result.data);
        setOriginalStyles(result.data); // Store original styles
        setHasChanges(false); // Reset changes flag
      } else {
        toast.error("No styles found");
      }
    } catch (error) {
      console.error("Error loading styles from Laravel:", error);
      toast.error("Failed to load styles from Laravel");
    } finally {
      setLoading(false);
    }
  };

  // here
  const updateStylesInLaravel = async (updatedStyles: ControlStyle[]) => {
    try {
      const updatePromises = updatedStyles.map((style) =>
        fetch(`${LARAVEL_API_URL}/control-styles/${style.id}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            value: style.value,
          }),
        })
      );

      // Wait for all updates to complete
      const responses = await Promise.all(updatePromises);

      // Check if any update failed
      for (const response of responses) {
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
      }

      return await Promise.all(responses.map((r) => r.json()));
    } catch (error) {
      console.error("Error updating styles in Laravel:", error);
      throw error;
    }
  };

  const handleStyleChange = (id: number, newValue: string) => {
    const updatedStyles = styles.map((style) =>
      style.id === id ? { ...style, value: newValue } : style
    );

    setStyles(updatedStyles);

    // Check if there are any changes compared to original styles
    const changesDetected = updatedStyles.some(
      (updatedStyle) =>
        updatedStyle.value !==
        originalStyles.find((original) => original.id === updatedStyle.id)?.value
    );

    setHasChanges(changesDetected);
  };

  const handleSaveAll = async () => {
    setSaving(true);
    try {
      const results = await updateStylesInLaravel(styles);
      
      // Check if any individual update failed
      const failedUpdates = results.filter(result => !result.success);
      if (failedUpdates.length > 0) {
        throw new Error(`${failedUpdates.length} updates failed`);
      }

      // Update original styles to current values
      setOriginalStyles(styles);
      setHasChanges(false);

      toast.success("All styles updated successfully");
    } catch (error) {
      console.error("Error updating styles:", error);
      toast.error("Failed to update some styles");
      // Optionally reload to get current state
      await loadStylesFromLaravel();
    } finally {
      setSaving(false);
    }
  };

  const handleReset = () => {
    setStyles(originalStyles);
    setHasChanges(false);
  };

  const handleResetColorsOnly = () => {
    const resetColors = styles.map(style => 
      style.group.includes('color') 
        ? {...style, value: originalStyles.find(s => s.id === style.id)?.value || style.value}
        : style
    );
    setStyles(resetColors);
  };

  // Group styles by their group
  const groupedStyles = styles.reduce((acc, style) => {
    if (!acc[style.group]) {
      acc[style.group] = [];
    }
    acc[style.group].push(style);
    return acc;
  }, {} as Record<string, ControlStyle[]>);

  // Filter styles based on search
  const filteredGroupedStyles = Object.entries(groupedStyles).reduce((acc, [group, groupStyles]) => {
    const filteredStyles = groupStyles.filter(style => 
      style.key.toLowerCase().includes(searchTerm.toLowerCase()) ||
      style.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      group.toLowerCase().includes(searchTerm.toLowerCase())
    );
    
    if (filteredStyles.length > 0) {
      acc[group] = filteredStyles;
    }
    
    return acc;
  }, {} as Record<string, ControlStyle[]>);

  // Define group order for consistent display
  const groupOrder = [
    'blog_colors',
    'blog_typography', 
    'blog_layout',
    'blog_effects',
    'blog_media',
    'blog_responsive',
    'blog_loading',
    'blog_social',
    'blog_content',
    'animations'
  ];

  const renderInputField = (style: ControlStyle) => {
    switch (style.type) {
      case "color":
        return (
          <div className="flex gap-2">
            <Input
              type="color"
              value={style.value}
              onChange={(e) => handleStyleChange(style.id, e.target.value)}
              className="w-20 h-10"
            />
            <Input
              type="text"
              value={style.value}
              onChange={(e) => handleStyleChange(style.id, e.target.value)}
              placeholder={style.value}
              pattern="^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$|^rgba?\([^)]+\)$"
            />
          </div>
        );
      
      case "boolean":
        return (
          <Select
            value={style.value}
            onValueChange={(value) => handleStyleChange(style.id, value)}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="true">Enabled</SelectItem>
              <SelectItem value="false">Disabled</SelectItem>
            </SelectContent>
          </Select>
        );

      // Add specific handling for measurement units
      default:
        // Check if value contains CSS units (px, rem, em, %, etc.)
        const isMeasurement = /^[\d.-]+(px|rem|em|%|s|ms)$/.test(style.value);
        
        return (
          <div className="flex gap-2">
            <Input
              type={isMeasurement ? "text" : "text"}
              value={style.value}
              onChange={(e) => handleStyleChange(style.id, e.target.value)}
              placeholder={style.description}
              className={isMeasurement ? "text-right" : ""}
            />
            {isMeasurement && (
              <span className="text-sm text-muted-foreground flex items-center w-12">
                {style.value.replace(/[\d.-]/g, '')}
              </span>
            )}
          </div>
        );
    }
  };

  return (
    <SettingsLayout>
      <Card>
        <CardHeader>
          <CardTitle>Style Management</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {loading ? (
            <div className="text-center py-8">Loading style data...</div>
          ) : (
            <>
              {/* Search Input */}
              <div className="mb-6">
                <Input
                  placeholder="Search styles by key, description, or group..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="max-w-md"
                />
              </div>

              {/* Grouped Styles */}
              {groupOrder.map(group => {
                const groupStyles = filteredGroupedStyles[group];
                if (!groupStyles || groupStyles.length === 0) return null;
                
                return (
                  <div key={group} className="space-y-4">
                    <h3 className="text-lg font-semibold capitalize border-b pb-2">
                      {group.replace('blog_', '').replace(/_/g, ' ')}
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {groupStyles.map((style) => (
                        <div key={style.id} className="space-y-2">
                          <Label htmlFor={`style-${style.id}`}>
                            <span className="font-medium">
                              {style.key.replace(/_/g, ' ')}
                            </span>
                            {style.description && (
                              <span className="text-sm text-muted-foreground block font-normal mt-1">
                                {style.description}
                              </span>
                            )}
                          </Label>
                          {renderInputField(style)}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}

              {/* Show message if no results from search */}
              {Object.keys(filteredGroupedStyles).length === 0 && searchTerm && (
                <div className="text-center py-8 text-muted-foreground">
                  No styles found matching "{searchTerm}"
                </div>
              )}

              {/* Action buttons */}
              <div className="flex justify-between items-center pt-6 border-t">
                <div className="space-x-2">
                  <Button
                    variant="outline"
                    onClick={handleResetColorsOnly}
                    disabled={!hasChanges || saving}
                  >
                    Reset Colors Only
                  </Button>
                  <Button
                    variant="outline"
                    onClick={loadStylesFromLaravel}
                  >
                    Reload All
                  </Button>
                </div>
                
                <div className="flex space-x-3">
                  <Button
                    variant="outline"
                    onClick={handleReset}
                    disabled={!hasChanges || saving}
                  >
                    Reset All
                  </Button>
                  <Button
                    onClick={handleSaveAll}
                    disabled={!hasChanges || saving}
                  >
                    {saving ? "Saving..." : "Save All Changes"}
                  </Button>
                </div>
              </div>

              {!hasChanges && !searchTerm && (
                <p className="text-sm text-muted-foreground text-center">
                  No unsaved changes
                </p>
              )}
            </>
          )}
        </CardContent>
      </Card>
    </SettingsLayout>
  );
};

export default StyleSettingsPage;