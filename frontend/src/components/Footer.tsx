import nordSafeLogo from "@/assets/nordsafe-logo.png";
import partnerSfsBA from "@/assets/partner-sfs-ba.png";
import partnerCloudSDS from "@/assets/partner-cloudsds.png";
import { useLanguage } from "@/contexts/LanguageContext";

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-navy text-white py-12">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-4 mb-4">
              <img src={nordSafeLogo} alt="NordSafe EHS Logo" className="h-24 w-24 object-contain" />
              <span className="text-xl font-bold">NordSafe EHS</span>
            </div>
            <p className="text-gray-300 leading-relaxed mb-4">
              {t("footerDescription")}
            </p>
            <p className="text-sm text-gray-400">
              © 2025 NordSafe EHS. {t("allRightsReserved")}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">{t("quickLinks")}</h4>
            <ul className="space-y-2 text-gray-300">
              <li><a href="/#home" className="hover:text-accent transition-colors">{t("home")}</a></li>
              <li><a href="/#services" className="hover:text-accent transition-colors">{t("services")}</a></li>
              <li><a href="/#about" className="hover:text-accent transition-colors">{t("about")}</a></li>
              <li><a href="/#pricing" className="hover:text-accent transition-colors">{t("pricing")}</a></li>
              <li><a href="/blogs" className="hover:text-accent transition-colors">{t("blogs")}</a></li>
              <li>
                <button 
                  onClick={() => (window as any).reopenCookieSettings?.()}
                  className="hover:text-accent transition-colors text-left"
                >
                  {t("cookieSettings")}
                </button>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4">{t("services")}</h4>
            <ul className="space-y-2 text-gray-300">
              <li><a href="/services/site-audits" className="hover:text-accent transition-colors">{t("siteAuditsTitle")}</a></li>
              <li><a href="/services/sds-management" className="hover:text-accent transition-colors">{t("sdsManagementTitle")}</a></li>
              <li><a href="/services/risk-assessment" className="hover:text-accent transition-colors">{t("riskAssessmentTitle")}</a></li>
              <li><a href="/documents" className="hover:text-accent transition-colors">{t("documentation")}</a></li>
              <li><a href="/privacy-policy" className="hover:text-accent transition-colors">{t("privacyPolicy")}</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8">
          <div className="text-center mb-6">
            {/* <p className="text-gray-400"> */}
            <p className="text-white">

              {/* {t("buildingSafer")} {t("buildingSafer_2")} */}
              {t("buildingSafer")}  <span style={{ color: "#63e5ff" }}>{t("buildingSafer_2")}</span>
            </p>
          </div>

          {/* Copyrights & Trademarks Section with Partners */}
          <div className="border-t border-gray-700 pt-6">
            <div className="flex flex-col lg:flex-row items-start justify-between gap-8">
              {/* Copyrights & Trademarks */}
              <div className="flex-[2]">
                <h4 className="font-semibold mb-4 text-center lg:text-left text-white">{t("copyrightsTrademarks")}</h4>
                <div className="text-gray-300 text-sm space-y-3 text-center lg:text-left">
                  <p>
                    {t("copyrightNotice")}
                  </p>
                  <p>
                    {t("contentProtection")}
                  </p>
                  <p>
                    {t("trademarkNotice")}
                  </p>
                </div>
              </div>

              {/* Partners Section */}
              <div className="flex-1 flex flex-col min-h-[120px]">
                <h4 className="font-semibold mb-4 text-center lg:text-right text-white">{t("ourPartners")}</h4>
                <div className="flex flex-col sm:flex-row justify-center lg:justify-end items-center gap-8 h-full">
                  <img
                    src={partnerSfsBA}
                    alt="SfS BA - Samarbeid for sikkerhet i bygg og anlegg"
                    className="h-28 w-auto max-w-[320px] object-contain opacity-100 hover:scale-110 transition-all duration-300 filter brightness-125 contrast-110"
                  />
                  <img
                    src={partnerCloudSDS}
                    alt="CloudSDS - Search Organize Comply"
                    className="h-28 w-auto max-w-[320px] object-contain opacity-100 hover:scale-110 transition-all duration-300 filter brightness-125 contrast-110"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;