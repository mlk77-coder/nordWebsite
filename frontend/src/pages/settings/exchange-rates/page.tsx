"use client";

import { useState, useEffect } from "react";
import { SettingsLayout } from "@/components/settings/SettingsLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { RefreshCw } from "lucide-react";
import { toast } from "sonner";

const LARAVEL_API_URL =
  import.meta.env.VITE_LARAVEL_API_URL ||
  "https://backend.nordsafe-ehs.com/api";

const ExchangeRatesSettingsPage = () => {
  const [exchangeRates, setExchangeRates] = useState({
    usd: 0.092,
    eur: 0.084,
    aed: 0.337,
    sek: 0.98,
    dkk: 0.63,
  });

  const [originalRates, setOriginalRates] = useState({
    usd: 0.092,
    eur: 0.084,
    aed: 0.337,
    sek: 0.98,
    dkk: 0.63,
  });
  const [hasChanges, setHasChanges] = useState(false);
  const [saving, setSaving] = useState(false);

  const [loading, setLoading] = useState(false);
  const [exchangeRatesUpdating, setExchangeRatesUpdating] = useState(false);

  useEffect(() => {
    loadExchangeRates();
  }, []);

  const loadExchangeRates = async () => {
    try {
      const response = await fetch(
        `${LARAVEL_API_URL}/settings/exchange-rates`
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();

      if (result.data) {
        const newExchangeRates = { ...exchangeRates };

        result.data.forEach((setting: any) => {
          const currency = setting.key.replace("exchange_rate_nok_", "");
          if (currency in newExchangeRates) {
            newExchangeRates[currency as keyof typeof newExchangeRates] =
              parseFloat(setting.value.toString());
          }
        });

        setExchangeRates(newExchangeRates);
        setOriginalRates(newExchangeRates);
        setHasChanges(false);
      }
    } catch (error) {
      console.error("Error loading exchange rates from Laravel:", error);
      toast.error("Failed to load exchange rates from Laravel");
    }
  };

  const updateExchangeRateInLaravel = async (
    currency: string,
    rate: number
  ) => {
    try {
      const response = await fetch(`${LARAVEL_API_URL}/settings/upsert`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          key: `exchange_rate_nok_${currency}`,
          value: rate,
          description: `Exchange rate from NOK to ${currency.toUpperCase()}`,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error("Error updating exchange rate in Laravel:", error);
      throw error;
    }
  };

  const handleExchangeRateChange = (
    currency: keyof typeof exchangeRates,
    value: string
  ) => {
    const rate = parseFloat(value) || 0;
    const newRates = { ...exchangeRates, [currency]: rate };

    setExchangeRates(newRates);

    // Check for changes
    const changesDetected = Object.keys(newRates).some(
      (key) =>
        newRates[key as keyof typeof newRates] !==
        originalRates[key as keyof typeof originalRates]
    );
    setHasChanges(changesDetected);
  };
  const updateExchangeRates = async () => {
    setExchangeRatesUpdating(true);
    try {
      toast.info("Updating exchange rates from external API...");

      const response = await fetch(
        "https://api.frankfurter.app/latest?from=NOK"
      );

      if (!response.ok) {
        throw new Error("Failed to fetch latest exchange rates");
      }

      const data = await response.json();
      console.log("Latest exchange rates:", data);

      const updates = [];

      if (data.rates.USD) {
        updates.push(updateExchangeRateInLaravel("usd", data.rates.USD));
      }
      if (data.rates.EUR) {
        updates.push(updateExchangeRateInLaravel("eur", data.rates.EUR));
      }
      if (data.rates.AED) {
        updates.push(updateExchangeRateInLaravel("aed", data.rates.AED));
      }
      if (data.rates.SEK) {
        updates.push(updateExchangeRateInLaravel("sek", data.rates.SEK));
      }
      if (data.rates.DKK) {
        updates.push(updateExchangeRateInLaravel("dkk", data.rates.DKK));
      }

      await Promise.all(updates);
      await loadExchangeRates();

      toast.success("Exchange rates updated successfully from external API");
    } catch (error) {
      console.error("Error updating exchange rates:", error);

      toast.info("Using fallback rates update");

      try {
        const fallbackUpdates = [
          updateExchangeRateInLaravel("usd", 0.1002),
          updateExchangeRateInLaravel("eur", 0.0856),
          updateExchangeRateInLaravel("aed", 0.3678),
          updateExchangeRateInLaravel("sek", 0.9434),
          updateExchangeRateInLaravel("dkk", 0.6391),
        ];

        await Promise.all(fallbackUpdates);
        await loadExchangeRates();
        toast.success("Exchange rates updated with fallback values");
      } catch (fallbackError) {
        console.error("Fallback update failed:", fallbackError);
        toast.error("Failed to update exchange rates");
      }
    } finally {
      setExchangeRatesUpdating(false);
    }
  };
  const handleReset = () => {
    setExchangeRates(originalRates);
    setHasChanges(false);
  };

  const handleSaveAll = async () => {
    setSaving(true);
    try {
      const updatePromises = Object.entries(exchangeRates).map(
        ([currency, rate]) => updateExchangeRateInLaravel(currency, rate)
      );

      await Promise.all(updatePromises);
      setOriginalRates(exchangeRates);
      setHasChanges(false);
      toast.success("All exchange rates updated successfully");
    } catch (error) {
      console.error("Error updating exchange rates:", error);
      toast.error("Failed to update exchange rates");
      setExchangeRates(originalRates);
    } finally {
      setSaving(false);
    }
  };
  return (
    <SettingsLayout>
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Exchange Rates (NOK to other currencies)</CardTitle>
            <Button
              onClick={updateExchangeRates}
              disabled={
                exchangeRatesUpdating || loading || saving || hasChanges
              }
              variant="outline"
              size="sm"
            >
              <RefreshCw
                className={`h-4 w-4 mr-2 ${
                  exchangeRatesUpdating ? "animate-spin" : ""
                }`}
              />
              {exchangeRatesUpdating ? "Updating..." : "Update Rates"}
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="rate-usd">NOK to USD</Label>
              <Input
                id="rate-usd"
                type="number"
                step="0.001"
                value={exchangeRates.usd}
                onChange={(e) =>
                  handleExchangeRateChange("usd", e.target.value)
                }
                min="0"
                disabled={loading}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="rate-eur">NOK to EUR</Label>
              <Input
                id="rate-eur"
                type="number"
                step="0.001"
                value={exchangeRates.eur}
                onChange={(e) =>
                  handleExchangeRateChange("eur", e.target.value)
                }
                min="0"
                disabled={loading}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="rate-aed">NOK to AED</Label>
              <Input
                id="rate-aed"
                type="number"
                step="0.001"
                value={exchangeRates.aed}
                onChange={(e) =>
                  handleExchangeRateChange("aed", e.target.value)
                }
                min="0"
                disabled={loading}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="rate-sek">NOK to SEK</Label>
              <Input
                id="rate-sek"
                type="number"
                step="0.001"
                value={exchangeRates.sek}
                onChange={(e) =>
                  handleExchangeRateChange("sek", e.target.value)
                }
                min="0"
                disabled={loading}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="rate-dkk">NOK to DKK</Label>
              <Input
                id="rate-dkk"
                type="number"
                step="0.001"
                value={exchangeRates.dkk}
                onChange={(e) =>
                  handleExchangeRateChange("dkk", e.target.value)
                }
                min="0"
                disabled={loading}
              />
            </div>
          </div>

          {/*  */}
          {/* Action buttons */}
          <div className="flex justify-end space-x-3 pt-4 border-t">
            <Button
              variant="outline"
              onClick={handleReset}
              disabled={!hasChanges || saving || exchangeRatesUpdating}
            >
              Reset
            </Button>
            <Button
              onClick={handleSaveAll}
              disabled={!hasChanges || saving || exchangeRatesUpdating}
            >
              {saving ? "Saving..." : "Save All Changes"}
            </Button>
          </div>

          {!hasChanges && (
            <p className="text-sm text-muted-foreground text-center">
              No unsaved changes
            </p>
          )}
        </CardContent>
      </Card>
    </SettingsLayout>
  );
};

export default ExchangeRatesSettingsPage;
