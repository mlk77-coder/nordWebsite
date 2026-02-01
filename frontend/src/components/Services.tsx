import { FileText, Shield, CheckSquare } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useLanguage } from "@/contexts/LanguageContext";
import { Link } from "react-router-dom";

const Services = () => {
  const { t } = useLanguage();

  const services = [
    {
      icon: Shield,
      title: t("siteAuditsTitle"),
      description: t("siteAuditsDesc"),
      link: "/services/site-audits"
    },
    {
      icon: FileText,
      title: t("sdsManagementTitle"),
      description: t("sdsManagementDesc"),
      link: "/services/sds-management"
    },
    {
      icon: CheckSquare,
      title: t("riskAssessmentTitle"),
      description: t("riskAssessmentDesc"),
      link: "/services/risk-assessment"
    }
  ];

  return (
    <section id="services" className="py-20 bg-muted/30">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            {t("servicesTitle")}
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            {t("servicesDescription")}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Link key={index} to={service.link} className="block h-full">
              <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 h-full hover:scale-105 cursor-pointer">
                <CardHeader className="text-center pb-4">
                  <div className="mx-auto w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mb-4">
                    <service.icon className="h-8 w-8 text-accent" />
                  </div>
                  <CardTitle className="text-xl font-semibold text-primary">
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;