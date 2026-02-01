import { Helmet } from "react-helmet";
import { Shield, CheckCircle, FileCheck, AlertTriangle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useLanguage } from "@/contexts/LanguageContext";
import { Link } from "react-router-dom";

const SiteAudits = () => {
  const { t } = useLanguage();

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Professional Site Safety inspection",
    description:
      "Comprehensive workplace safety inspection ensuring compliance with environmental, health, and safety regulations. Expert EHS professionals conduct thorough inspections and provide detailed recommendations.",
    provider: {
      "@type": "Organization",
      name: "NordSafe EHS",
      url: "https://nordsafe.lovable.app",
    },
    areaServed: "Worldwide",
    serviceType: "EHS Consulting",
  };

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
                <Shield className="h-12 w-12" />
                <h1 className="text-4xl md:text-5xl font-bold">
                  {t("siteAuditsTitle")}
                </h1>
              </div>
              <p className="text-xl text-white/90 leading-relaxed">
                {t("siteAuditsDesc")}
              </p>
            </div>
          </div>
        </section>

        {/* What We Offer */}
        <section className="py-20">
          <div className="container">
            <article className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-primary mb-6">
                {t("whatWeOffer")}
              </h2>
              <div className="prose prose-lg max-w-none">
                <p className="text-muted-foreground leading-relaxed mb-4">
                  {t("whatWeOffer_p1")}
                </p>

                <p className="text-muted-foreground leading-relaxed mb-4">
                  {t("whatWeOffer_p2_1")}{" "}
                  <Link
                    to="/services/risk-assessment"
                    className="text-accent hover:underline font-medium"
                  >
                    {t("whatWeOffer_p2_2")}
                  </Link>{" "}
                  {t("whatWeOffer_p2_3")}
                </p>

                <p className="text-muted-foreground leading-relaxed mb-4">
                  {t("whatWeOffer_p3_1")}{" "}
                  <Link
                    to="/services/sds-management"
                    className="text-accent hover:underline font-medium"
                  >
                    {t("whatWeOffer_p3_2")}
                  </Link>{" "}
                  {t("whatWeOffer_p3_3")}
                </p>
              </div>
            </article>
          </div>
        </section>

        {/* Benefits */}
        <section className="py-20 bg-muted/30">
          <div className="container">
            <h2 className="text-3xl font-bold text-primary text-center mb-12">
            {t("key_benefits_title")}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mb-4">
                    <CheckCircle className="h-6 w-6 text-accent" />
                  </div>
                  <CardTitle className="text-xl">
                    {t("benefit_title_1")}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    {t("benefit_description_1")}
                  </p>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mb-4">
                    <FileCheck className="h-6 w-6 text-accent" />
                  </div>
                  <CardTitle className="text-xl">
                    {t("benefit_title_2")}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    {t("benefit_description_2")}
                  </p>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mb-4">
                    <AlertTriangle className="h-6 w-6 text-accent" />
                  </div>
                  <CardTitle className="text-xl">
                    {t("benefit_title_3")}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    {t("benefit_description_3")}
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20">
          <div className="container">
            <Card className="bg-accent/5 border-accent/20">
              <CardContent className="p-8 text-center">
                <h2 className="text-3xl font-bold text-primary mb-4">
                  {t("sa_cta_title")}
                </h2>
                <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                  {t("sa_cta_description")}
                </p>
                <div className="flex gap-4 justify-center flex-wrap">
                  <Button asChild size="lg">
                    <Link to="/#get-started">{t("contact_us_button")}</Link>
                  </Button>
                  <Button asChild variant="outline" size="lg">
                    <Link to="/">{t("view_all_services_button")}</Link>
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

export default SiteAudits;
