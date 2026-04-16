import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { usePageVisitTracking, useAnalytics } from "@/hooks/useAnalytics";
import heroImage from "@/assets/hero-construction.jpg";
import { toast } from "sonner";
import {
  useState,
  useEffect,
  useRef,
  useLayoutEffect,
  useCallback,
} from "react";
import { X } from "lucide-react";
import { Copy, Check } from "lucide-react";

const API_BASE_URL = import.meta.env.VITE_LARAVEL_API_URL || "http://localhost:8000/api";

interface OfferTexts {
  limited_time: string;
  off: string;
  miss: string;
}

interface Advertisement {
  id: number;
  advertise_text: string;
  promo_code?: string;
  status: string;
  start_date?: string;
  end_date?: string;
}

interface AnimationSettings {
  marquee_animation_duration: string;
  marquee_animation_enabled: boolean;
}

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
    const response = await fetch(url, config);
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return response.json();
  }

  async getSettings(): Promise<{ key: string; value: string }[]> {
    const response = await this.request<{
      data: { key: string; value: string }[];
    }>("/settings");
    return response.data;
  }

  async getActiveAdvertisements(): Promise<Advertisement[]> {
    const response = await this.request<{ data: Advertisement[] }>(
      "/advertisements/active"
    );
    return response.data;
  }

  async getAnimationSettings(): Promise<AnimationSettings> {
    const response = await this.request<{ data: AnimationSettings }>(
      "/control-styles-animations/settings"
    );
    return response.data;
  }

  async getOfferTexts(): Promise<OfferTexts> {
    try {
      const response = await this.request<any>("/offers/texts");

      if (response.data && response.data.limited_time) {
        return response.data;
      } else if (response.data && response.data.limitedTime) {
        return {
          limited_time: response.data.limitedTime,
          off: response.data.off,
          miss: response.data.miss,
        };
      } else if (response.limited_time) {
        return response;
      } else if (response.limitedTime) {
        return {
          limited_time: response.limitedTime,
          off: response.off,
          miss: response.miss,
        };
      } else {
        console.warn("Unexpected API response structure:", response);
        return {
          limited_time: "Limited Time Offer! Get a whopping ",
          off: "% off for the next ",
          miss: " days! Don't miss out!",
        };
      }
    } catch (err) {
      console.error("Error fetching offer texts:", err);
      return {
        limited_time: "Limited Time Offer! Get a whopping ",
        off: "% off for the next ",
        miss: " days! Don't miss out!",
      };
    }
  }
}

const laravelApiService = new LaravelApiService();
const OFFER_DISMISS_KEY = "nordsafe_offer_dismissed_v1";
const AD_DISMISS_KEY = "nordsafe_ad_dismissed_v1";

