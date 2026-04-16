import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import nordSafeLogo from "@/assets/nordsafe-logo.png";

const CookieConsent = () => {
  const [showConsent, setShowConsent] = useState(false);
  const [showCookiePolicy, setShowCookiePolicy] = useState(false);
  const [userCountry, setUserCountry] = useState<string>("");

  // Detect user's country using IP geolocation API
  useEffect(() => {
    const detectCountry = async () => {
      try {
        // Check if country is already stored
        const storedCountry = localStorage.getItem("userCountry");
        if (storedCountry) {
          setUserCountry(storedCountry);
          console.log("Country already stored:", storedCountry);
          return;
        }

        console.log("Detecting country from IP...");
        
        // Try primary API: ipapi.co
        try {
          const response = await fetch("https://ipapi.co/json/");
          const data = await response.json();
          
          if (data.country_name) {
            const country = data.country_name;
            const countryCode = data.country_code || "";
            setUserCountry(country);
            localStorage.setItem("userCountry", country);
            localStorage.setItem("userCountryCode", countryCode);
            console.log("Country detected:", country, countryCode);
            return;
          }
        } catch (error) {
          console.log("Primary API failed, trying fallback...", error);
        }

        // Fallback API: ip-api.com
        try {
          const response = await fetch("http://ip-api.com/json/");
          const data = await response.json();
          
          if (data.country) {
            const country = data.country;
            const countryCode = data.countryCode || "";
            setUserCountry(country);
            localStorage.setItem("userCountry", country);
            localStorage.setItem("userCountryCode", countryCode);
            console.log("Country detected (fallback):", country, countryCode);
            return;
          }
        } catch (error) {
          console.log("Fallback API also failed:", error);
        }

        // If both APIs fail, set a default
        console.log("Could not detect country, using default");
        localStorage.setItem("userCountry", "Unknown");
        localStorage.setItem("userCountryCode", "XX");
        
      } catch (error) {
        console.error("Error in country detection:", error);
        localStorage.setItem("userCountry", "Unknown");
        localStorage.setItem("userCountryCode", "XX");
      }
    };

    detectCountry();
  }, []);

  useEffect(() => {
    // Check if user has already made a choice
    const consent = localStorage.getItem("cookieConsent");
    if (!consent) {
      setShowConsent(true);
    }
  }, []);

  // Function to reopen cookie settings
  const reopenCookieSettings = () => {
    setShowConsent(true);
  };

  // Expose function globally so it can be called from anywhere
  useEffect(() => {
    (window as any).reopenCookieSettings = reopenCookieSettings;
    return () => {
      delete (window as any).reopenCookieSettings;
    };
  }, []);

  const handleAccept = () => {
    localStorage.setItem("cookieConsent", "all");
    localStorage.setItem("cookieConsentDate", new Date().toISOString());
    setShowConsent(false);
  };

  const handlePersonalize = () => {
    localStorage.setItem("cookieConsent", "personalized");
    localStorage.setItem("cookieConsentDate", new Date().toISOString());
    setShowConsent(false);
  };

  const handleNecessaryOnly = () => {
    localStorage.setItem("cookieConsent", "necessary");
    localStorage.setItem("cookieConsentDate", new Date().toISOString());
    setShowConsent(false);
  };

  return (
    <>
      {/* Main Cookie Consent Modal */}
      <Dialog open={showConsent} onOpenChange={() => {}}>
        <DialogContent 
          className="max-w-6xl w-[95vw] sm:w-[90vw] p-0 [&>button]:hidden fixed bottom-2 sm:bottom-4 left-2 sm:left-4 right-2 sm:right-auto top-auto translate-x-0 translate-y-0 data-[state=open]:slide-in-from-bottom-4 data-[state=open]:slide-in-from-left-4 max-h-[90vh] overflow-y-auto"
        >
          <DialogHeader className="sr-only">
            <DialogTitle>Cookie Consent</DialogTitle>
          </DialogHeader>
          <div className="p-4 sm:p-6">
            {/* Header with Logo */}
            <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
              <img 
                src={nordSafeLogo} 
                alt="NordSafe EHS" 
                className="h-10 w-10 sm:h-12 sm:w-12 object-contain"
              />
              <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-primary">
                Welcome to our website
              </h2>
            </div>

            {/* Three Options in a Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 sm:gap-4">
              {/* Option 1: Marketing and Advertising */}
              <div className="border rounded-lg p-3 sm:p-4 hover:border-primary transition-colors flex flex-col">
                <h3 className="font-semibold text-sm sm:text-base mb-2">Marketing and Advertising</h3>
                <p className="text-xs sm:text-sm text-muted-foreground mb-3 sm:mb-4 flex-grow leading-relaxed">
                  We do not share data with third parties for advertising. Our websites do not have 
                  integrations that share data with others.
                </p>
                <Button 
                  onClick={handleAccept}
                  className="w-full bg-primary hover:bg-primary/90 text-xs sm:text-sm"
                  size="sm"
                >
                  Accept
                </Button>
              </div>

              {/* Option 2: Personalization */}
              <div className="border rounded-lg p-3 sm:p-4 hover:border-primary transition-colors flex flex-col">
                <h3 className="font-semibold text-sm sm:text-base mb-2">Personalization</h3>
                <p className="text-xs sm:text-sm text-muted-foreground mb-3 sm:mb-4 flex-grow leading-relaxed">
                  We want to personalize the website for you based on cookies, and track activity to 
                  learn and improve our services. Data is not shared with third parties.
                </p>
                <Button 
                  onClick={handlePersonalize}
                  className="w-full text-xs sm:text-sm"
                  variant="outline"
                  size="sm"
                >
                  Accept Personalization
                </Button>
              </div>

              {/* Option 3: Necessary Only */}
              <div className="border rounded-lg p-3 sm:p-4 hover:border-primary transition-colors flex flex-col">
                <h3 className="font-semibold text-sm sm:text-base mb-2">Necessary Cookies Only</h3>
                <p className="text-xs sm:text-sm text-muted-foreground mb-3 sm:mb-4 flex-grow leading-relaxed">
                  Only necessary cookies are stored. The site will not be personalized based on cookies 
                  and we will not use personal data for tracking.
                </p>
                <Button 
                  onClick={handleNecessaryOnly}
                  className="w-full text-xs sm:text-sm"
                  variant="secondary"
                  size="sm"
                >
                  Only Necessary
                </Button>
              </div>
            </div>

            {/* Read More Link */}
            <div className="mt-4 sm:mt-6 pt-3 sm:pt-4 border-t">
              <button
                onClick={() => setShowCookiePolicy(true)}
                className="text-xs sm:text-sm text-primary hover:underline font-medium w-full text-center py-2"
              >
                Read more about our use of cookies
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Cookie Policy Modal */}
      <Dialog open={showCookiePolicy} onOpenChange={setShowCookiePolicy}>
        <DialogContent className="max-w-3xl max-h-[90vh]">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold">Cookie Policy</DialogTitle>
          </DialogHeader>
          
          <ScrollArea className="h-[60vh] pr-4">
            <div className="space-y-6 text-sm">
              {/* 1. Introduction */}
              <section>
                <h3 className="text-lg font-semibold mb-2">1. Introduction</h3>
                <p className="text-muted-foreground">
                  This Cookie Policy explains how NordSafe EHS ("we", "us", or "our") uses cookies and 
                  similar technologies to recognize you when you visit our website at https://nordsafe-ehs.com.
                </p>
              </section>

              {/* 2. What Are Cookies */}
              <section>
                <h3 className="text-lg font-semibold mb-2">2. What Are Cookies?</h3>
                <p className="text-muted-foreground">
                  Cookies are small text files placed on your device to help the site operate efficiently 
                  and personalize your experience. They may also be used for analytics and advertising purposes.
                </p>
              </section>

              {/* 3. Types of Cookies */}
              <section>
                <h3 className="text-lg font-semibold mb-2">3. Types of Cookies We Use</h3>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                  <li><strong>Essential Cookies:</strong> Required for the site to function properly.</li>
                  <li><strong>Functional Cookies:</strong> Enable personalization and preferences.</li>
                  <li><strong>Analytics Cookies:</strong> Help us understand site usage.</li>
                  <li><strong>Marketing Cookies:</strong> Deliver relevant advertisements.</li>
                </ul>
              </section>

              {/* 4. Legal Basis */}
              <section>
                <h3 className="text-lg font-semibold mb-2">4. Legal Basis</h3>
                <p className="text-muted-foreground">
                  Essential cookies are used based on our legitimate interest in providing a functional website. 
                  All other cookies (functional, analytics, marketing) are used only with your explicit consent, 
                  in compliance with GDPR and ePrivacy Directive.
                </p>
              </section>

              {/* 5. How You Can Control Cookies */}
              <section>
                <h3 className="text-lg font-semibold mb-2">5. How You Can Control Cookies</h3>
                <p className="text-muted-foreground mb-2">
                  You can manage your preferences via our Cookie Consent Manager, choosing to accept or reject 
                  categories of cookies. You can also adjust your browser settings to block or delete cookies.
                </p>
                <p className="text-muted-foreground italic">
                  Please note: blocking some cookies may limit the website's functionality.
                </p>
              </section>

              {/* 6. Third-Party Cookies */}
              <section>
                <h3 className="text-lg font-semibold mb-2">6. Third-Party Cookies</h3>
                <p className="text-muted-foreground">
                  Some third-party services (like analytics providers) may set cookies when you interact with 
                  our site. These parties may collect data about your activity across websites.
                </p>
              </section>

              {/* 7. Data Collected */}
              <section>
                <h3 className="text-lg font-semibold mb-2">7. Data Collected</h3>
                <p className="text-muted-foreground mb-2">Cookies may collect:</p>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                  <li>IP address</li>
                  <li>Device type</li>
                  <li>Browser version</li>
                  <li>Pages visited and actions taken</li>
                  <li>Referrer URLs</li>
                </ul>
                <p className="text-muted-foreground mt-2">
                  We do not use cookies to directly identify you.
                </p>
              </section>

              {/* 8. Retention */}
              <section>
                <h3 className="text-lg font-semibold mb-2">8. Retention</h3>
                <p className="text-muted-foreground">
                  Cookies may be session-based (deleted when browser closes) or persistent (stored until 
                  expiration or manual deletion).
                </p>
              </section>

              {/* 9. Updates */}
              <section>
                <h3 className="text-lg font-semibold mb-2">9. Updates</h3>
                <p className="text-muted-foreground">
                  We may update this Cookie Policy from time to time. Check this page regularly for changes.
                </p>
              </section>

              {/* 10. Contact Information */}
              <section>
                <h3 className="text-lg font-semibold mb-2">10. Contact Information</h3>
                <p className="text-muted-foreground mb-2">
                  For any questions regarding this Privacy Policy, please contact:
                </p>
                <div className="text-muted-foreground space-y-1">
                  <p><strong>NordSafe EHS</strong></p>
                  <p>Address: Sagbråtan, 2740 Roa, Norway</p>
                  <p>Email: support@nordsafe-ehs.com</p>
                  <p>Phone: (+47) 477 39 298</p>
                </div>
              </section>
            </div>
          </ScrollArea>

          <div className="flex justify-end mt-4">
            <Button onClick={() => setShowCookiePolicy(false)}>
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default CookieConsent;
