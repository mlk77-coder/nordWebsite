"use client";

import { SettingsLayout } from '@/components/settings/SettingsLayout';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Tag, 
  DollarSign, 
  RefreshCw, 
  FileText, 
  BarChart3,
  ArrowRight,
  MessageSquare,
  Eye,
  Palette,
  Ticket
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from '@/contexts/AuthContext'; // Import useAuth

const SettingsPage = () => {
  const navigate = useNavigate();
  const { user, hasPermission } = useAuth(); // Get auth info

  // All possible settings sections
  const allSettingsSections = [
    {
      title: "Offer Settings",
      description: "Manage limited time offers and discounts",
      icon: Tag,
      href: "/settings/offer",
      color: "text-blue-600",
      requiredRole: "admin" as const // Mark as admin only
    },
    {
      title: "Change Offer Text",
      description: "Manage offer content",
      icon: Tag,
      href: "/settings/offer_text",
      color: "text-blue-600",
      requiredRole: "admin" as const // Mark as admin only
    },
    {
      title: "Styling Management",
      description: "Set styles for offer",
      icon: Palette,
      href: "/settings/styling",
      color: "text-green-600",
      requiredRole: "admin" as const
    },
    {
      title: "Pricing Management",
      description: "Set base prices for all plans in Norwegian Krone",
      icon: DollarSign,
      href: "/settings/pricing",
      color: "text-green-600",
      requiredRole: "admin" as const
    },
    {
      title: "Exchange Rates",
      description: "Manage currency exchange rates for international pricing",
      icon: RefreshCw,
      href: "/settings/exchange-rates",
      color: "text-purple-600",
      requiredRole: "admin" as const
    },
    {
      title: "Resources Management",
      description: "Manage downloadable PDF resources and documents",
      icon: FileText,
      href: "/settings/resources",
      color: "text-orange-600",
      requiredRole: "admin" as const
    },
    {
      title: "Analytics Reports",
      description: "View visitor analytics and conversion metrics",
      icon: BarChart3,
      href: "/settings/analytics",
      color: "text-red-600",
      requiredRole: "admin" as const
    },
    {
      title: "Blog Statistics",
      description: "Track blog performance and view analytics",
      icon: Eye,
      href: "/settings/blog-statistics",
      color: "text-indigo-600",
      requiredRole: "admin" as const
    },
    {
      title: "Contact Requests",
      description: "Track contact requests and view analytics",
      icon: MessageSquare,
      href: "/settings/contact-forms",
      color: "text-indigo-600",
      requiredRole: "admin" as const
    },
    
    {
      title: "Tickets",
      description: "Create, update and view tickets",
      icon: Ticket,
      href: "/settings/tickets",
      color: "text-indigo-600",
      requiredRole: undefined // Both admin and ticket users can access
    },


  ];

  // Filter sections based on user role
  const filteredSections = allSettingsSections.filter(section => {
    // If no role required, show to all authenticated users
    if (!section.requiredRole) return true;
    
    // Check if user has permission for this section
    return hasPermission(section.requiredRole);
  });

  const handleNavigate = (href: string) => {
    navigate(href);
  };

  return (
    <SettingsLayout showBackButton={false}>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Settings Dashboard</h1>
          <p className="text-muted-foreground mt-2">
            {user?.role === 'admin' 
              ? "Manage all your application settings and configurations"
              : "Manage your assigned tasks and responsibilities"
            }
          </p>
          {user?.role === 'ticket' && (
            <p className="text-sm text-blue-600 mt-1">
              You have access to tickets management only
            </p>
          )}
        </div>

        {filteredSections.length === 0 ? (
          <Card>
            <CardContent className="pt-6">
              <div className="text-center text-muted-foreground">
                <p>No settings sections available for your role.</p>
              </div>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSections.map((section, index) => (
              <Card 
                key={index} 
                className="hover:shadow-md transition-shadow cursor-pointer"
                onClick={() => handleNavigate(section.href)}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <section.icon className={`h-6 w-6 ${section.color}`} />
                    <ArrowRight className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <CardTitle className="text-lg">{section.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    {section.description}
                  </p>
                  <Button className="w-full">
                    {section.title === "Tickets" ? "View Tickets" : "Manage Settings"}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </SettingsLayout>
  );
};

export default SettingsPage;