import { useState } from "react";
import { Helmet } from "react-helmet";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { usePageVisitTracking, useAnalytics } from "@/hooks/useAnalytics";

const PrivacyPolicy = () => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState("privacy");

  const tabs = [
    { id: "privacy", label: t("privacyTab") },
    { id: "cookies", label: t("cookieTab") },
    { id: "eula", label: t("eulaTab") },
    { id: "terms", label: t("termsTab") },
    { id: "ai", label: t("aiPolicyTab") },
  ];
  usePageVisitTracking('/privacy-policy');
  const { trackGetStartedClick } = useAnalytics();


  const PrivacyContent = () => (
    <div className="space-y-8">
      <section>
        <h2 className="text-2xl font-semibold text-primary mb-4">1. {t("privacyIntroduction")}</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          {t("privacyIntroText")}
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-primary mb-4">2. {t("purposeDataCollection")}</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          {t("purposeDataText")}
        </p>
        <ul className="list-disc pl-6 text-gray-700 space-y-2">
          <li>{t("purposeList1")}</li>
          <li>{t("purposeList2")}</li>
          <li>{t("purposeList3")}</li>
          <li>{t("purposeList4")}</li>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-primary mb-4">3. {t("legalBasis")}</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          {t("legalBasisText")}
        </p>
        <ul className="list-disc pl-6 text-gray-700 space-y-2">
          <li>{t("legalList1")}</li>
          <li>{t("legalList2")}</li>
          <li>{t("legalList3")}</li>
          <li>{t("legalList4")}</li>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-primary mb-4">4. {t("dataWeCollect")}</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          {t("dataWeCollectText")}
        </p>
        <ul className="list-disc pl-6 text-gray-700 space-y-2">
          <li>{t("dataList1")}</li>
          <li>{t("dataList2")}</li>
          <li>{t("dataList3")}</li>
          <li>{t("dataList4")}</li>
          <li>{t("dataList5")}</li>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-primary mb-4">5. {t("useOfData")}</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          {t("useOfDataText")}
        </p>
        <ul className="list-disc pl-6 text-gray-700 space-y-2">
          <li>{t("useList1")}</li>
          <li>{t("useList2")}</li>
          <li>{t("useList3")}</li>
          <li>{t("useList4")}</li>
          <li>{t("useList5")}</li>
        </ul>

        <div className="bg-blue-50 p-6 rounded-lg mt-6">
          <h3 className="text-lg font-semibold text-primary mb-2">{t("aiDisclaimer")}</h3>
          <p className="text-gray-700">
            {t("aiDisclaimerText")}
          </p>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-primary mb-4">6. {t("dataRetention")}</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          {t("dataRetentionText")}
        </p>

        <div className="bg-yellow-50 p-6 rounded-lg">
          <p className="text-gray-700">
            {t("withdrawalRights")}
          </p>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-primary mb-4">7. {t("dataSharing")}</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          {t("dataSharingText")}
        </p>
        <ul className="list-disc pl-6 text-gray-700 space-y-2">
          <li>{t("sharingList1")}</li>
          <li>{t("sharingList2")}</li>
          <li>{t("sharingList3")}</li>
        </ul>
        <p className="text-gray-700 mt-4">
          {t("sharingNote")}
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-primary mb-4">8. {t("yourRights")}</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          {t("yourRightsText")}
        </p>
        <ul className="list-disc pl-6 text-gray-700 space-y-2">
          <li>{t("rightsList1")}</li>
          <li>{t("rightsList2")}</li>
          <li>{t("rightsList3")}</li>
          <li>{t("rightsList4")}</li>
        </ul>
        <p className="text-gray-700 mt-4">
          {t("rightsContact")}
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-primary mb-4">9. {t("dataSecurity")}</h2>
        <p className="text-gray-700 leading-relaxed">
          {t("dataSecurityText")}
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-primary mb-4">10. {t("crossBorderTransfers")}</h2>
        <p className="text-gray-700 leading-relaxed">
          {t("crossBorderText")}
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-primary mb-4">11. {t("policyUpdates")}</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          {t("policyUpdatesText")}
        </p>

        <div className="bg-green-50 p-6 rounded-lg">
          <p className="text-gray-700 font-medium">
            {t("consumerRights")}
          </p>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-primary mb-4">12. {t("contactInformation")}</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          {t("contactText")}
        </p>

        <div className="bg-gray-50 p-6 rounded-lg">
          <p className="text-gray-700 mb-2">
            <strong>{t("companyName")}</strong>
          </p>
          <p className="text-gray-700 mb-2">
            <strong>Address:</strong> {t("companyAddress")}
          </p>
          <p className="text-gray-700 mb-2">
            <strong>Email:</strong> <a href={`mailto:${t("companyEmail")}`} className="text-primary hover:underline">{t("companyEmail")}</a>
          </p>
          <p className="text-gray-700 mb-0">
            <strong>Phone:</strong> {t("companyPhone")}
          </p>
        </div>
      </section>
    </div>
  );

  const CookieContent = () => (
    <div className="space-y-8">
      <section>
        <h2 className="text-2xl font-semibold text-primary mb-4">1. {t("cookieIntroduction")}</h2>
        <p className="text-gray-700 leading-relaxed">
          {t("cookieIntroText")}
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-primary mb-4">2. {t("whatAreCookies")}</h2>
        <p className="text-gray-700 leading-relaxed">
          {t("whatAreCookiesText")}
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-primary mb-4">3. {t("typesOfCookies")}</h2>
        <ul className="list-disc pl-6 text-gray-700 space-y-2">
          <li><strong>{t("essentialCookies")}</strong></li>
          <li><strong>{t("functionalCookies")}</strong></li>
          <li><strong>{t("analyticsCookies")}</strong></li>
          <li><strong>{t("marketingCookies")}</strong></li>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-primary mb-4">4. {t("cookieLegalBasis")}</h2>
        <p className="text-gray-700 leading-relaxed">
          {t("cookieLegalText")}
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-primary mb-4">5. {t("controlCookies")}</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          {t("controlCookiesText")}
        </p>
        <div className="bg-yellow-50 p-6 rounded-lg">
          <p className="text-gray-700 font-medium">
            {t("cookieNote")}
          </p>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-primary mb-4">6. {t("thirdPartyCookies")}</h2>
        <p className="text-gray-700 leading-relaxed">
          {t("thirdPartyCookiesText")}
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-primary mb-4">7. {t("cookieDataCollected")}</h2>
        <p className="text-gray-700 leading-relaxed">
          {t("cookieDataText")}
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-primary mb-4">8. {t("cookieRetention")}</h2>
        <p className="text-gray-700 leading-relaxed">
          {t("cookieRetentionText")}
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-primary mb-4">9. {t("cookieUpdates")}</h2>
        <p className="text-gray-700 leading-relaxed">
          {t("cookieUpdatesText")}
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-primary mb-4">10. {t("contactInformation")}</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          {t("contactText")}
        </p>
        <div className="bg-gray-50 p-6 rounded-lg">
          <p className="text-gray-700 mb-2">
            <strong>{t("companyName")}</strong>
          </p>
          <p className="text-gray-700 mb-2">
            <strong>Address:</strong> {t("companyAddress")}
          </p>
          <p className="text-gray-700 mb-2">
            <strong>Email:</strong> <a href={`mailto:${t("companyEmail")}`} className="text-primary hover:underline">{t("companyEmail")}</a>
          </p>
          <p className="text-gray-700 mb-0">
            <strong>Phone:</strong> {t("companyPhone")}
          </p>
        </div>
      </section>
    </div>
  );

  const EulaContent = () => (
    <div className="space-y-8">
      <section>
        <h2 className="text-2xl font-semibold text-primary mb-4">1. {t("eulaAgreement")}</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          {t("eulaAgreementText")}
        </p>
        <p className="text-gray-700 leading-relaxed">
          {t("eulaAgreementText2")}
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-primary mb-4">2. {t("eulaLicense")}</h2>
        <p className="text-gray-700 leading-relaxed">
          {t("eulaLicenseText")}
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-primary mb-4">3. {t("eulaSubscription")}</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          {t("eulaSubscriptionText")}
        </p>
        <ul className="list-disc pl-6 text-gray-700 space-y-2">
          <li>{t("eulaSubscriptionList1")}</li>
          <li>{t("eulaSubscriptionList2")}</li>
          <li>{t("eulaSubscriptionList3")}</li>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-primary mb-4">4. {t("eulaRefunds")}</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          {t("eulaRefundsText")}
        </p>

        <h3 className="text-lg font-semibold text-primary mb-2">{t("monthlySubscriptions")}</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          {t("monthlyText")}
        </p>

        <h3 className="text-lg font-semibold text-primary mb-2">{t("annualSubscriptions")}</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          {t("annualText")}
        </p>

        <h3 className="text-lg font-semibold text-primary mb-2">{t("withdrawalRightsEula")}</h3>
        <div className="bg-yellow-50 p-6 rounded-lg mb-4">
          <p className="text-gray-700">
            {t("withdrawalEulaText")}
          </p>
        </div>

        <h3 className="text-lg font-semibold text-primary mb-2">{t("dataRetentionEula")}</h3>
        <p className="text-gray-700 leading-relaxed">
          {t("dataRetentionEulaText")}
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-primary mb-4">5. {t("eulaRestrictions")}</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          {t("eulaRestrictionsText")}
        </p>
        <ul className="list-disc pl-6 text-gray-700 space-y-2">
          <li>{t("restrictionsList1")}</li>
          <li>{t("restrictionsList2")}</li>
          <li>{t("restrictionsList3")}</li>
          <li>{t("restrictionsList4")}</li>
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-primary mb-4">6. {t("intellectualProperty")}</h2>
        <p className="text-gray-700 leading-relaxed">
          {t("intellectualPropertyText")}
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-primary mb-4">7. {t("eulaTermination")}</h2>
        <p className="text-gray-700 leading-relaxed">
          {t("eulaTerminationText")}
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-primary mb-4">8. {t("disclaimerWarranties")}</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          {t("disclaimerWarrantiesText")}
        </p>
        <div className="bg-blue-50 p-6 rounded-lg">
          <h3 className="text-lg font-semibold text-primary mb-2">{t("aiDisclaimerEula")}</h3>
          <p className="text-gray-700">
            {t("aiDisclaimerEulaText")}
          </p>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-primary mb-4">9. {t("limitationLiability")}</h2>
        <p className="text-gray-700 leading-relaxed">
          {t("limitationLiabilityText")}
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-primary mb-4">10. {t("governingLaw")}</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          {t("governingLawText")}
        </p>
        <div className="bg-green-50 p-6 rounded-lg">
          <p className="text-gray-700 font-medium">
            {t("consumerRightsEula")}
          </p>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-primary mb-4">11. {t("contactInformation")}</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          {t("contactText")}
        </p>
        <div className="bg-gray-50 p-6 rounded-lg">
          <p className="text-gray-700 mb-2">
            <strong>{t("companyName")}</strong>
          </p>
          <p className="text-gray-700 mb-2">
            <strong>Address:</strong> {t("companyAddress")}
          </p>
          <p className="text-gray-700 mb-2">
            <strong>Email:</strong> <a href={`mailto:${t("companyEmail")}`} className="text-primary hover:underline">{t("companyEmail")}</a>
          </p>
          <p className="text-gray-700 mb-0">
            <strong>Phone:</strong> {t("companyPhone")}
          </p>
        </div>
      </section>
    </div>
  );

  const TermsContent = () => (
    <div className="space-y-8">
      <section>
        <h2 className="text-2xl font-semibold text-primary mb-4">{t("termsAgreement")}</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          {t("termsAgreementText")}
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          {t("termsContactText")}
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          {t("termsBindingText")}
        </p>
        <div className="bg-yellow-50 p-6 rounded-lg">
          <p className="text-gray-700">
            {t("termsChangesText")}
          </p>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-primary mb-4">1. {t("ourServices")}</h2>
        <p className="text-gray-700 leading-relaxed">
          {t("ourServicesText")}
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-primary mb-4">2. {t("intellectualPropertyRights")}</h2>
        <h3 className="text-lg font-semibold text-primary mb-2">Our intellectual property</h3>
        <p className="text-gray-700 leading-relaxed">
          {t("intellectualPropertyRightsText")}
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-primary mb-4">3. {t("userRepresentations")}</h2>
        <p className="text-gray-700 leading-relaxed">
          {t("userRepresentationsText")}
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-primary mb-4">4. {t("prohibitedActivities")}</h2>
        <p className="text-gray-700 leading-relaxed">
          {t("prohibitedActivitiesText")}
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-primary mb-4">7. {t("servicesManagement")}</h2>
        <p className="text-gray-700 leading-relaxed">
          {t("servicesManagementText")}
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-primary mb-4">18. SUBSCRIPTION, REFUNDS AND DATA RETENTION</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          The Application is provided on a subscription basis, with monthly or annual billing plans.
        </p>

        <h3 className="text-lg font-semibold text-primary mb-2">{t("monthlySubscriptions")}</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          {t("monthlyText")}
        </p>

        <h3 className="text-lg font-semibold text-primary mb-2">{t("annualSubscriptions")}</h3>
        <p className="text-gray-700 leading-relaxed mb-4">
          {t("annualText")}
        </p>

        <div className="bg-yellow-50 p-6 rounded-lg mb-4">
          <p className="text-gray-700">
            {t("withdrawalEulaText")}
          </p>
        </div>

        <h3 className="text-lg font-semibold text-primary mb-2">{t("dataRetentionEula")}</h3>
        <p className="text-gray-700 leading-relaxed">
          {t("dataRetentionEulaText")}
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-primary mb-4">21. CONTACT US</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          If you have any questions regarding these Legal Terms, please contact:
        </p>
        <div className="bg-gray-50 p-6 rounded-lg">
          <p className="text-gray-700 mb-2">
            <strong>{t("companyName")}</strong>
          </p>
          <p className="text-gray-700 mb-2">
            <strong>Address:</strong> {t("companyAddress")}
          </p>
          <p className="text-gray-700 mb-2">
            <strong>Email:</strong> <a href={`mailto:${t("companyEmail")}`} className="text-primary hover:underline">{t("companyEmail")}</a>
          </p>
          <p className="text-gray-700 mb-0">
            <strong>Phone:</strong> {t("companyPhone")}
          </p>
        </div>
      </section>
    </div>
  );

  const AIPolicyContent = () => (
    <div className="space-y-8">
      <section>
        <h2 className="text-2xl font-semibold text-primary mb-4">{t("aiPolicyIntroduction")}</h2>
        <p className="text-gray-700 leading-relaxed">
          {t("aiPolicyIntroText")}
        </p>
      </section>
  
      <section>
        <h2 className="text-2xl font-semibold text-primary mb-4">1. {t("aiOverview")}</h2>
        <p className="text-gray-700 leading-relaxed">
          {t("aiOverviewText")}
        </p>
      </section>
  
      <section>
        <h2 className="text-2xl font-semibold text-primary mb-4">2. {t("aiPurposeLimitations")}</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          {t("aiPurposeText")}
        </p>
        <p className="text-gray-700 leading-relaxed">
          {t("aiLimitationsText")}
        </p>
      </section>
  
      <section>
        <h2 className="text-2xl font-semibold text-primary mb-4">3. {t("aiDisclaimerLiability")}</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          {t("aiDisclaimerLiabilityText1")}
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          {t("aiDisclaimerLiabilityText2")}
        </p>
        <p className="text-gray-700 leading-relaxed">
          {t("aiDisclaimerLiabilityText3")}
        </p>
      </section>
  
      <section>
        <h2 className="text-2xl font-semibold text-primary mb-4">4. {t("aiDataProcessing")}</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          {t("aiDataProcessingText1")}
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          {t("aiDataProcessingText2")}
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          {t("aiDataProcessingText3")}
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          {t("aiDataProcessingText4")}
        </p>
        <p className="text-gray-700 leading-relaxed">
          {t("aiDataProcessingText5")}
        </p>
      </section>
  
      <section>
        <h2 className="text-2xl font-semibold text-primary mb-4">5. {t("aiUserResponsibility")}</h2>
        <p className="text-gray-700 leading-relaxed">
          {t("aiUserResponsibilityText")}
        </p>
      </section>
  
      <section>
        <h2 className="text-2xl font-semibold text-primary mb-4">6. {t("aiPolicyUpdates")}</h2>
        <p className="text-gray-700 leading-relaxed">
          {t("aiPolicyUpdatesText")}
        </p>
      </section>
  
      <section>
        <h2 className="text-2xl font-semibold text-primary mb-4">7. {t("contactInformation")}</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          {t("aiContactText")}
        </p>
        <div className="bg-gray-50 p-6 rounded-lg">
          <p className="text-gray-700 mb-2">
            <strong>{t("companyName")}</strong>
          </p>
          <p className="text-gray-700 mb-2">
            <strong>Address:</strong> {t("companyAddress")}
          </p>
          <p className="text-gray-700 mb-2">
            <strong>Email:</strong> <a href={`mailto:${t("companyEmail")}`} className="text-primary hover:underline">{t("companyEmail")}</a>
          </p>
          <p className="text-gray-700 mb-0">
            <strong>Phone:</strong> {t("companyPhone")}
          </p>
        </div>
      </section>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case "privacy":
        return <PrivacyContent />;
      case "cookies":
        return <CookieContent />;
      case "eula":
        return <EulaContent />;
      case "terms":
        return <TermsContent />;
      case "ai":
        return <AIPolicyContent />; 
      default:
        return <PrivacyContent />;
    }
  };

  return (
    <div className="min-h-screen">
      <Helmet>
        <title>Privacy Policy, Terms & Conditions - NordSafe EHS</title>
        <meta name="description" content="Read NordSafe EHS privacy policy, cookie policy, EULA, and terms of service. Learn how we protect your data and your rights under GDPR." />
        <link rel="canonical" href="https://nordsafe.lovable.app/privacy-policy" />
      </Helmet>
      <Header />
      <main className="pt-16">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">
                {t("privacyPolicyTitle")}
              </h1>
              <p className="text-lg text-gray-600">
                {t("privacyPolicySubtitle")}
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg mb-8">
              <p className="text-sm text-gray-600 mb-0">
                <strong>Last updated:</strong> 22 November 2025 - version 1
              </p>
            </div>

            {/* Tabs */}
            <div className="flex flex-wrap gap-2 mb-8 border-b">
              {tabs.map((tab) => (
                <Button
                  key={tab.id}
                  variant={activeTab === tab.id ? "default" : "ghost"}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-6 py-3 rounded-t-lg rounded-b-none ${activeTab === tab.id
                    ? "bg-primary text-white border-b-2 border-primary"
                    : "text-gray-600 hover:text-primary"
                    }`}
                >
                  {tab.label}
                </Button>
              ))}
            </div>

            {/* Content */}
            <div className="prose prose-lg max-w-none">
              {renderContent()}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default PrivacyPolicy;