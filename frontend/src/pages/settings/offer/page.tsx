"use client";

import { useState, useEffect } from 'react';
import { SettingsLayout } from '@/components/settings/SettingsLayout';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

const LARAVEL_API_URL = import.meta.env.VITE_LARAVEL_API_URL || 'https://backend.nordsafe-ehs.com/api';

const OfferSettingsPage = () => {
  const [isOfferActive, setIsOfferActive] = useState(false);
  const [offerPercentage, setOfferPercentage] = useState(20);
  const [offerDuration, setOfferDuration] = useState(7);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadOfferSettings();
  }, []);

  const loadOfferSettings = async () => {
    try {
      const response = await fetch(`${LARAVEL_API_URL}/settings/offer`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const result = await response.json();
      
      if (result.data) {
        result.data.forEach((setting: any) => {
          switch (setting.key) {
            case 'offer_active':
              setIsOfferActive(setting.value === 'true' || setting.value === '1');
              break;
            case 'offer_percentage':
              setOfferPercentage(parseInt(setting.value.toString()));
              break;
            case 'offer_duration':
              setOfferDuration(parseInt(setting.value.toString()));
              break;
          }
        });
      }
    } catch (error) {
      console.error('Error loading offer settings from Laravel:', error);
      toast.error('Failed to load offer settings from Laravel');
    }
  };

  const updateOfferSettingInLaravel = async (key: string, value: any) => {
    try {
      const response = await fetch(`${LARAVEL_API_URL}/settings/upsert`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          key,
          value: value.toString(),
          description: getOfferSettingDescription(key)
        })
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error updating offer setting in Laravel:', error);
      throw error;
    }
  };

  const getOfferSettingDescription = (key: string) => {
    switch (key) {
      case 'offer_active': return 'Whether the limited time offer is active';
      case 'offer_percentage': return 'Discount percentage for the offer';
      case 'offer_duration': return 'Duration of the offer in days';
      default: return '';
    }
  };

  const handleOfferActiveChange = async (checked: boolean) => {
    setIsOfferActive(checked);
    setLoading(true);
    try {
      await updateOfferSettingInLaravel('offer_active', checked);
      toast.success('Offer status updated successfully');
    } catch (error) {
      console.error('Error updating offer status:', error);
      toast.error('Failed to update offer status');
      setIsOfferActive(!checked);
    } finally {
      setLoading(false);
    }
  };

  const handleOfferPercentageChange = async (value: string) => {
    const percentage = parseInt(value) || 0;
    setOfferPercentage(percentage);
    setLoading(true);
    try {
      await updateOfferSettingInLaravel('offer_percentage', percentage);
      toast.success('Offer percentage updated successfully');
    } catch (error) {
      console.error('Error updating offer percentage:', error);
      toast.error('Failed to update offer percentage');
      setOfferPercentage(offerPercentage);
    } finally {
      setLoading(false);
    }
  };

  const handleOfferDurationChange = async (value: string) => {
    const duration = parseInt(value) || 0;
    setOfferDuration(duration);
    setLoading(true);
    try {
      await updateOfferSettingInLaravel('offer_duration', duration);
      toast.success('Offer duration updated successfully');
    } catch (error) {
      console.error('Error updating offer duration:', error);
      toast.error('Failed to update offer duration');
      setOfferDuration(offerDuration);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SettingsLayout>
      <Card>
        <CardHeader>
          <CardTitle>Offer Settings</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center space-x-2">
            <Switch
              id="offer-mode"
              checked={isOfferActive}
              onCheckedChange={handleOfferActiveChange}
              disabled={loading}
            />
            <Label htmlFor="offer-mode">Activate Limited Time Offer</Label>
          </div>
          <div className="space-y-2">
            <Label htmlFor="offer-percentage">Offer Percentage (%)</Label>
            <Input
              id="offer-percentage"
              type="number"
              value={offerPercentage}
              onChange={(e) => handleOfferPercentageChange(e.target.value)}
              min="0"
              max="100"
              disabled={loading}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="offer-duration">Offer Duration (days)</Label>
            <Input
              id="offer-duration"
              type="number"
              value={offerDuration}
              onChange={(e) => handleOfferDurationChange(e.target.value)}
              min="1"
              disabled={loading}
            />
          </div>
        </CardContent>
      </Card>
    </SettingsLayout>
  );
};

export default OfferSettingsPage;