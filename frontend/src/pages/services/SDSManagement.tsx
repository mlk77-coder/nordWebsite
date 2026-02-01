import { Helmet } from "react-helmet";
import { FileText, Database, Search, Shield } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useLanguage } from "@/contexts/LanguageContext";
import { Link } from "react-router-dom";

const SDSManagement = () => {
  const { t } = useLanguage();

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "SDS Management Solutions",
    "description": "Comprehensive Safety Data Sheet management system for organizing, accessing, and maintaining chemical safety information. Cloud-based digital solutions for workplace chemical safety compliance.",
    "provider": {
      "@type": "Organization",
      "name": "NordSafe EHS",
      "url": "https://nordsafe.lovable.app"
    },
    "areaServed": "Worldwide",
    "serviceType": "Chemical Safety Management"
  };

  const features = [
    {
      icon: Database,
      titleKey: "sds_mng_title_1",
      descriptionKey: "sds_mng_content_1"
    },
    {
      icon: Search,
      titleKey: "sds_mng_title_2", 
      descriptionKey: "sds_mng_content_2"
    },
    {
      icon: Shield,
      titleKey: "sds_mng_title_3",
      descriptionKey: "sds_mng_content_3"
    }
  ];
  return (
    <div className="min-h-screen">
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify(serviceSchema)}
        </script>
      </Helmet>
      <Header />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary to-primary/80 text-white py-20">
          <div className="container">
            <div className="max-w-3xl">
              <div className="flex items-center gap-3 mb-4">
                <FileText className="h-12 w-12" />
                <h1 className="text-4xl md:text-5xl font-bold">{t("sdsManagementTitle")}</h1>
              </div>
              <p className="text-xl text-white/90 leading-relaxed">
                {t("sdsManagementDesc")}
              </p>
            </div>
          </div>
        </section>

        {/* What We Offer */}
        <section className="py-20">
          <div className="container">
            <article className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-primary mb-6">{t("what_we_offer_title")}</h2>
              <div className="prose prose-lg max-w-none">
               
                <p className="text-muted-foreground leading-relaxed mb-4">
                  {t("what_we_offer_p1")}
               
                </p>
               
               
                <p className="text-muted-foreground leading-relaxed mb-4">
                {t("what_we_offer_p2")}
                </p>
                
                
                <p className="text-muted-foreground leading-relaxed mb-4">
                {t("what_we_offer_p3_1")}
                <Link to="/services/risk-assessment" className="text-accent hover:underline font-medium">
                {t("what_we_offer_link_3")}
                </Link> 
                {t("what_we_offer_p3_2")}
                
                </p>


                <p className="text-muted-foreground leading-relaxed mb-4">
                {t("what_we_offer_p4_1")}
                  
                  <Link to="/services/site-audits" className="text-accent hover:underline font-medium">
                  {t("what_we_offer_link_4")}
                  
                  </Link> 
                  {t("what_we_offer_p4_2")}
                  
                </p>
              </div>
            </article>
          </div>
        </section>

        {/* Features */}
        {/* Features */}
        <section className="py-20 bg-muted/30">
          <div className="container">
            <h2 className="text-3xl font-bold text-primary text-center mb-12">
              {t("platform_features_title")}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <Card key={index} className="border-0 shadow-lg">
                  <CardHeader>
                    <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mb-4">
                      <feature.icon className="h-6 w-6 text-accent" />
                    </div>
                    <CardTitle className="text-xl">
                      {t(feature.titleKey)}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">
                      {t(feature.descriptionKey)}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>


     {/* CTA Section */}
     <section className="py-20">
          <div className="container">
            <Card className="bg-accent/5 border-accent/20">
              <CardContent className="p-8 text-center">
                <h2 className="text-3xl font-bold text-primary mb-4">
                  {t("sds_cta_title")}
                </h2>
                <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                  {t("sds_cta_description")}
                </p>
                <div className="flex gap-4 justify-center flex-wrap">
                  <Button asChild size="lg">
                    <Link to="/#get-started">
                      {t("contact_us_button")}
                    </Link>
                  </Button>
                  <Button asChild variant="outline" size="lg">
                    <Link to="/">
                      {t("view_all_services_button")}
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  );
};

export default SDSManagement;
