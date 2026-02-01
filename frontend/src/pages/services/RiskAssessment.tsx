import { Helmet } from "react-helmet";
import { CheckSquare, TrendingUp, Users, FileBarChart } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useLanguage } from "@/contexts/LanguageContext";
import { Link } from "react-router-dom";

const RiskAssessment = () => {
  const { t } = useLanguage();

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Professional Risk Assessment Services",
    "description": "Expert workplace risk assessment and hazard identification services. Systematic evaluation of workplace hazards with actionable mitigation strategies to ensure employee safety and regulatory compliance.",
    "provider": {
      "@type": "Organization",
      "name": "NordSafe EHS",
      "url": "https://nordsafe.lovable.app"
    },
    "areaServed": "Worldwide",
    "serviceType": "Risk Management Consulting"
  };

  const services = [
    {
      icon: FileBarChart,
      titleKey: "ra_title_1",
      descriptionKey: "ra_content_1"
    },
    {
      icon: TrendingUp,
      titleKey: "ra_title_2",
      descriptionKey: "ra_content_2"
    },
    {
      icon: Users,
      titleKey: "ra_title_3",
      descriptionKey: "ra_content_3"
    }
  ];

  return (
    <div className="min-h-screen">
      <Helmet>
        <link rel="canonical" href="https://nordsafe.lovable.app/services/risk-assessment" />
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
                <CheckSquare className="h-12 w-12" />
                <h1 className="text-4xl md:text-5xl font-bold">{t("riskAssessmentTitle")}</h1>
              </div>
              <p className="text-xl text-white/90 leading-relaxed">
                {t("riskAssessmentDesc")}
              </p>
            </div>
          </div>
        </section>

        {/* What We Offer */}
        <section className="py-20">
          <div className="container">
            <article className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-primary mb-6">
              {t("eras_title")} 
                </h2>

              <div className="prose prose-lg max-w-none">
                <p className="text-muted-foreground leading-relaxed mb-4">
                {t("eras_p1")}
                </p>
                
                
                <p className="text-muted-foreground leading-relaxed mb-4">
                {t("eras_p2_1")}
                  <Link to="/services/site-audits" className="text-accent hover:underline font-medium">
                  {t("eras_link_1")}
                  </Link> 
                  {t("eras_p2_2")}                
                  
                </p>
                
                <p className="text-muted-foreground leading-relaxed mb-4">
                  {t("eras_p3_1")}
                  <Link to="/services/sds-management" className="text-accent hover:underline font-medium">
                  {t("eras_link_2")} 
                  </Link> 
                  {t("eras_p3_2")}
                  
                </p>
              </div>
            </article>
          </div>
        </section>

        {/* Services */}
        <section className="py-20 bg-muted/30">
          <div className="container">
            <h2 className="text-3xl font-bold text-primary text-center mb-12">
              {t("ra_process_title")}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <Card key={index} className="border-0 shadow-lg">
                  <CardHeader>
                    <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mb-4">
                      <service.icon className="h-6 w-6 text-accent" />
                    </div>
                    <CardTitle className="text-xl">
                      {t(service.titleKey)}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">
                      {t(service.descriptionKey)}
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
                  {t("ra_cta_title")}
                </h2>
                <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                  {t("ra_cta_description")}
                </p>
                <div className="flex gap-4 justify-center flex-wrap">
                  <Button asChild size="lg">
                    <Link to="/#get-started">
                      {t("schedule_consultation_button")}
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

export default RiskAssessment;
