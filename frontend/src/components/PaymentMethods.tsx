import { useLanguage } from "@/contexts/LanguageContext";
import paymentMethods1 from "@/assets/payment-methods-1.jpg";
import paymentMethods2 from "@/assets/payment-methods-2.jpg";

const PaymentMethods = () => {
  const { t } = useLanguage();

  return (
    <section className="py-16 bg-gray-100">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-6">
            {t("paymentMethodsTitle")}
          </h2>
          <p className="text-muted-foreground max-w-3xl mx-auto mb-8 leading-relaxed">
            {t("paymentMethodsDesc")}
          </p>
        </div>

        <div className="flex flex-col md:flex-row justify-center items-center gap-8 mb-12">
          <div className="flex-1 max-w-2xl">
            <img
              src={paymentMethods1}
              alt="Payment methods including Visa, MasterCard, Apple Pay, Google Pay, Klarna, and Link"
              className="w-full h-auto rounded-lg shadow-lg "
              loading="lazy"
            />
          </div>

        </div>

        <div className="text-center">
          <p className="text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            {t("paymentSecurityNote")}
          </p>
        </div>
      </div>
    </section>
  );
};

export default PaymentMethods;