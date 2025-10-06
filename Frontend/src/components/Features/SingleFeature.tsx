"use client";

import { Feature } from "@/types/feature";
import Link from "next/link";
import { useTranslation } from "@/i18n/TranslationProvider";

const SingleFeature = ({ feature }: { feature: Feature }) => {
  const { icon, title, paragraph, btn, btnLink, titleKey, paragraphKey, btnKey } = feature;
  const { t } = useTranslation();
  return (
    <div className="w-full px-4 md:w-1/2 lg:w-1/4">
      <div className="wow fadeInUp group mb-12" data-wow-delay=".15s">
        {/* Enhanced Icon Container with Gradient */}
        <div className="relative z-10 mb-8 flex h-[80px] w-[80px] items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-primary/80 shadow-lg">
          <span className="absolute left-0 top-0 z-[-1] flex h-[80px] w-[80px] rotate-[25deg] items-center justify-center rounded-2xl bg-gradient-to-br from-primary/30 to-primary/10 duration-300 group-hover:rotate-45 group-hover:scale-110"></span>
          <div className="relative z-10 transition-transform duration-300 group-hover:scale-110">
            {icon}
          </div>
        </div>
        
        {/* Enhanced Title */}
          <h3 className="mb-4 text-xl font-bold text-dark dark:text-white transition-colors duration-300 group-hover:text-primary">
          {titleKey ? t(titleKey, title) : title}
        </h3>
        
        {/* Enhanced Paragraph */}
        <p className="mb-8 text-body-color dark:text-dark-6 lg:mb-11 leading-relaxed">
          {paragraphKey ? t(paragraphKey, paragraph) : paragraph}
        </p>
        
        {/* Enhanced Button with Gradient */}
        <Link
          href={btnLink}
          className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-primary to-primary/80 px-6 py-3 text-base font-semibold text-white shadow-lg transition-all duration-300 hover:from-primary/90 hover:to-primary hover:shadow-xl hover:-translate-y-1"
        >
          {btnKey ? t(btnKey, btn) : btn}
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
        </Link>
      </div>
    </div>
  );
};

export default SingleFeature;
