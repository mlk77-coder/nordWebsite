import React from "react";
import { createPortal } from "react-dom";
import { useState, useEffect } from "react";
import { Check, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAnalytics } from "@/hooks/useAnalytics";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useLanguage } from "@/contexts/LanguageContext";

interface PricingPlan {
  id: string;
  name: string;
  currency_code: string;
  price: number | string;
  period: string;
  description: string;
  features: string[];
  is_popular: boolean;
}

interface Setting {
  key: string;
  value: string;
}

const API_BASE_URL = import.meta.env.VITE_LARAVEL_API_URL || "http://localhost:8000/api";

class LaravelApiService {
  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`;
    const config = {
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      if (!response.ok)
        throw new Error(`HTTP error! status: ${response.status}`);
      return await response.json();
    } catch (error) {
      console.error("API request failed:", error);
      throw error;
    }
  }

  async getSettings(): Promise<Setting[]> {
    const response = await this.request<{ data: Setting[] }>("/settings");
    return response.data;
  }

  async getActivePricingPlans(): Promise<PricingPlan[]> {
    const response = await this.request<{ data: PricingPlan[] }>(
      "/pricing-plans/active"
    );
    return response.data;
  }

  async getExchangeRates(): Promise<Record<string, number>> {
    const response = await this.request<{ data: Setting[] }>(
      "/settings/exchange-rates"
    );
    const rates: Record<string, number> = {};
    response.data.forEach((setting) => {
      // Extract currency code from key like "exchange_rate_nok_aed"
      const currencyMatch = setting.key.match(/exchange_rate_nok_([a-z]+)/);
      if (currencyMatch) {
        const currencyCode = currencyMatch[1].toUpperCase();
        rates[currencyCode] = parseFloat(setting.value);
      }
    });
    return rates;
  }
}

const laravelApiService = new LaravelApiService();

const safeJsonParse = (str: any): string[] => {
  try {
    return typeof str === "string" ? JSON.parse(str) : str;
  } catch {
    console.warn("Invalid JSON for features:", str);
    return [];
  }
};

interface BasePricesNOK {
  nordshield: number;
  nordguardian: number;
  nordtitan: number;
}

// Function to get registration URL based on plan name

const getRegistrationUrl = (planName: string): string => {
  const baseUrl = "https://app.nordsafe-ehs.com/auth/register";

  // Convert plan name to lowercase for case-insensitive matching

  const normalizedPlanName = planName.toLowerCase();

  if (normalizedPlanName.includes("nordshield")) {
    return `${baseUrl}&planid=1`;
  } else if (normalizedPlanName.includes("nordguardian")) {
    return `${baseUrl}&planid=2`;
  } else if (normalizedPlanName.includes("nordtitan")) {
    return `${baseUrl}&planid=3`;
  }
  // Default fallback

  return baseUrl;
};

const CustomSelect = ({
  value,
  onValueChange,
  placeholder,
  disabled = false,
  options,
}: {
  value: string;
  onValueChange: (v: string) => void;
  placeholder: string;
  disabled?: boolean;
  options: { value: string; label: string }[];
}) => {
  const [open, setOpen] = useState(false);
  const triggerRef = React.useRef<HTMLButtonElement>(null);
  const [coords, setCoords] = useState<{
    left: number;
    top: number;
    width: number;
    height: number;
  } | null>(null);

  // Compute trigger position when opening
  useEffect(() => {
    if (open && triggerRef.current) {
      const r = triggerRef.current.getBoundingClientRect();
      setCoords({ left: r.left, top: r.top, width: r.width, height: r.height });
    }
  }, [open]);

  // Close on outside click + Escape
  useEffect(() => {
    if (!open) return;

    const onPointerDown = (e: PointerEvent) => {
      const panel = document.getElementById("currency-select-panel");
      const target = e.target as Node;
      if (
        triggerRef.current &&
        !triggerRef.current.contains(target) &&
        panel &&
        !panel.contains(target)
      ) {
        setOpen(false);
      }
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    // Optional: keep aligned on scroll/resize while open
    const recompute = () => {
      if (triggerRef.current) {
        const r = triggerRef.current.getBoundingClientRect();
        setCoords({
          left: r.left,
          top: r.top,
          width: r.width,
          height: r.height,
        });
      }
    };

    window.addEventListener("pointerdown", onPointerDown, true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("scroll", recompute, true);
    window.addEventListener("resize", recompute);

    return () => {
      window.removeEventListener("pointerdown", onPointerDown, true);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", recompute, true);
      window.removeEventListener("resize", recompute);
    };
  }, [open]);

  const label = options.find((o) => o.value === value)?.label || placeholder;

  return (
    <div className="relative w-full">
      <button
        ref={triggerRef}
        type="button"
        disabled={disabled}
        onClick={() => setOpen((o) => !o)}
        className={`flex w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent ${
          disabled ? "opacity-50 cursor-not-allowed" : ""
        }`}
      >
        <span>{label}</span>
        <ChevronDown
          className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open &&
        coords &&
        createPortal(
          <div
            id="currency-select-panel"
            role="listbox"
            className="z-[9999] rounded-md border bg-popover text-popover-foreground shadow-md"
            style={{
              position: "fixed",
              left: coords.left,
              top: coords.top + coords.height + 4, // small gap under trigger
              width: coords.width,
              maxHeight: 240,
              overflowY: "auto",
            }}
          >
            {options.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => {
                  onValueChange(opt.value);
                  setOpen(false);
                }}
                className={`block w-full text-left px-3 py-2 text-sm hover:bg-accent hover:text-accent-foreground ${
                  value === opt.value ? "bg-accent/30" : ""
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>,
          document.body
        )}
    </div>
  );
};

