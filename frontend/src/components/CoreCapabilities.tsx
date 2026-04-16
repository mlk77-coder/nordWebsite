import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import icon1 from "@/assets/1.PNG";
import icon2 from "@/assets/2.PNG";
import icon3 from "@/assets/3.PNG";
import icon4 from "@/assets/4.PNG";
import icon5 from "@/assets/5.PNG";
import icon6 from "@/assets/6.PNG";

const CoreCapabilities = () => {
  const { t } = useLanguage();

  const capabilities = [
    {
      icon: icon1,
      titleKey: "capability1",
    },
    {
      icon: icon2,
      titleKey: "capability2",
    },
    {
      icon: icon3,
      titleKey: "capability3",
    },
    {
      icon: icon4,
      titleKey: "capability4",
    },
    {
      icon: icon5,
      titleKey: "capability5",
    },
    {
      icon: icon6,
      titleKey: "capability6",
    },
  ];

  return (
    <section id="core-capabilities" className="py-20 bg-gray-50">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            {t("coreCapabilitiesTitle")}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {capabilities.map((capability, index) => {
            return (
              <Card
                key={index}
                className="relative flex flex-col h-full shadow-lg hover:shadow-xl transition-shadow duration-300 bg-white"
              >
                <CardHeader className="text-center pb-6">
                  <div className="flex justify-center mb-6">
                    <div className="w-32 h-32 flex items-center justify-center">
                      <img 
                        src={capability.icon} 
                        alt={t(capability.titleKey)}
                        className="w-28 h-28 object-contain"
                      />
                    </div>
                  </div>
                  <CardTitle className="text-lg font-bold text-gray-800 px-4">
                    {t(capability.titleKey)}
                  </CardTitle>
                </CardHeader>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CoreCapabilities;
