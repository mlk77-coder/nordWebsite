import { Helmet } from "react-helmet";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import WhyChooseUs from "@/components/WhyChooseUs";
import Services from "@/components/Services";
import About from "@/components/About";
import CoreCapabilities from "@/components/CoreCapabilities";
import PilotAccess from "@/components/PilotAccess";
import PaymentMethods from "@/components/PaymentMethods";
import AppDownload from "@/components/AppDownload";
import ConsultationBooking from "@/components/ConsultationBooking";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "NordSafe EHS",
    "url": "https://nordsafe.lovable.app",
    "logo": "https://nordsafe.lovable.app/nordsafe-logo.png",
    "description": "Professional workplace safety management solutions including EHS consulting, risk assessment, SDS management, and site safety inspection",
    "contactPoint": {
      "@type": "ContactPoint",
      "contactType": "Customer Service",
      "email": "info@nordsafe-ehs.com"
    },
    "sameAs": [
      "https://www.facebook.com/NordSafeEHS"
    ]
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "NordSafe EHS",
    "url": "https://nordsafe.lovable.app",
    "potentialAction": {
      "@type": "SearchAction",
      "target": "https://nordsafe.lovable.app/search?q={search_term_string}",
      "query-input": "required name=search_term_string"
    }
  };

  return (
    <div className="min-h-screen">
      <Helmet>
        <link rel="canonical" href="https://nordsafe.lovable.app/" />
        <script type="application/ld+json">
          {JSON.stringify(organizationSchema)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(websiteSchema)}
        </script>
      </Helmet>
      <Header />
      <main>
        <Hero />
        <Services />
        <CoreCapabilities />
        <PilotAccess />
        <AppDownload />
        <About />
        <WhyChooseUs />
        <ConsultationBooking />
        <FAQ />
        <PaymentMethods />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
