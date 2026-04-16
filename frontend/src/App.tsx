import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { AuthProvider } from "@/contexts/AuthContext";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Auth from "./pages/Auth";
import BlogsPage from "./components/BlogsPage";
import BlogManagement from "./components/BlogManagement";
import AdvertiseManagement from "./components/AdvertiseManagement";
import SingleBlog from "./components/SingleBlog";
import Documents from "./pages/Documents";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import ProtectedRoute from "./components/ProtectedRoute";
import SiteAudits from "./pages/services/SiteAudits";
import SDSManagement from "./pages/services/SDSManagement";
import RiskAssessment from "./pages/services/RiskAssessment";
import RoleProtectedRoute from "./components/RoleProtectedRoute";

// Import the new settings pages
import SettingsDashboard from "./pages/settings/page";
import OfferSettingsPage from "./pages/settings/offer/page";
import OfferTextSettingsPage from "./pages/settings/offer_text/page";

import PricingSettingsPage from "./pages/settings/pricing/page";

import StyleSettingsPage from "./pages/settings/styling/page";


import ExchangeRatesSettingsPage from "./pages/settings/exchange-rates/page";
import ResourcesSettingsPage from "./pages/settings/resources/page";

import TicketsPage from "./pages/settings/tickets/page";


import AnalyticsSettingsPage from "./pages/settings/analytics/page";
import BlogStatisticsPage from "./pages/settings/blogStatistics/page";
import ContactForms from "./pages/settings/contact-forms/page";
import CookieConsent from "./components/CookieConsent";


const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <LanguageProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <CookieConsent />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/auth" element={<Auth />} />

          {/* Settings Routes */}
          <Route path="/settings" element={<RoleProtectedRoute requiredRole="admin"><SettingsDashboard /></RoleProtectedRoute>} />
              <Route path="/settings/offer" element={<RoleProtectedRoute requiredRole="admin"><OfferSettingsPage /></RoleProtectedRoute>} />
              <Route path="/settings/offer_text" element={<RoleProtectedRoute requiredRole="admin"><OfferTextSettingsPage /></RoleProtectedRoute>} />

              <Route path="/settings/pricing" element={<RoleProtectedRoute requiredRole="admin"><PricingSettingsPage /></RoleProtectedRoute>} />

              <Route path="/settings/styling" element={<RoleProtectedRoute requiredRole="admin"><StyleSettingsPage /></RoleProtectedRoute>} />


              <Route path="/settings/exchange-rates" element={<RoleProtectedRoute requiredRole="admin"><ExchangeRatesSettingsPage /></RoleProtectedRoute>} />
              <Route path="/settings/resources" element={<RoleProtectedRoute requiredRole="admin"><ResourcesSettingsPage /></RoleProtectedRoute>} />
              <Route path="/settings/analytics" element={<RoleProtectedRoute requiredRole="admin"><AnalyticsSettingsPage /></RoleProtectedRoute>} />
              <Route path="/settings/blog-statistics" element={<RoleProtectedRoute requiredRole="admin"><BlogStatisticsPage /></RoleProtectedRoute>} />
              <Route path="/settings/contact-forms" element={<RoleProtectedRoute requiredRole="admin"><ContactForms /></RoleProtectedRoute>} />
              <Route path="/settings/tickets" element={<RoleProtectedRoute ><TicketsPage /></RoleProtectedRoute>} />


              
              <Route path="/blogs" element={<BlogsPage />} />
              <Route path="/blog/:id" element={<SingleBlog />} />
              <Route path="/documents" element={<Documents />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/blog-management" element={<RoleProtectedRoute requiredRole="admin"><BlogManagement /></RoleProtectedRoute>} />
              <Route path="/advertise-management" element={<RoleProtectedRoute requiredRole="admin"><AdvertiseManagement /></RoleProtectedRoute>} />
               
              <Route path="/services/site-audits" element={<SiteAudits />} />
              <Route path="/services/sds-management" element={<SDSManagement />} />
              <Route path="/services/risk-assessment" element={<RiskAssessment />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </LanguageProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
