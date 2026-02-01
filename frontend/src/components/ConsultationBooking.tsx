import { useState, useRef, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Calendar,
  Clock,
  CheckCircle,
  Users,
  Building,
  Shield,
  Phone,
  Mail,
  MapPin,
  FileText,
  ChevronDown,
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useToast } from "@/hooks/use-toast";

//
interface CustomSelectProps {
  value: string;
  onValueChange: (value: string) => void;
  placeholder: string;
  disabled?: boolean;
  options: { value: string; label: string }[];
}

const TIME_SLOTS = [
  { start: "09:00", end: "09:30" },
  { start: "09:30", end: "10:00" },
  { start: "10:00", end: "10:30" },
  { start: "10:30", end: "11:00" },

  { start: "12:00", end: "12:30" },
  { start: "12:30", end: "13:00" },
  { start: "13:00", end: "13:30" },
  { start: "13:30", end: "14:00" },
];
const isWeekend = (dateStr: string) => {
  const d = new Date(dateStr);
  return d.getDay() === 0 || d.getDay() === 6;
};
const CustomSelect = ({
  value,
  onValueChange,
  placeholder,
  disabled = false,
  options,
}: CustomSelectProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const selectedOption = options.find((opt) => opt.value === value);

  return (
    <div className="relative w-full" ref={dropdownRef}>
      <button
        type="button"
        className={`flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${
          !selectedOption ? "text-muted-foreground" : "text-foreground"
        }`}
        onClick={() => !disabled && setIsOpen(!isOpen)}
        disabled={disabled}
      >
        <span>{selectedOption ? selectedOption.label : placeholder}</span>
        <ChevronDown
          className={`h-4 w-4 opacity-50 transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 right-0 z-50 mt-1 bg-popover text-popover-foreground rounded-md border shadow-md animate-in fade-in-0 zoom-in-95">
          <div className="p-1 max-h-60 overflow-auto">
            {options.map((option) => (
              <button
                key={option.value}
                type="button"
                className={`relative flex w-full cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground ${
                  value === option.value
                    ? "bg-accent text-accent-foreground"
                    : ""
                }`}
                onClick={() => {
                  onValueChange(option.value);
                  setIsOpen(false);
                }}
              >
                <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
                  {value === option.value && (
                    <div className="h-2 w-2 rounded-full bg-accent-foreground" />
                  )}
                </span>
                <span className="flex-1 text-left">{option.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

//

const LARAVEL_API_URL =
  import.meta.env.VITE_LARAVEL_API_URL ||
  "https://backend.nordsafe-ehs.com/api";

const ConsultationBooking = () => {
  const { t, language } = useLanguage();
  const { toast } = useToast();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    service_type: "",
    message: "",
  });

  const services = [
    {
      value: "Site Safety inspection & Incident Investigations",
      label: t("riskAssessment"),
      icon: Shield,
      description: t("riskAssessmentDesc"),
    },
    {
      value: "SDS Management",
      label: t("safetyTraining"),
      icon: FileText,
      description: t("safetyTrainingDesc"),
    },
    {
      value: "Site Entrance & Pre Task Safety",
      label: t("siteEntrancePreTask"),
      icon: CheckCircle,
      description: t("siteEntrancePreTaskDesc"),
    },
  ];

  const [selectedDate, setSelectedDate] = useState("");
  const [selectedSlot, setSelectedSlot] = useState<{
    start: string;
    end: string;
  } | null>(null);
  


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedDate || !selectedSlot) {
      toast({
        title: t("formError"),
        description: "Please select a date and time",
        variant: "destructive",
      });
      return;
    }

    if (
      !formData.name ||
      !formData.email ||
      !formData.company ||
      !formData.service_type
    ) {
      toast({
        title: t("formError"),
        description: t("fillRequiredFields"),
        variant: "destructive",
      });
      return;
    }

    ////////////
    setIsLoading(true);

    try {
      const response = await fetch(`${LARAVEL_API_URL}/contact-form`, {
        method: "POST",

        headers: {
          "Content-Type": "application/json",

          Accept: "application/json",

          "X-CSRF-TOKEN":
            document
              .querySelector('meta[name="csrf-token"]')
              ?.getAttribute("content") || "",
        },

        body: JSON.stringify({
          ...formData,
          language: language,
          date: selectedDate,
          start_time: selectedSlot?.start,
          end_time: selectedSlot?.end,
        }),
      });

      const result = await response.json();

      if (response.ok) {
        setIsSubmitted(true);

        toast({
          title: t("consultationRequested"),

          description: t("consultationRequestedDesc"),
        });

        // Reset form

        setFormData({
          name: "",

          email: "",

          company: "",

          phone: "",

          service_type: "",

          message: "",
        });
      } else {
        toast({
          title: t("submissionError"),
          description: result.message || "Booking failed",
          variant: "destructive",
        });
        return;
      }
    } catch (error) {
      console.error("Error submitting form:", error);

      toast({
        title: t("submissionError"),

        description: t("submissionErrorDesc"),

        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }

    //////////
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  if (isSubmitted) {
    return (
      <section
        id="get-started"
        className="py-20 bg-gradient-to-br from-navy-dark to-navy"
      >
        <div className="container">
          <div className="max-w-2xl mx-auto text-center">
            <Card className="border-0 shadow-xl">
              <CardContent className="pt-12 pb-12">
                <div className="text-center">
                  <div className="mx-auto w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mb-6">
                    <CheckCircle className="h-8 w-8 text-accent" />
                  </div>
                  <h3 className="text-2xl font-bold text-primary mb-4">
                    {t("requestSubmitted")}
                  </h3>
                  <p className="text-muted-foreground mb-6">
                    {t("requestSubmittedDesc")}
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button onClick={() => setIsSubmitted(false)}>
                      {t("submitAnother")}
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => (window.location.href = "#home")}
                    >
                      {t("backToHome")}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="get-started"
      className="py-20 bg-gradient-to-br from-navy-dark to-navy"
    >
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            {t("getStartedTitle")}
          </h2>
          <p className="text-lg text-white/90 max-w-3xl mx-auto">
            {t("getStartedDescription")}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Service Selection */}
          <div className="lg:col-span-2">
            <Card className="border-0 shadow-xl">
              <CardHeader>
                <CardTitle className="text-xl flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  {t("bookConsultation")}
                  
                </CardTitle>
                {t("consultaation_note")}

              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Personal Information */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name">{t("fullName")} *</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) =>
                          handleInputChange("name", e.target.value)
                        }
                        placeholder={t("enterFullName")}
                        required
                        disabled={isLoading}
                      />
                    </div>
                    <div>
                      <Label htmlFor="email">{t("email")} *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) =>
                          handleInputChange("email", e.target.value)
                        }
                        placeholder={t("enterEmail")}
                        required
                        disabled={isLoading}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="company">{t("company")} *</Label>
                      <Input
                        id="company"
                        value={formData.company}
                        onChange={(e) =>
                          handleInputChange("company", e.target.value)
                        }
                        placeholder={t("enterCompany")}
                        required
                        disabled={isLoading}
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone">{t("phone")}</Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) =>
                          handleInputChange("phone", e.target.value)
                        }
                        placeholder={t("enterPhone")}
                        disabled={isLoading}
                      />
                    </div>
                  </div>

                  {/* Service Type */}
                  <div>
                    <Label>{t("serviceType")} *</Label>
                    <CustomSelect
                      value={formData.service_type}
                      onValueChange={(value) =>
                        handleInputChange("service_type", value)
                      }
                      placeholder={t("selectService")}
                      disabled={isLoading}
                      options={services.map((service) => ({
                        value: service.value,
                        label: service.label,
                      }))}
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <Label htmlFor="message">{t("additionalInfo")}</Label>
                    <Textarea
                      id="message"
                      value={formData.message}
                      onChange={(e) =>
                        handleInputChange("message", e.target.value)
                      }
                      placeholder={t("describeChallenges")}
                      rows={4}
                      disabled={isLoading}
                    />
                  </div>


                  {/* Date */}
                  <div>
                    <Label>Select date *</Label>
                    <Input
                      type="date"
                      value={selectedDate}
                      onChange={(e) => {
                        const value = e.target.value;
                        if (isWeekend(value)) {
                          toast({
                            title: "Unavailable",
                            description: "Weekends are not available",
                            variant: "destructive",
                          });
                          return;
                        }
                        setSelectedDate(value);
                      }}
                      required
                    />
                  </div>

                  {/* Time slots */}
                  <div>
                    <Label>Select time *</Label>
                    <div className="grid grid-cols-2 gap-2">
                      {TIME_SLOTS.map((slot) => (
                        <Button
                          key={slot.start}
                          type="button"
                          variant={selectedSlot?.start === slot.start ? "default" : "outline"}
                          onClick={() => setSelectedSlot(slot)}
                        >
                          {slot.start} – {slot.end}
                        </Button>
                      ))}
                    </div>
                  </div>




                  <Button
                    type="submit"
                    className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
                    disabled={isLoading}
                  >
                    {isLoading ? t("submitting") : t("requestConsultation")}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Services Overview & Contact */}
          <div className="space-y-6">
            {/* Services Overview */}
            <Card className="border-0 shadow-xl">
              <CardHeader>
                <CardTitle className="text-lg">{t("ourServices")}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {services.map((service) => (
                  <div
                    key={service.value}
                    className="flex items-start gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <service.icon className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-sm">{service.label}</h4>
                      <p className="text-xs text-muted-foreground mt-1">
                        {service.description}
                      </p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Quick Contact */}
            <Card className="border-0 shadow-xl">
              <CardHeader>
                <CardTitle className="text-lg">{t("quickContact")}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-accent" />
                  <span className="text-sm">+47 477 39 298</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-accent" />
                  {/* <span className="text-sm">info@nordsafe-ehs.com</span> */}
                  <span className="text-sm">
                    {language === "en" || language === "de"
                      ? "info@nordsafe-ehs.com"
                      : "info@nordsafe-ehs.no"}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="h-4 w-4 text-accent" />
                  <span className="text-sm">Oslo, Norway</span>
                </div>
                <div className="pt-2">
                  <Badge variant="secondary" className="text-xs">
                    <Clock className="h-3 w-3 mr-1" />
                    {t("responseTimeBusinessHours")}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ConsultationBooking;