const Pricing = () => {
  const { currency, setCurrency, t } = useLanguage();
  const { trackGetStartedClick } = useAnalytics();

  const [isOfferActive, setIsOfferActive] = useState(false);
  const [offerPercentage, setOfferPercentage] = useState(0);
  const [offerDuration, setOfferDuration] = useState(0);
  const [pricingPlans, setPricingPlans] = useState<PricingPlan[]>([]);
  const [exchangeRates, setExchangeRates] = useState<Record<string, number>>(
    {}
  );
  const [basePricesNOK, setBasePricesNOK] = useState<BasePricesNOK>({
    nordshield: 0,
    nordguardian: 0,
    nordtitan: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const currencies = [
    { code: "NOK", symbol: "kr", name: "Norwegian Krone" },
    { code: "USD", symbol: "$", name: "US Dollar" },
    { code: "EUR", symbol: "€", name: "Euro" },
    { code: "AED", symbol: "د.إ", name: "UAE Dirham" },
    { code: "SEK", symbol: "kr", name: "Swedish Krona" },
    { code: "DKK", symbol: "kr", name: "Danish Krone" },
  ];

  const getCurrentCurrency = () =>
    currencies.find((c) => c.code === currency) || currencies[0];

  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);

      const [settings, plans, rates] = await Promise.all([
        laravelApiService.getSettings(),
        laravelApiService.getActivePricingPlans(),
        laravelApiService.getExchangeRates(),
      ]);

      // Process settings for offer information
      settings.forEach((setting) => {
        switch (setting.key) {
          case "offer_active":
            setIsOfferActive(setting.value === "true" || setting.value === "1");
            break;
          case "offer_percentage":
            setOfferPercentage(parseInt(setting.value) || 0);
            break;
          case "offer_duration":
            setOfferDuration(parseInt(setting.value) || 0);
            break;
        }
      });

      // Extract base NOK prices from pricing_plans
      const basePrices: BasePricesNOK = {
        nordshield: 0,
        nordguardian: 0,
        nordtitan: 0,
      };

      plans.forEach((plan) => {
        if (plan.currency_code === "NOK") {
          const planKey = plan.name.toLowerCase() as keyof BasePricesNOK;
          const price =
            typeof plan.price === "string"
              ? parseFloat(plan.price)
              : plan.price;
          basePrices[planKey] = price;
        }
      });

      setBasePricesNOK(basePrices);
      setPricingPlans(
        plans.map((plan) => ({
          ...plan,
          features: safeJsonParse(plan.features),
        }))
      );
      setExchangeRates(rates);

      // Log loaded data for debugging
      console.log("Loaded base prices from pricing_plans:", basePrices);
      console.log("Loaded exchange rates:", rates);
      console.log("Loaded pricing plans:", plans);
    } catch (err) {
      console.error("Error loading data from Laravel:", err);
      console.log("Using fallback pricing data");
      
      // Fallback data when API is unavailable
      setBasePricesNOK({
        nordshield: 99,
        nordguardian: 299,
        nordtitan: 499,
      });
      
      setExchangeRates({
        USD: 0.091,
        EUR: 0.085,
        AED: 0.33,
        SEK: 0.95,
        DKK: 0.63,
      });
      
      setIsOfferActive(false);
      setOfferPercentage(0);
      setOfferDuration(0);
      
      // Don't set error, just use fallback data
      setError(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const calculatePrice = (
    planName: string,
    selectedCurrency: string
  ): number => {
    const planKey = planName.toLowerCase() as keyof BasePricesNOK;

    // For NOK, use the base price directly from pricing_plans
    if (selectedCurrency === "NOK") {
      return basePricesNOK[planKey] || 0;
    }

    // For other currencies, calculate from NOK base price using exchange rates
    const basePriceNOK = basePricesNOK[planKey];
    const rate = exchangeRates[selectedCurrency];

    console.log(`Calculating ${planKey} price:`, {
      basePriceNOK,
      selectedCurrency,
      rate,
      calculated: basePriceNOK && rate ? basePriceNOK * rate : "N/A",
    });

    if (rate && basePriceNOK) {
      return basePriceNOK * rate;
    }

    // Fallback: if exchange rate not available, try to find a plan in the selected currency
    const fallbackPlan = pricingPlans.find(
      (plan) =>
        plan.name.toLowerCase() === planKey &&
        plan.currency_code === selectedCurrency
    );

    if (fallbackPlan) {
      return typeof fallbackPlan.price === "string"
        ? parseFloat(fallbackPlan.price)
        : fallbackPlan.price;
    }

    // Final fallback: use USD prices from database
    const usdPlan = pricingPlans.find(
      (plan) =>
        plan.name.toLowerCase() === planKey && plan.currency_code === "USD"
    );

    return usdPlan
      ? typeof usdPlan.price === "string"
        ? parseFloat(usdPlan.price)
        : usdPlan.price
      : 0;
  };

  const formatPrice = (amount: number): string => {
    const curr = getCurrentCurrency();
    let finalAmount = amount;

    if (isOfferActive && offerPercentage > 0) {
      finalAmount =
        Math.round(amount * (1 - offerPercentage / 100) * 100) / 100;
    }

    // Format based on currency
    if (curr.code === "NOK") {
      return `${curr.symbol} ${Math.round(finalAmount)}`;
    } else {
      return `${curr.symbol} ${finalAmount.toFixed(2)}`;
    }
  };

  const getPlansForDisplay = () => {
    const planDefinitions = [
      {
        key: "nordshield",
        name: "NordShield",
        descriptionKey: "nordshieldDescription",
        popular: false,
      },
      {
        key: "nordguardian",
        name: "NordGuardian",
        descriptionKey: "nordguardianDescription",
        popular: true,
      },
      {
        key: "nordtitan",
        name: "NordTitan",
        descriptionKey: "nordtitanDescription",
        popular: false,
      },
    ];

    return planDefinitions.map((planDef) => {
      const price = calculatePrice(planDef.key, currency);

      // Get features from language context and split by &&&
      const featuresKey = `${planDef.key}Features`;
      console.log("featureKey = ", featuresKey);
      const featuresText = t(featuresKey) || "";
      const features = featuresText
        .split("&&&")
        .map((feature) => feature.trim())
        .filter(Boolean);

      // Get description from language file using the descriptionKey
      const description = t(planDef.descriptionKey);

      // Find NOK plan for this type to get description
      const dbPlan =
        pricingPlans.find(
          (plan) =>
            plan.name.toLowerCase() === planDef.key &&
            plan.currency_code === "NOK"
        ) ||
        pricingPlans.find((plan) => plan.name.toLowerCase() === planDef.key);

      return {
        name: planDef.name,
        originalPrice: price,
        price: formatPrice(price),
        period: `/${t("month")}`,
        description: description,
        features: features,
        popular: dbPlan?.is_popular ?? planDef.popular,
        registrationUrl: getRegistrationUrl(planDef.name),
      };
    });
  };

  const plans = getPlansForDisplay();

  if (loading) {
    return (
      <section id="pricing" className="py-20">
        <div className="container text-center">
          <p>Loading pricing plans...</p>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section id="pricing" className="py-20">
        <div className="container text-center">
          <p className="text-red-500">{error}</p>
          <Button onClick={loadData} className="mt-4">
            Retry
          </Button>
        </div>
      </section>
    );
  }

  return (
    <section id="pricing" className="py-20">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            {t("packagesPlans")}
          </h2>

          {/* {isOfferActive && offerPercentage > 0 && offerDuration > 0 && (
            <p className="text-lg text-green-600 font-semibold max-w-2xl mx-auto mb-6">
              {t("limitedTime")} {offerPercentage}% {t("off")} {offerDuration} {t("miss")}
            </p>
          )} */}

          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-6">
            {t("choosePlan")}
          </p>

          {/* Book Consultation Button */}
          <div className="flex justify-center mb-4">
            <Button
              size="lg"
              className="bg-accent hover:bg-accent/90 text-white px-8 py-6 text-lg font-semibold shadow-xl"
              onClick={(e) => {
                e.preventDefault();
                console.log('Button clicked - searching for consultation section');
                const consultationSection = document.getElementById('get-started');
                console.log('Consultation section found:', consultationSection);
                if (consultationSection) {
                  consultationSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                } else {
                  // Fallback: try to navigate using anchor
                  window.location.hash = '#get-started';
                }
              }}
            >
              Book Your Free Consultation
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <Card
              key={index}
              className={`relative flex flex-col h-full ${
                plan.popular ? "border-accent border-2 shadow-xl" : "shadow-lg"
              } hover:shadow-xl transition-shadow duration-300`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-accent text-white px-4 py-2 rounded-full text-sm font-medium">
                    {t("mostPopular")}
                  </span>
                </div>
              )}

              <CardHeader className="text-center pb-8">
                <CardTitle className="text-xl font-bold text-primary mb-2">
                  {plan.name}
                </CardTitle>
                {/* Price hidden as requested */}
                <div className="mb-4 invisible">
                  {isOfferActive && (
                    <span className="text-lg text-muted-foreground line-through mr-2">
                      {getCurrentCurrency().symbol}{" "}
                      {currency === "NOK"
                        ? Math.round(plan.originalPrice as number)
                        : (plan.originalPrice as number).toFixed(2)}
                    </span>
                  )}
                  <span className="text-3xl font-bold text-primary">
                    {plan.price}
                  </span>
                  <span className="text-muted-foreground">{plan.period}</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  {plan.description}
                </p>
              </CardHeader>

              <CardContent className="flex flex-col flex-grow space-y-4">
                <ul className="space-y-3 flex-grow">
                  {plan.features.map((feature, featureIndex) => (
                    <li
                      key={featureIndex}
                      className="flex items-start space-x-3"
                    >
                      <Check className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-muted-foreground">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <Button
                  className={`w-full mt-8 ${
                    plan.popular ? "bg-accent hover:bg-accent/90" : ""
                  }`}
                  variant={plan.popular ? "default" : "outline"}
                  onClick={() => {
                    trackGetStartedClick();
                    window.location.href = plan.registrationUrl;
                  }}
                >
                  {t("heroGetStarted")}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