const Hero = () => {
  const { t } = useLanguage();
  const { trackGetStartedClick } = useAnalytics();

  const [offerTexts, setOfferTexts] = useState<OfferTexts>({
    limited_time: "Limited Time Offer! Get a whopping ",
    off: "% off for the next ",
    miss: " days! Don't miss out!",
  });

  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const checkScreenSize = () => {
      setIsDesktop(window.innerWidth >= 850);
    };
    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);
    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

  const loadOfferTexts = async () => {
    try {
      const texts = await laravelApiService.getOfferTexts();
      setOfferTexts(texts);
    } catch (err) {
      console.error("Error loading offer texts:", err);
    }
  };

  const [animationSettings, setAnimationSettings] = useState<AnimationSettings>({
    marquee_animation_duration: "14s",
    marquee_animation_enabled: true,
  });

  const loadAnimationSettings = async () => {
    try {
      const settings = await laravelApiService.getAnimationSettings();
      setAnimationSettings(settings);
    } catch (err) {
      console.error("Error loading animation settings:", err);
    }
  };

  const ROTATE_MS = 8000;
  const [copiedPromoCode, setCopiedPromoCode] = useState<string | null>(null);

  const handleCopyPromoCode = async (promoCode: string) => {
    try {
      await navigator.clipboard.writeText(promoCode);
      setCopiedPromoCode(promoCode);
      toast.success(`Copied promo code: ${promoCode}`);
      setTimeout(() => setCopiedPromoCode(null), 2000);
    } catch (err) {
      console.error("Failed to copy promo code:", err);
    }
  };

  usePageVisitTracking("/");

  const [isOfferActive, setIsOfferActive] = useState(false);
  const [offerPercentage, setOfferPercentage] = useState(0);
  const [offerDuration, setOfferDuration] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showOfferBanner, setShowOfferBanner] = useState(true);

  const [advertisements, setAdvertisements] = useState<Advertisement[]>([]);
  const [adLoading, setAdLoading] = useState(true);

  const [topOffset, setTopOffset] = useState(0);
  const offerRef = useRef<HTMLDivElement | null>(null);
  const heroSectionRef = useRef<HTMLElement | null>(null);
  const [isHeroOnScreen, setIsHeroOnScreen] = useState(true);

  const calcTopOffset = useCallback(() => {
    const header = document.querySelector("header") as HTMLElement | null;
    const headerH = header?.offsetHeight ?? 0;
    const bannerH =
      showOfferBanner && isHeroOnScreen && offerRef.current
        ? offerRef.current.offsetHeight
        : 0;
    setTopOffset(headerH + bannerH);
  }, [showOfferBanner, isHeroOnScreen]);

  useLayoutEffect(() => {
    calcTopOffset();
  }, [calcTopOffset, isOfferActive, offerPercentage, offerDuration]);

  useEffect(() => {
    const onResize = () => {
      window.requestAnimationFrame(calcTopOffset);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [calcTopOffset]);

  useEffect(() => {
    if (!heroSectionRef.current || typeof IntersectionObserver === "undefined") {
      setIsHeroOnScreen(true);
      return;
    }
    const el = heroSectionRef.current;
    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        setIsHeroOnScreen(entry.isIntersecting);
      },
      { root: null, threshold: 0.15 }
    );
    io.observe(el);
    return () => io.unobserve(el);
  }, []);

  const loadOfferData = async () => {
    try {
      setLoading(true);
      setError(null);
      const settings = await laravelApiService.getSettings();
      settings.forEach((setting) => {
        switch (setting.key) {
          case "offer_active":
            setIsOfferActive(
              setting.value === "true" || setting.value === "1"
            );
            break;
          case "offer_percentage":
            setOfferPercentage(parseInt(setting.value) || 0);
            break;
          case "offer_duration":
            setOfferDuration(parseInt(setting.value) || 0);
            break;
        }
      });
    } catch (err) {
      console.error("Error loading offer data from Laravel:", err);
      setError("Failed to load offer data");
    } finally {
      setLoading(false);
    }
  };

  const loadAdvertisements = async () => {
    try {
      setAdLoading(true);
      const activeAds = await laravelApiService.getActiveAdvertisements();
      setAdvertisements(activeAds);
    } catch (err) {
      console.error("Error loading advertisements:", err);
    } finally {
      setAdLoading(false);
    }
  };

  useEffect(() => {
    loadOfferData();
    loadAdvertisements();
    loadAnimationSettings();
    loadOfferTexts();
  }, []);

  type Slide = { kind: "offer" } | { kind: "ad"; ad: Advertisement };

  const slides: Slide[] = [
    ...(isOfferActive &&
    offerPercentage > 0 &&
    offerDuration > 0 &&
    showOfferBanner
      ? [{ kind: "offer" } as const]
      : []),
    ...advertisements.map((ad) => ({ kind: "ad", ad } as const)),
  ];

  const hasCarousel = slides.length > 1;

  const handleCloseOffer = () => setShowOfferBanner(false);

  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const [isPaused, setIsPaused] = useState(false);

  const pause = () => setIsPaused(true);
  const resume = () => setIsPaused(false);

  const shouldAnimate =
    animationSettings.marquee_animation_enabled &&
    !prefersReducedMotion &&
    !isDesktop;

  const animationDuration = animationSettings.marquee_animation_duration;

  // Count of real items (offer + real ads)
  const tickerItemCount =
    (isOfferActive && offerPercentage > 0 && offerDuration > 0 ? 1 : 0) +
    advertisements.length;

  const getAdvertisementsWithSpacers = useCallback(() => {
    if (!shouldAnimate || advertisements.length === 0) return advertisements;

    const spacers: Advertisement[] = Array(3)
      .fill(null)
      .map((_, index) => ({
        id: -index - 1,
        advertise_text: "xx",
        status: "active",
        promo_code: undefined,
      }));

    return [...advertisements, ...spacers];
  }, [advertisements, shouldAnimate]);

  const displayAdvertisements = getAdvertisementsWithSpacers();

  return (
    <>
      {showOfferBanner && isHeroOnScreen && slides.length > 0 && (
        <div
          ref={offerRef}
          className="fixed top-16 left-0 right-0 z-40 bg-blue-400/20 backdrop-blur-sm border border-blue-300/30 shadow-md text-white overflow-x-hidden"
          role="region"
          aria-label="Promotional offers"
        >
          <div className="container mx-auto">
            <div className="relative w-full flex flex-row items-center gap-2 px-3 py-2 sm:gap-3 sm:px-4 sm:py-3 min-w-0">
              <div
                className="flex-1 overflow-hidden no-scrollbar"
                onMouseEnter={pause}
                onMouseLeave={resume}
                onTouchStart={pause}
                onTouchEnd={resume}
                onFocus={pause}
                onBlur={resume}
                aria-label="Promotional marquee"
              >
                <div
                  className={`marquee-track gap-2 sm:gap-3 ${
                    isPaused || !shouldAnimate ? "marquee-paused" : ""
                  }`}
                  style={{
                    animationDuration: shouldAnimate ? animationDuration : "0s",
                  }}
                >
                  {/* ORIGINAL ITEMS */}
                  {isOfferActive &&
                    offerPercentage > 0 &&
                    offerDuration > 0 && (
                      <div className="inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg border border-white/20 bg-blue-500/30 leading-tight text-[11px] sm:text-sm uppercase flex-shrink-0">
                        <span
                          className={`inline-block w-2 h-2 rounded-full bg-white ${
                            !shouldAnimate ? "" : "animate-pulse"
                          }`}
                          aria-hidden="true"
                        />
                        <span className="font-semibold">
                          {offerTexts.limited_time} {offerPercentage}%{" "}
                          {offerTexts.off} {offerDuration} {offerTexts.miss}
                        </span>
                      </div>
                    )}

                  {displayAdvertisements.map((ad) => (
                    <div
                    key={`b-${ad.id}`}
                    className={`inline-flex items-center justify-between gap-2 px-3 py-2 rounded-lg border border-white/20 bg-blue-500/30 flex-shrink-0 ${
                      ad.id < 0 ? "invisible" : ""
                    }`}
                    >
                      <span className="text-[11px] sm:text-sm font-medium leading-snug whitespace-nowrap">
                        {ad.advertise_text}
                      </span>
                      {ad.promo_code && (
                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            handleCopyPromoCode(ad.promo_code!);
                          }}
                          className="flex items-center gap-1 text-[10px] sm:text-xs font-semibold px-2 py-1 rounded-md border border-white/20 text-white/90 hover:bg-white/20 transition-colors focus:outline-none focus:ring-2 focus:ring-white/40 whitespace-nowrap"
                          aria-label={`Copy promo code ${ad.promo_code}`}
                        >
                          {t("code") ?? "Code"}: {ad.promo_code}
                          {copiedPromoCode === ad.promo_code ? (
                            <Check className="h-3 w-3" />
                          ) : (
                            <Copy className="h-3 w-3" />
                          )}
                        </button>
                      )}
                    </div>
                  ))}

                  {/* DUPLICATE ITEMS FOR INFINITE LOOP ON MOBILE ONLY */}
                  {shouldAnimate && tickerItemCount > 0 && (
                    <>
                      {isOfferActive &&
                        offerPercentage > 0 &&
                        offerDuration > 0 && (
                          <div className="inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg border border-white/20 bg-blue-500/30 leading-tight text-[11px] sm:text-sm uppercase flex-shrink-0">
                            <span
                              className={`inline-block w-2 h-2 rounded-full bg-white ${
                                !prefersReducedMotion && shouldAnimate
                                  ? "animate-pulse"
                                  : ""
                              }`}
                              aria-hidden="true"
                            />
                            <span className="font-semibold">
                              {offerTexts.limited_time} {offerPercentage}%{" "}
                              {offerTexts.off} {offerDuration}{" "}
                              {offerTexts.miss}
                            </span>
                          </div>
                        )}

                      {displayAdvertisements.map((ad) => (
                        <div
                          key={`dup-b-${ad.id}`}
                          className={`inline-flex items-center justify-between gap-2 px-3 py-2 rounded-lg border border-white/20 bg-blue-500/30 transition-colors focus:outline-none focus:ring-2 focus:ring-white/40 flex-shrink-0 ${
                            ad.id < 0 ? "invisible" : ""
                          }`}
                        >
                          <span className="text-[11px] sm:text-sm font-medium leading-snug whitespace-nowrap">
                            {ad.advertise_text}
                          </span>
                          {ad.promo_code && (
                            <button
                              onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                handleCopyPromoCode(ad.promo_code!);
                              }}
                              className="flex items-center gap-1 text-[10px] sm:text-xs font-semibold px-2 py-1 rounded-md border border-white/20 text-white/90 hover:bg-white/20 transition-colors focus:outline-none focus:ring-2 focus:ring-white/40 whitespace-nowrap"
                              aria-label={`Copy promo code ${ad.promo_code}`}
                            >
                              {t("code") ?? "Code"}: {ad.promo_code}
                              {copiedPromoCode === ad.promo_code ? (
                                <Check className="h-3 w-3" />
                              ) : (
                                <Copy className="h-3 w-3" />
                              )}
                            </button>
                          )}
                        </div>
                      ))}
                    </>
                  )}
                </div>
              </div>

              {/* CLOSE (hidden on mobile) */}
              <button
                onClick={handleCloseOffer}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white/60 hidden sm:inline-flex"
                aria-label="Close banner"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section
        id="home"
        ref={heroSectionRef}
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        style={{ paddingTop: topOffset }}
      >
        <div className="absolute inset-0 z-0">
          <img
            src={heroImage}
            alt="Professional workplace safety management - Construction site with safety equipment and workers following EHS protocols"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-navy-dark/80" />
        </div>

        <div className="relative z-10 container text-center text-white">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 max-w-4xl mx-auto leading-tight">
            {t("heroTitle")}{" "}
            <span className="text-accent">{t("saferFuture")}</span>
          </h1>

          <p className="text-lg md:text-xl mb-8 max-w-3xl mx-auto leading-relaxed opacity-90">
            {t("heroDescription")}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-accent hover:bg-accent/90 text-white px-8"
              onClick={() => {
                trackGetStartedClick();
                window.open(
                  "https://app.nordsafe-ehs.com/auth/login",
                  "_blank"
                );
              }}
            >
              {t("pricingGetStarted")}
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-green-500 text-green-500 hover:bg-accent/90 hover:text-white"
              onClick={() => {
                window.open(
                  "https://app.nordsafe-ehs.com/auth/register",
                  "_blank"
                );
              }}
            >
              {t("RegisterButton")}
            </Button>
          </div>
        </div>

        {!prefersReducedMotion && (
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white animate-bounce">
            <div className="flex flex-col items-center">
              <div className="w-0.5 h-8 bg-white/50 mb-2" />
              <div className="text-xs uppercase tracking-wider">
                {t("scroll")}
              </div>
            </div>
          </div>
        )}
      </section>
    </>
  );
};

export default Hero;
