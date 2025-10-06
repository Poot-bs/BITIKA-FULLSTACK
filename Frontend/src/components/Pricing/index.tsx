"use client";
import SectionTitle from "../Common/SectionTitle";
import PricingBox from "./PricingBox";
import { pricingData } from "@/stripe/pricingData";
import { useTranslation } from "@/i18n/TranslationProvider";

const Pricing = () => {
  const { t } = useTranslation();
  return (
    <section
      id="pricing"
      className="relative z-20 overflow-hidden bg-white pb-12 pt-20 dark:bg-dark lg:pb-[90px] lg:pt-[120px]"
    >
      <div className="container">
        <div className="mb-[60px]">
          <SectionTitle
            subtitle={t("pricing.subtitle")}
            title={t("pricing.title")}
            paragraph={t("pricing.paragraph")}
            center
          />
        </div>

        {/* Technical Support Plans */}
        <div className="-mx-4 flex flex-wrap justify-center mb-16">
          {pricingData.filter(product => product.nickname.includes("Support") || product.nickname.includes("Problem")).map((product, i) => (
            <PricingBox key={i} product={product} />
          ))}     
        </div>

        {/* Other Services Section */}
        <div className="mb-[60px]">
          <SectionTitle
            subtitle={t("pricing.additional.subtitle")}
            title={t("pricing.additional.title")}
            paragraph={t("pricing.additional.paragraph")}
            center
          />
        </div>

        <div className="-mx-4 flex flex-wrap justify-center">
          {pricingData.filter(product => !product.nickname.includes("Support") && !product.nickname.includes("Problem")).map((product, i) => (
            <PricingBox key={i} product={product} />
          ))}     
        </div>
      </div>
    </section>
  );
};

export default Pricing;
