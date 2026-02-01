import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Shield, AlertTriangle, Users, Download } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { usePageVisitTracking, useAnalytics } from "@/hooks/useAnalytics";

const LARAVEL_API_URL = import.meta.env.VITE_LARAVEL_API_URL || 'https://backend.nordsafe-ehs.com/api';

const DownloadableResources = () => {
  const { t } = useLanguage();
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);

  usePageVisitTracking('/documents');
  const { trackGetStartedClick } = useAnalytics();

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
        throw new Error(result.message || 'Failed to load resources');
      }
    } catch (error) {
      console.error('Error loading resources:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = (fileUrl, fileName) => {
    const link = document.createElement('a');
    link.href = fileUrl;
    link.download = fileName;
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const getIconForType = (type) => {
    switch (type.toLowerCase()) {
      case 'guide':
        return Shield;
      case 'manual':
        return BookOpen;
      case 'checklist':
        return AlertTriangle;
      case 'report':
        return Users;
      case 'downloadable pdf':
        return Download;
      default:
        return Download;
    }
  };

  // Static resources as fallback
  const staticResources = [
    {
      id: 'ehs-checklist',
      name: t("ehsChecklist"),
      description: t("ehsChecklistDesc"),
      type: t("downloadablePdf"),
      file_url: "#",
      icon: AlertTriangle
    },
    {
      id: 'sds-guide',
      name: t("sdsSearchGuide"),
      description: t("sdsSearchGuideDesc"),
      type: t("guide"),
      file_url: "#",
      icon: Shield
    },
    {
      id: 'incident-report',
      name: t("incidentReportGuide"),
      description: t("incidentReportGuideDesc"),
      type: t("template"),
      file_url: "#",
      icon: BookOpen
    }
  ];

  const displayResources = resources.length > 0 ? resources : staticResources;

  return (
    <section className="py-20 bg-background">
      <div className="container">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-6">
            {t("downloadableResources")}
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            {t("resourcesDescription")}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading ? (
            <div className="col-span-full text-center py-8">
              <p className="text-muted-foreground">Loading resources...</p>
            </div>
          ) : displayResources.length === 0 ? (
            <div className="col-span-full text-center py-8">
              <p className="text-muted-foreground">No downloadable resources available yet.</p>
            </div>
          ) : (
            displayResources.map((resource) => {
              const IconComponent = resource.icon || getIconForType(resource.type);
              return (
                <Card key={resource.id} className="group hover:shadow-lg transition-all duration-300">
                  <CardHeader>
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-accent/10 rounded-lg">
                        <IconComponent className="h-6 w-6 text-accent" />
                      </div>
                      <div className="flex-1">
                        <CardTitle className="text-lg mb-2">{resource.name}</CardTitle>
                        <Badge variant="outline" className="text-xs mb-3">
                          {resource.type}
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <p className="text-muted-foreground mb-4">
                      {resource.description}
                    </p>
                    <Button 
                      className="w-full group-hover:bg-accent group-hover:text-accent-foreground transition-colors"
                      onClick={() => handleDownload(resource.file_url, resource.name)}
                    >
                      <Download className="h-4 w-4 mr-2" />
                      {t("downloadNow")}
                    </Button>
                  </CardContent>
                </Card>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
};

export default DownloadableResources;


