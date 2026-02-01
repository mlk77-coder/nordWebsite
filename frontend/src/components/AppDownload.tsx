import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Smartphone, Tablet, Monitor, Download } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const AppDownload = () => {
  const { t } = useLanguage();

  const platforms = [
    {
      name: "iOS",
      icon: Smartphone,
      storeName: "App Store",
      url: "https://apps.apple.com/no/app/nordsafe-ehs/id6751966527",
      bgColor: "bg-black",
      textColor: "text-white"
    },
    {
      name: "Android",
      icon: Tablet,
      storeName: "Google Play",
      url: "https://play.google.com/store/apps/details?id=com.nordsafe_ehs.twa&pcampaignid=web_share",
      bgColor: "bg-green-800",
      textColor: "text-white"
    },
    {
      name: "Windows",
      icon: Monitor,
      storeName: "Microsoft Store",
      url: "https://apps.microsoft.com/detail/9N7TJV9HH83C?hl=neutral&gl=NO&ocid=pdpshare",
      bgColor: "bg-navy",
      textColor: "text-white"
    }
  ];

  return (
    <section id="app-download" className="py-20 bg-background">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            {t("downloadApp")}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t("downloadAppDescription")}
          </p>
        </div>

        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* App Preview/Info */}
          <div className="flex-1 text-center lg:text-left">
            <div className="bg-gradient-to-br from-navy-light to-navy rounded-2xl p-8 text-white mb-8">
              <Download className="h-16 w-16 text-accent mb-6 mx-auto lg:mx-0" />
              <h3 className="text-2xl font-semibold mb-4">{t("mobileAppTitle")}</h3>
              <ul className="space-y-3 text-accent-foreground/90">
                <li className="flex items-center gap-3 justify-center lg:justify-start">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                  {t("mobileFeature1")}
                </li>
                <li className="flex items-center gap-3 justify-center lg:justify-start">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                  {t("mobileFeature2")}
                </li>
                <li className="flex items-center gap-3 justify-center lg:justify-start">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                  {t("mobileFeature3")}
                </li>
              </ul>
            </div>
          </div>

          {/* Download Buttons */}
          <div className="flex-1">
            <div className="grid gap-4 max-w-md mx-auto">
              {platforms.map((platform) => (
                <Card key={platform.name} className="overflow-hidden">
                  <CardContent className="p-0">
                    <Button
                      variant="ghost"
                      className={`w-full h-16 rounded-lg ${platform.bgColor} ${platform.textColor} hover:opacity-90 transition-opacity flex items-center justify-start gap-4 px-6`}
                      asChild
                    >
                      <a href={platform.url} target="_blank" rel="noopener noreferrer">
                        <platform.icon className="h-8 w-8" />
                        <div className="text-left">
                          <div className="text-xs opacity-90">{t("getItOn")}</div>
                          <div className="font-semibold text-lg">{platform.storeName}</div>
                        </div>
                      </a>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="text-center mt-6 text-sm text-muted-foreground">
              {t("availableAllPlatforms")}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppDownload;