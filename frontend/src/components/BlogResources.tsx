import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, ArrowRight, BookOpen, Shield, AlertTriangle, Users, Download } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { supabase } from "@/integrations/supabase/client";

const BlogResources = () => {
  const { t } = useLanguage();
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadResources();
  }, []);

  const loadResources = async () => {
    try {
      const { data, error } = await supabase
        .from('downloadable_resources')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setResources(data || []);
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
      default:
        return Download;
    }
  };

  const blogPosts = [
    {
      id: 1,
      title: t("blogPost1Title"),
      excerpt: t("blogPost1Excerpt"),
      category: t("safetyManagement"),
      readTime: "5 min",
      date: "2024-01-15",
      icon: Shield,
      image: "/api/placeholder/400/250"
    },
    {
      id: 2,
      title: t("blogPost2Title"),
      excerpt: t("blogPost2Excerpt"),
      category: t("riskAssessment"),
      readTime: "8 min", 
      date: "2024-01-10",
      icon: AlertTriangle,
      image: "/api/placeholder/400/250"
    },
    {
      id: 3,
      title: t("blogPost3Title"),
      excerpt: t("blogPost3Excerpt"),
      category: t("training"),
      readTime: "6 min",
      date: "2024-01-05",
      icon: Users,
      image: "/api/placeholder/400/250"
    }
  ];

  return (
    <section id="blogs" className="py-20 bg-muted/30">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            {t("resourcesTitle")}
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            {t("resourcesDescription")}
          </p>
        </div>

        {/* Latest Blog Posts */}
        <div className="mb-20">
          <h3 className="text-2xl font-semibold text-primary mb-8 flex items-center gap-2">
            <BookOpen className="h-6 w-6" />
            {t("latestInsights")}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <Card key={post.id} className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <div className="aspect-video bg-gradient-to-br from-navy-light to-navy rounded-t-lg flex items-center justify-center">
                  <post.icon className="h-12 w-12 text-accent" />
                </div>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between text-sm text-muted-foreground mb-2">
                    <Badge variant="secondary" className="text-xs">
                      {post.category}
                    </Badge>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {new Date(post.date).toLocaleDateString()}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {post.readTime}
                      </div>
                    </div>
                  </div>
                  <CardTitle className="text-lg leading-tight group-hover:text-accent transition-colors">
                    {post.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {post.excerpt}
                  </p>
                  <Button variant="ghost" className="p-0 h-auto group-hover:text-accent transition-colors">
                    {t("readMore")}
                    <ArrowRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Downloadable Resources */}
        <div>
          <h3 className="text-2xl font-semibold text-primary mb-8 flex items-center gap-2">
            <Shield className="h-6 w-6" />
            {t("downloadableResources")}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {loading ? (
              <div className="col-span-full text-center py-8">
                <p className="text-muted-foreground">Loading resources...</p>
              </div>
            ) : resources.length === 0 ? (
              <div className="col-span-full text-center py-8">
                <p className="text-muted-foreground">No System Instructions available yet.</p>
              </div>
            ) : (
              resources.map((resource) => {
                const IconComponent = getIconForType(resource.type);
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
      </div>
    </section>
  );
};

export default BlogResources;