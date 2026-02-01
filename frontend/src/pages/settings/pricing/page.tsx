"use client";

import { useState, useEffect } from "react";
import { SettingsLayout } from "@/components/settings/SettingsLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
const LARAVEL_API_URL =
  import.meta.env.VITE_LARAVEL_API_URL ||
  "https://backend.nordsafe-ehs.com/api";

const PricingSettingsPage = () => {
  const [basePrices, setBasePrices] = useState({
    nordshield: 0,
    nordguardian: 0,
    nordtitan: 0,
  });
  const [originalPrices, setOriginalPrices] = useState({
    nordshield: 0,
    nordguardian: 0,
    nordtitan: 0,
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);

  useEffect(() => {
    loadPricingFromLaravel();
  }, []);

  const loadPricingFromLaravel = async () => {
    try {
      setLoading(true);
      const response = await fetch(
        `${LARAVEL_API_URL}/pricing-plans/currency/NOK`
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();

      console.log("Loaded pricing data:", result.data); // Debug log

      if (result.data && result.data.length > 0) {
        const newBasePrices = { nordshield: 0, nordguardian: 0, nordtitan: 0 };

        result.data.forEach((plan: any) => {
          const planName = plan.name.toLowerCase();
          const price =
            typeof plan.price === "string"
              ? parseFloat(plan.price)
              : plan.price;

          if (planName.includes("nordshield")) {
            newBasePrices.nordshield = price;
          } else if (planName.includes("nordguardian")) {
            newBasePrices.nordguardian = price;
          } else if (planName.includes("nordtitan")) {
            newBasePrices.nordtitan = price;
          }
        });
        setBasePrices(newBasePrices);
        setOriginalPrices(newBasePrices); // Store original prices
        setHasChanges(false); // Reset changes flag
      } else {
        toast.error("No pricing plans found for NOK currency");
      }
    } catch (error) {
      console.error("Error loading pricing from Laravel:", error);
      toast.error("Failed to load pricing from Laravel");
    } finally {
      setLoading(false);
    }
  };
  const updateAllPricingInLaravel = async (prices: typeof basePrices) => {
    try {
      const response = await fetch(
        `${LARAVEL_API_URL}/pricing-plans/currency/NOK`
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      const updatePromises = [];

      // Find and update each plan
      for (const planType of Object.keys(prices) as Array<
        keyof typeof prices
      >) {
        const plan = result.data.find((p: any) => {
          const planName = p.name.toLowerCase();
          return (
            p.currency_code === "NOK" &&
            ((planType === "nordshield" && planName.includes("nordshield")) ||
              (planType === "nordguardian" &&
                planName.includes("nordguardian")) ||
              (planType === "nordtitan" && planName.includes("nordtitan")))
          );
        });

        if (!plan) {
          throw new Error(`Plan ${planType} in NOK not found`);
        }

        updatePromises.push(
          fetch(`${LARAVEL_API_URL}/pricing-plans/${plan.id}`, {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              price: prices[planType],
            }),
          })
        );
      }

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
      console.error("Error updating pricing in Laravel:", error);
      throw error;
    }
  };

  const handleBasePriceChange = (
    planType: keyof typeof basePrices,
    value: string
  ) => {
    const price = parseFloat(value) || 0;

    const newBasePrices = {
      ...basePrices,
      [planType]: price,
    };

    setBasePrices(newBasePrices);

    // Check if there are any changes compared to original prices
    const changesDetected = Object.keys(newBasePrices).some(
      (key) =>
        newBasePrices[key as keyof typeof newBasePrices] !==
        originalPrices[key as keyof typeof originalPrices]
    );

    setHasChanges(changesDetected);
  };
  const handleSaveAll = async () => {
    setSaving(true);
    try {
      await updateAllPricingInLaravel(basePrices);

      // Update original prices to current values
      setOriginalPrices(basePrices);
      setHasChanges(false);

      toast.success("All plan prices updated successfully");
    } catch (error) {
      console.error("Error updating prices:", error);
      toast.error("Failed to update plan prices");
      // Revert to original prices on error
      setBasePrices(originalPrices);
    } finally {
      setSaving(false);
    }
  };
  const handleReset = () => {
    setBasePrices(originalPrices);
    setHasChanges(false);
  };
  return (
    <SettingsLayout>
      <Card>
        <CardHeader>
          <CardTitle>Pricing Management (Norwegian Krone)</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {loading ? (
            <div className="text-center py-8">Loading pricing data...</div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="nordshield-price">NordShield Plan (kr)</Label>
                  <Input
                    id="nordshield-price"
                    type="number"
                    value={basePrices.nordshield}
                    onChange={(e) =>
                      handleBasePriceChange("nordshield", e.target.value)
                    }
                    min="0"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="nordguardian-price">
                    NordGuardian Plan (kr)
                  </Label>
                  <Input
                    id="nordguardian-price"
                    type="number"
                    value={basePrices.nordguardian}
                    onChange={(e) =>
                      handleBasePriceChange("nordguardian", e.target.value)
                    }
                    min="0"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="nordtitan-price">NordTitan Plan (kr)</Label>
                  <Input
                    id="nordtitan-price"
                    type="number"
                    value={basePrices.nordtitan}
                    onChange={(e) =>
                      handleBasePriceChange("nordtitan", e.target.value)
                    }
                    min="0"
                  />
                </div>
              </div>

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
                  onClick={handleSaveAll}
                  disabled={!hasChanges || saving}
                >
                  {saving ? "Saving..." : "Save All Changes"}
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

export default PricingSettingsPage;
