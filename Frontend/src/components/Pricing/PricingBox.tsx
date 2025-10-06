import axios from "axios";
import React from "react";
import OfferList from "./OfferList";
import { Price } from "@/types/price";
import { useTranslation } from "@/i18n/TranslationProvider";

const PricingBox = ({ product }: { product: Price }) => {
  // POST request
  const handleSubscription = async (e: any) => {
    e.preventDefault();
    const { data } = await axios.post(
      "/api/payment",
      {
        priceId: product.id,
      },
      {
        headers: {
          "Content-Type": "application/json",
        },
      },
    );
    window.location.assign(data);
  };

  const { t } = useTranslation();

  return (
    <div className="w-full px-4 md:w-1/2 lg:w-1/3">
      <div
        className="relative z-10 mb-10 overflow-hidden rounded-xl bg-white px-8 py-10 shadow-[0px_0px_40px_0px_rgba(0,0,0,0.08)] dark:bg-dark-2 sm:p-12 lg:px-6 lg:py-10 xl:p-14"
        data-wow-delay=".1s"
      >
        {t(`pricing.${product.id}.nickname`) === "Yearly Support" && (
          <p className="absolute right-[-50px] top-[60px] inline-block -rotate-90 rounded-bl-md rounded-tl-md bg-primary px-5 py-2 text-base font-medium text-white">
            {t("pricing.bestValue")}
          </p>
        )}
        <span className="mb-5 block text-xl font-medium text-dark dark:text-white">
          {t(`pricing.${product.id}.nickname`, product.nickname)}
        </span>
        <h2 className="mb-11 text-4xl font-semibold text-dark dark:text-white xl:text-[42px] xl:leading-[1.21]">
          <span className="text-xl font-medium">$ </span>
          <span className="-ml-1 -tracking-[2px]">
            {(product.unit_amount / 100).toLocaleString("en-US", {
              currency: "USD",
            })}
          </span>
          <span className="text-base font-normal text-body-color dark:text-dark-6">
            {" "}
            {product.nickname === "Monthly Support"
              ? t("pricing.period.monthly")
              : product.nickname === "Yearly Support"
              ? t("pricing.period.yearly")
              : product.nickname === "Per Problem"
              ? t("pricing.period.problem")
              : t("pricing.period.service")}
          </span>
        </h2>

        <div className="mb-[50px]">
          <h3 className="mb-5 text-lg font-medium text-dark dark:text-white">
            {t("pricing.whatsIncluded")}
          </h3>
          <div className="mb-10">
            {(Array.isArray(t(`pricing.${product.id}.offers`)) ? (t(`pricing.${product.id}.offers`) as string[]) : null)?.length ? (
              (t(`pricing.${product.id}.offers`) as string[]).map((offer, i) => (
                <OfferList key={i} text={offer} />
              ))
            ) : (
              product?.offers.map((offer, i) => (
                <OfferList key={i} text={offer} />
              ))
            )}
          </div>
        </div>
        <div className="w-full">
          <button
            onClick={handleSubscription}
            className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-primary to-primary/80 px-7 py-3 text-center text-base font-semibold text-white shadow-lg transition-all duration-300 hover:from-primary/90 hover:to-primary hover:shadow-xl hover:-translate-y-1"
          >
            {t("pricing.getStarted")}
            <svg
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default PricingBox;
