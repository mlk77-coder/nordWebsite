"use client";

import { useState, useEffect } from "react";
import { SettingsLayout } from "@/components/settings/SettingsLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  BarChart3,
  Users,
  MousePointer,
  Globe,
  Calendar,
  X,
  ExternalLink,
} from "lucide-react";
import { toast } from "sonner";
const LARAVEL_API_URL =
  import.meta.env.VITE_LARAVEL_API_URL ||
  "https://backend.nordsafe-ehs.com/api";

interface AnalyticsData {
  total_visits: number;
  total_get_started_clicks: number;
  conversion_rate: number;
  top_countries: Array<{
    country_code: string;
    country_name: string;
    visits: number;
    clicks: number;
  }>;
}

interface CountryDetail {
  id: number;
  country_code: string;
  country_name: string;
  visit_time: string;
  page_visited: string;
  user_agent?: string;
  ip_address?: string;
  click_time?: string;
  action_type: "visit" | "click";
}

const AnalyticsSettingsPage = () => {
  const [analyticsData, setAnalyticsData] = useState<AnalyticsData>({
    total_visits: 0,
    total_get_started_clicks: 0,
    conversion_rate: 0,
    top_countries: [],
  });

  const [isClearDialogOpen, setIsClearDialogOpen] = useState(false);
  const [clearStartDate, setClearStartDate] = useState("");
  const [clearEndDate, setClearEndDate] = useState("");
  const [isClearing, setIsClearing] = useState(false);

  const [analyticsLoading, setAnalyticsLoading] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState("all");
  const [startDate, setStartDate] = useState<string>(() => {
    const date = new Date();
    date.setDate(date.getDate() - 30);
    return date.toISOString().split("T")[0];
  });
  const [endDate, setEndDate] = useState<string>(() => {
    return new Date().toISOString().split("T")[0];
  });
  const [selectedCountryDetails, setSelectedCountryDetails] = useState<
    CountryDetail[]
  >([]);
  const [isDetailsDialogOpen, setIsDetailsDialogOpen] = useState(false);
  const [selectedCountryName, setSelectedCountryName] = useState("");
  const [detailsLoading, setDetailsLoading] = useState(false);

  useEffect(() => {
    loadAnalytics();
  }, [startDate, endDate, selectedCountry]);

  const loadAnalytics = async () => {
    setAnalyticsLoading(true);
    try {
      const summaryParams = new URLSearchParams({
        start_date: startDate,
        end_date: endDate,
        ...(selectedCountry !== "all" && { country_code: selectedCountry }),
      });

      const summaryResponse = await fetch(
        `${LARAVEL_API_URL}/analytics/summary?${summaryParams}`
      );

      if (!summaryResponse.ok) {
        throw new Error(`HTTP error! status: ${summaryResponse.status}`);
      }

      const summaryResult = await summaryResponse.json();

      const countriesParams = new URLSearchParams({
        start_date: startDate,
        end_date: endDate,
      });

      const countriesResponse = await fetch(
        `${LARAVEL_API_URL}/analytics/top-countries?${countriesParams}`
      );

      if (!countriesResponse.ok) {
        throw new Error(`HTTP error! status: ${countriesResponse.status}`);
      }

      const countriesResult = await countriesResponse.json();

      let summaryData, countriesData;

      if (summaryResult.success !== undefined) {
        summaryData = summaryResult.data;
      } else {
        summaryData = summaryResult.data || summaryResult;
      }

      if (countriesResult.success !== undefined) {
        countriesData = countriesResult.data;
      } else {
        countriesData = countriesResult.data || countriesResult;
      }

      setAnalyticsData({
        total_visits: summaryData.total_visits || 0,
        total_get_started_clicks: summaryData.total_get_started_clicks || 0,
        conversion_rate: summaryData.conversion_rate || 0,
        top_countries: Array.isArray(countriesData) ? countriesData : [],
      });
    } catch (error) {
      console.error("Error loading analytics from Laravel:", error);
      toast.error("Failed to load analytics data from Laravel");
      setAnalyticsData({
        total_visits: 0,
        total_get_started_clicks: 0,
        conversion_rate: 0,
        top_countries: [],
      });
    } finally {
      setAnalyticsLoading(false);
    }
  };

  const loadCountryDetails = async (
    countryCode: string,
    countryName: string
  ) => {
    setDetailsLoading(true);
    try {
      const params = new URLSearchParams({
        start_date: startDate,
        end_date: endDate,
        country_code: countryCode,
      });

      const response = await fetch(
        `${LARAVEL_API_URL}/analytics/country-details?${params}`
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();

      // Handle both response formats
      let details;
      if (result.success !== undefined) {
        details = result.data;
      } else {
        details = result.data || result;
      }

      setSelectedCountryDetails(Array.isArray(details) ? details : []);
      setSelectedCountryName(countryName);
      setIsDetailsDialogOpen(true);
    } catch (error) {
      console.error("Error loading country details:", error);
      toast.error("Failed to load country details");
      setSelectedCountryDetails([]);
    } finally {
      setDetailsLoading(false);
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

  const formatActionType = (actionType: string) => {
    return actionType === "click" ? "Get Started Click" : "Page Visit";
  };

  const handleClearData = async () => {
    setIsClearing(true);
    try {
      const response = await fetch(`${LARAVEL_API_URL}/analytics/clear-data`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          start_date: clearStartDate,
          end_date: clearEndDate,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();

      if (result.success) {
        toast.success("Analytics data cleared successfully");
        setIsClearDialogOpen(false);
        loadAnalytics(); // Refresh the data
      } else {
        throw new Error(result.message || "Failed to clear data");
      }
    } catch (error) {
      console.error("Error clearing analytics data:", error);
      toast.error("Failed to clear analytics data");
    } finally {
      setIsClearing(false);
    }
  };

  return (
    <SettingsLayout>
      <Card>
        <CardHeader>
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              Visitor Analytics Reports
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

              {/* clear records */}
              <div className="flex flex-col space-y-2">
                <Label htmlFor="clear-button" className="text-sm font-medium">
                  Clear Data
                </Label>
                <Button
                  variant="outline"
                  onClick={() => {
                    setClearStartDate(startDate);
                    setClearEndDate(endDate);
                    setIsClearDialogOpen(true);
                  }}
                  className="h-10"
                  id="clear-button"
                >
                  Clear Data
                </Button>
              </div>
              {/* clear records end */}

              {/* Clear Data Dialog */}
              <Dialog
                open={isClearDialogOpen}
                onOpenChange={setIsClearDialogOpen}
              >
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Clear Analytics Data</DialogTitle>
                    <DialogDescription>
                      This will permanently delete all analytics records between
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

                  <DialogFooter>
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
                  </DialogFooter>
                </DialogContent>
              </Dialog>

              {/* Country Filter */}
              <div className="space-y-2 w-full sm:w-auto">
                <Label htmlFor="country-filter" className="text-sm font-medium">
                  Filter by Country
                </Label>
                <Select
                  value={selectedCountry}
                  onValueChange={setSelectedCountry}
                >
                  <SelectTrigger className="w-full sm:w-48" id="country-filter">
                    <SelectValue placeholder="All countries" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All countries</SelectItem>
                    {analyticsData.top_countries.map((country: any, index) => (
                      <SelectItem key={index} value={country.country_code}>
                        {country.country_name} ({country.country_code})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {analyticsLoading ? (
            <div className="flex items-center justify-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-muted/50 p-4 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Users className="h-4 w-4 text-blue-600" />
                    <span className="text-sm font-medium">Total Visits</span>
                  </div>
                  <p className="text-2xl font-bold text-primary">
                    {analyticsData.total_visits.toLocaleString()}
                  </p>
                </div>
                <div className="bg-muted/50 p-4 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <MousePointer className="h-4 w-4 text-green-600" />
                    <span className="text-sm font-medium">
                      Get Started Clicks
                    </span>
                  </div>
                  <p className="text-2xl font-bold text-primary">
                    {analyticsData.total_get_started_clicks.toLocaleString()}
                  </p>
                </div>
                <div className="bg-muted/50 p-4 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <BarChart3 className="h-4 w-4 text-orange-600" />
                    <span className="text-sm font-medium">Conversion Rate</span>
                  </div>
                  <p className="text-2xl font-bold text-primary">
                    {analyticsData.conversion_rate}%
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <Globe className="h-4 w-4" />
                  Top Countries
                </h3>
                {analyticsData.top_countries.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <p>No analytics data available yet.</p>
                    <p className="text-sm mt-2">
                      Visit your website to start collecting data!
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {analyticsData.top_countries
                      .slice(0, 10)
                      .map((country: any, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between p-3 bg-muted/30 rounded-lg hover:bg-muted/50 cursor-pointer transition-colors group"
                          onClick={() =>
                            loadCountryDetails(
                              country.country_code,
                              country.country_name
                            )
                          }
                        >
                          <div className="flex items-center gap-3">
                            <span className="text-sm font-medium">
                              {index + 1}.
                            </span>
                            <div>
                              <p className="font-medium group-hover:text-primary transition-colors">
                                {country.country_name}
                                <ExternalLink className="h-3 w-3 ml-1 inline opacity-0 group-hover:opacity-100 transition-opacity" />
                              </p>
                              <p className="text-sm text-muted-foreground">
                                {country.country_code}
                              </p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold">
                              {country.visits} visits
                            </p>
                            <p className="text-sm text-muted-foreground">
                              {country.clicks} clicks
                              {country.visits > 0 && (
                                <span className="ml-1">
                                  (
                                  {(
                                    (country.clicks / country.visits) *
                                    100
                                  ).toFixed(1)}
                                  %)
                                </span>
                              )}
                            </p>
                          </div>
                        </div>
                      ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Country Details Dialog */}
      <Dialog open={isDetailsDialogOpen} onOpenChange={setIsDetailsDialogOpen}>
        <DialogContent className="max-w-6xl max-h-[90vh] overflow-hidden flex flex-col">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Globe className="h-5 w-5" />
              Analytics Details for {selectedCountryName}
            </DialogTitle>
            <DialogDescription>
              Detailed view of all visits and clicks from {selectedCountryName}{" "}
              between {startDate} and {endDate}
            </DialogDescription>
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-4 top-4"
              onClick={() => setIsDetailsDialogOpen(false)}
            >
              <X className="h-4 w-4" />
            </Button>
          </DialogHeader>

          <div className="flex-1 overflow-auto">
            {detailsLoading ? (
              <div className="flex items-center justify-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
              </div>
            ) : selectedCountryDetails.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <p>No detailed data available for {selectedCountryName}.</p>
                <p className="text-sm mt-2">
                  Try selecting a different date range.
                </p>
              </div>
            ) : (
              <div className="border rounded-lg">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Time</TableHead>
                      <TableHead>Action Type</TableHead>
                      <TableHead>Page Visited</TableHead>
                      <TableHead>User Agent</TableHead>
                      <TableHead>IP Address</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {selectedCountryDetails.map((detail) => (
                      <TableRow key={detail.id}>
                        <TableCell className="whitespace-nowrap">
                          {formatDateTime(detail.visit_time)}
                        </TableCell>
                        <TableCell>
                          <span
                            className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                              detail.action_type === "click"
                                ? "bg-green-100 text-green-800"
                                : "bg-blue-100 text-blue-800"
                            }`}
                          >
                            {formatActionType(detail.action_type)}
                          </span>
                        </TableCell>
                        <TableCell className="max-w-xs truncate">
                          {detail.page_visited}
                        </TableCell>
                        <TableCell className="max-w-xs truncate">
                          {detail.user_agent || "N/A"}
                        </TableCell>
                        <TableCell className="whitespace-nowrap">
                          {detail.ip_address || "N/A"}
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
              Showing {selectedCountryDetails.length} records
            </p>
            <Button
              variant="outline"
              onClick={() => setIsDetailsDialogOpen(false)}
            >
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </SettingsLayout>
  );
};

export default AnalyticsSettingsPage;
