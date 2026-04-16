import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";

const PilotAccess = () => {
  const { t } = useLanguage();

  return (
    <section className="py-16 bg-gray-50">
      <div className="container">
        <div className="max-w-6xl mx-auto bg-white rounded-lg shadow-lg border border-gray-200 p-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
            {/* Left Column - Text Content */}
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">
                {t("pilotAccessTitle")}
              </h3>
              
              <p className="text-gray-700 mb-4">
                {t("pilotAccessDescription")}
              </p>
              
              <p className="text-gray-700 mb-3 font-semibold">
                {t("pilotAccessDuring")}
              </p>
              
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>{t("pilotAccessFeature1")}</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>{t("pilotAccessFeature2")}</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>{t("pilotAccessFeature3")}</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>{t("pilotAccessFeature4")}</span>
                </li>
              </ul>
            </div>
            
            {/* Right Column - Button */}
            <div className="flex items-center justify-center md:justify-end">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-white px-12 py-4 text-base font-semibold whitespace-nowrap min-w-[200px]"
                onClick={(e) => {
                  e.preventDefault();
                  const consultationSection = document.getElementById('get-started');
                  if (consultationSection) {
                    consultationSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  } else {
                    window.location.hash = '#get-started';
                  }
                }}
              >
                {t("requestDemo")}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PilotAccess;
