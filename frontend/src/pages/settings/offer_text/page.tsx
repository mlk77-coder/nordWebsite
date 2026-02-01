"use client";

import { useState, useEffect } from "react";
import { SettingsLayout } from "@/components/settings/SettingsLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

const LARAVEL_API_URL =
  import.meta.env.VITE_LARAVEL_API_URL ||
  "https://backend.nordsafe-ehs.com/api";

interface OfferTexts {
  limited_time: string;
  off: string;
  miss: string;
}

const OfferTextSettingsPage = () => {
  const [offerTexts, setOfferTexts] = useState<OfferTexts>({
    limited_time: '',
    off: '',
    miss: '',
  });
  const [originalTexts, setOriginalTexts] = useState<OfferTexts>({
    limited_time: '',
    off: '',
    miss: '',
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);

  useEffect(() => {
    loadOfferTexts();
  }, []);

  const loadOfferTexts = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${LARAVEL_API_URL}/offers/texts`);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();

      console.log("Loaded offer texts:", result); // Debug log

      // Handle different response structures
      let texts: OfferTexts;
      if (result.data) {
        // Structure: { data: { limited_time: "...", off: "...", miss: "..." } }
        texts = result.data;
      } else if (result.limitedTime || result.limited_time) {
        // Structure: { limitedTime: "...", off: "...", miss: "..." } or { limited_time: "...", off: "...", miss: "..." }
        texts = {
          limited_time: result.limitedTime || result.limited_time || '',
          off: result.off || '',
          miss: result.miss || '',
        };
      } else {
        throw new Error("Unexpected response structure");
      }

      setOfferTexts(texts);
      setOriginalTexts(texts);
      setHasChanges(false);
    } catch (error) {
      console.error("Error loading offer texts:", error);
      toast.error("Failed to load offer texts");
    } finally {
      setLoading(false);
    }
  };

  const updateOfferTexts = async (texts: OfferTexts) => {
    try {
      const response = await fetch(`${LARAVEL_API_URL}/offers/update`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          limited_time: texts.limited_time,
          off: texts.off,
          miss: texts.miss,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error("Error updating offer texts:", error);
      throw error;
    }
  };

  const handleTextChange = (
    field: keyof OfferTexts,
    value: string
  ) => {
    const newTexts = {
      ...offerTexts,
      [field]: value,
    };

    setOfferTexts(newTexts);

    // Check if there are any changes compared to original texts
    const changesDetected = Object.keys(newTexts).some(
      (key) =>
        newTexts[key as keyof OfferTexts] !==
        originalTexts[key as keyof OfferTexts]
    );

    setHasChanges(changesDetected);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await updateOfferTexts(offerTexts);

      // Update original texts to current values
      setOriginalTexts(offerTexts);
      setHasChanges(false);

      toast.success("Offer texts updated successfully");
    } catch (error) {
      console.error("Error updating offer texts:", error);
      toast.error("Failed to update offer texts");
      // Revert to original texts on error
      setOfferTexts(originalTexts);
    } finally {
      setSaving(false);
    }
  };

  const handleReset = () => {
    setOfferTexts(originalTexts);
    setHasChanges(false);
  };

  return (
    <SettingsLayout>
      <Card>
        <CardHeader>
          <CardTitle>Offer Text Management</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {loading ? (
            <div className="text-center py-8">Loading offer texts...</div>
          ) : (
            <>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="limited-time">Limited Time Text</Label>
                  <Textarea
                    id="limited-time"
                    value={offerTexts.limited_time}
                    onChange={(e) =>
                      handleTextChange("limited_time", e.target.value)
                    }
                    placeholder="e.g., Limited Time Offer! Get a whopping"
                    rows={2}
                  />
                  <p className="text-sm text-muted-foreground">
                    Text that appears before the percentage
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="off-text">Off Text</Label>
                  <Textarea
                    id="off-text"
                    value={offerTexts.off}
                    onChange={(e) =>
                      handleTextChange("off", e.target.value)
                    }
                    placeholder="e.g., % off for the next"
                    rows={2}
                  />
                  <p className="text-sm text-muted-foreground">
                    Text that appears after the percentage
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="miss-text">Miss Text</Label>
                  <Textarea
                    id="miss-text"
                    value={offerTexts.miss}
                    onChange={(e) =>
                      handleTextChange("miss", e.target.value)
                    }
                    placeholder="e.g., days! Don't miss out!"
                    rows={2}
                  />
                  <p className="text-sm text-muted-foreground">
                    Text that appears after the duration
                  </p>
                </div>
              </div>

              {/* Preview Section */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">Preview</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="p-4 bg-muted rounded-lg">
                    <p className="text-sm">
                      {offerTexts.limited_time} <strong>50%</strong> {offerTexts.off} <strong>7</strong> {offerTexts.miss}
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Action buttons */}
              <div className="flex justify-end space-x-3 pt-4 border-t">
                <Button
                  variant="outline"
                  onClick={handleReset}
                  disabled={!hasChanges || saving}
                >
                  Reset
                </Button>
                <Button
                  onClick={handleSave}
                  disabled={!hasChanges || saving}
                >
                  {saving ? "Saving..." : "Save Changes"}
                </Button>
              </div>

              {!hasChanges && (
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

export default OfferTextSettingsPage;