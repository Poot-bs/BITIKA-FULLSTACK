"use client";

import SectionTitle from "../Common/SectionTitle";
import SingleFeature from "./SingleFeature";
import featuresData from "./featuresData";
import { useTranslation } from "@/i18n/TranslationProvider";

const Features = () => {
  const { t } = useTranslation();
  return (
    <section className="pb-8 pt-20 dark:bg-dark lg:pb-[70px] lg:pt-[120px]">
      <div className="container">
        <SectionTitle
          subtitle={t("features.subtitle", "Our Services")}
          title={t("features.title", "Digital Solutions That Drive Success")}
          paragraph={t(
            "features.paragraph",
            "At Bitika, we deliver comprehensive digital solutions designed to elevate your business. From software licensing to creative services, we provide the tools and expertise you need to thrive in the digital landscape."
          )}
        />

        <div className="-mx-4 mt-12 flex flex-wrap lg:mt-20">
          {featuresData.map((feature, i) => (
            <SingleFeature key={i} feature={feature} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
