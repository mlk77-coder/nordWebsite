import { Card, CardContent } from "@/components/ui/card";
import { Target, Heart, Users, TrendingUp } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const About = () => {
  const { t } = useLanguage();

  const values = [
    {
      icon: Heart,
      title: t("safetyFirst"),
      description: t("safetyFirstDesc")
    },
    {
      icon: Target,
      title: t("excellence"),
      description: t("excellenceDesc")
    },
    {
      icon: Users,
      title: t("partnership"),
      description: t("partnershipDesc")
    },
    {
      icon: TrendingUp,
      title: t("improvement"),
      description: t("improvementDesc")
    }
  ];

  return (
    <section id="about" className="py-20">
      <div className="container">
        {/* About Section */}
        <article className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-8">
            {t("aboutTitle")}
          </h2>
          <div className="max-w-4xl mx-auto">
            <blockquote className="text-lg md:text-xl text-muted-foreground leading-relaxed border-l-4 border-accent pl-6 italic">
              {t("aboutQuote")}
            </blockquote>
            <p className="text-lg text-muted-foreground mt-8">
              {t("aboutDescription")}
            </p>
            <p className="text-xl font-semibold text-primary mt-6">
              {t("aboutTagline")}
            </p>
          </div>
        </article>

        {/* Mission */}
        <article className="mb-16">
          <Card className="bg-accent/5 border-accent/20">
            <CardContent className="p-8 text-center">
              <h3 className="text-2xl font-bold text-primary mb-4">{t("ourMission")}</h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {t("missionDescription")}
              </p>
            </CardContent>
          </Card>
        </article>

        {/* Values */}
        <article id="values" className="mb-16">
          <h3 className="text-2xl md:text-3xl font-bold text-primary text-center mb-12">
            {t("aboutValues")}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className="mx-auto w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mb-4">
                    <value.icon className="h-6 w-6 text-accent" />
                  </div>
                  <h4 className="font-semibold text-primary mb-2">{value.title}</h4>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </article>

        {/* Safety Standards */}
        <aside>
        <Card className="bg-navy text-white">
          <CardContent className="p-8 text-center">
            <h3 className="text-2xl font-bold mb-4">{t("safetyStandards")}</h3>
            <p className="text-lg leading-relaxed mb-6 opacity-90">
              {t("safetyStandardsDesc")}
            </p>
            
            {/* <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
              <div>
                <p className="mb-2">{t("proactiveRisk")}</p>
                <p className="mb-2">{t("safetyCulture")}</p>
              </div>
              <div>
                <p className="mb-2">{t("protocolsCompliance")}</p>
                <p className="mb-2">{t("reviewImprove")}</p>
              </div>
            </div> */}

          </CardContent>
        </Card>
        </aside>
      </div>
    </section>
  );
};

export default About;