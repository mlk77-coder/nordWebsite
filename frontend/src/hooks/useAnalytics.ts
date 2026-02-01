import { useEffect } from "react";

interface AnalyticsData {
  event_type: "page_visit" | "get_started_click";
  page_path?: string;
  country_code?: string;
  country_name?: string;
}

// Add your Laravel API base URL
const LARAVEL_API_URL =
  import.meta.env.VITE_LARAVEL_API_URL ||
  "https://backend.nordsafe-ehs.com/api";

// Function to get user's country from IP (using a free API)
const getCountryInfo = async (): Promise<{
  country_code: string;
  country_name: string;
  ip_address: string;
} | null> => {
  try {
    const response = await fetch("https://ipapi.co/json/");
    if (response.ok) {
      const data = await response.json();
      return {
        country_code: data.country_code || "Unknown",
        country_name: data.country_name || "Unknown",
        ip_address: data.ip || "Unknown",
      };
    }
  } catch (error) {
    console.error("Error getting country info:", error);
  }
  return null;
};

// Generate session ID based on user agent and timestamp
const getSessionId = (): string => {
  const sessionKey = "analytics_session_id";
  let sessionId = sessionStorage.getItem(sessionKey);

  if (!sessionId) {
    sessionId = `${Date.now()}-${Math.random().toString(36).substring(2)}`;
    sessionStorage.setItem(sessionKey, sessionId);
  }

  return sessionId;
};
// Function to send analytics to Laravel backend - BLOG page visits
const sendToLaravelBlogVisit = async (analyticsData: any) => {
  try {
    console.log("Sending blog analytics data:", analyticsData);

    const response = await fetch(
      `${LARAVEL_API_URL}/analytics/trackBlogVisit`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(analyticsData),
      }
    );

    console.log("Blog visit response status:", response.status);

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Server response error for blog visit:", errorText);
      throw new Error(
        `HTTP error! status: ${response.status}, response: ${errorText}`
      );
    }

    const result = await response.json();
    console.log("Blog visit tracked successfully:", result);
    return result;
  } catch (error) {
    console.error("Error sending blog analytics to Laravel:", error);
    throw error;
  }
};
// Function to send analytics to Laravel backend
const sendToLaravelPageVisit = async (analyticsData: any) => {
  try {
    console.log("Sending analytics data:", analyticsData);

    const response = await fetch(`${LARAVEL_API_URL}/analytics/track`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(analyticsData),
    });

    console.log("Response status:", response.status);

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Server response error:", errorText);
      throw new Error(
        `HTTP error! status: ${response.status}, response: ${errorText}`
      );
    }

    const result = await response.json();
    console.log("Analytics tracked successfully:", result);
    return result;
  } catch (error) {
    console.error("Error sending analytics to Laravel:", error);
    throw error;
  }
};

// Check if page path is a blog page
const isBlogPage = (pagePath: string): boolean => {
  return pagePath.startsWith("/blog/") && pagePath.length > "/blog/".length;
};
export const trackEvent = async (
  eventType: "page_visit" | "get_started_click",
  pagePath: string = "/"
) => {
  try {
    const countryInfo = await getCountryInfo();
    const sessionId = getSessionId();

    const analyticsData = {
      event_type: eventType,
      page_path: pagePath,
      user_agent: navigator.userAgent,
      referrer: document.referrer || null,
      session_id: sessionId,
      country_code: countryInfo?.country_code || null,
      country_name: countryInfo?.country_name || null,
      ip_address: countryInfo?.ip_address || null, // Now this will have the IP
      created_at: new Date().toISOString(),
    };

    // Determine which endpoint to use based on page path
    if (isBlogPage(pagePath)) {
      // Send to blog-specific endpoint
      await sendToLaravelBlogVisit(analyticsData);
    } else {
      // Send to regular endpoint
      await sendToLaravelPageVisit(analyticsData);
    }
  } catch (error) {
    console.error("Error in trackEvent:", error);
    // Optional: Fallback to Supabase if Laravel fails
    // await fallbackToSupabase(analyticsData);
  }
};

// Optional: Fallback function to Supabase (keep as backup)
const fallbackToSupabase = async (analyticsData: any) => {
  try {
    const { supabase } = await import("@/integrations/supabase/client");
    const { error } = await supabase
      .from("visitor_analytics")
      .insert([analyticsData]);

    if (error) {
      console.error("Error tracking analytics in Supabase fallback:", error);
    }
  } catch (supabaseError) {
    console.error("Supabase fallback also failed:", supabaseError);
  }
};

export const usePageVisitTracking = (pagePath: string = "/") => {
  useEffect(() => {
    // Track page visit with a small delay to ensure the page is loaded
    const timer = setTimeout(() => {
      trackEvent("page_visit", pagePath);
    }, 1000);

    return () => clearTimeout(timer);
  }, [pagePath]);
};

export const useAnalytics = () => {
  return {
    trackEvent,
    trackPageVisit: (pagePath: string = "/") =>
      trackEvent("page_visit", pagePath),
    trackGetStartedClick: () =>
      trackEvent("get_started_click", window.location.pathname),
  };
};
