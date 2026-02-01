import { Users, Zap, Eye, Shield } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useLanguage } from "@/contexts/LanguageContext";

const WhyChooseUs = () => {
  const { t } = useLanguage();

  const features = [
    {
      icon: Users,
      title: t("empowerWorkforce"),
      description: t("empowerDesc")
    },
    {
      icon: Zap,
      title: t("boostEfficiency"),
      description: t("boostDesc")
    },
    {
      icon: Eye,
      title: t("enhanceRisk"),
      description: t("enhanceDesc")
    },
    {
      icon: Shield,
      title: t("stayCompliant"),
      description: t("stayDesc")
    }
  ];

  return (
    <section id="why-us" className="py-20 bg-muted/30">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            {t("whyChooseTitle")}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardHeader className="text-center pb-4">
                <div className="mx-auto w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mb-4">
                  <feature.icon className="h-8 w-8 text-accent" />
                </div>
                <CardTitle className="text-lg font-semibold text-primary">
                  {feature.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;