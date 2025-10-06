"use client";

import Image from "next/image";
import Link from "next/link";
import { useTranslation } from "@/i18n/TranslationProvider";

const Hero = () => {
  const { t } = useTranslation();
  return (
    <>
      <section
        id="home"
        className="relative overflow-hidden bg-primary pt-[120px] md:pt-[130px] lg:pt-[160px]"
      >
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute left-0 top-0 h-full w-full">
            <svg
              className="h-full w-full"
              viewBox="0 0 100 100"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <pattern
                  id="grid"
                  width="20"
                  height="20"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M 20 0 L 0 0 0 20"
                    fill="none"
                    stroke="white"
                    strokeWidth="0.5"
                  />
                </pattern>
              </defs>
              <rect width="100" height="100" fill="url(#grid)" />
            </svg>
          </div>
        </div>

        <div className="container relative z-10">
          <div className="-mx-4 flex flex-wrap items-center">
            <div className="w-full px-4">
              <div
                className="hero-content wow fadeInUp mx-auto max-w-[780px] text-center"
                data-wow-delay=".2s"
              >
                {/* Main Heading */}
                <h1 className="mb-6 text-3xl font-bold leading-snug text-white sm:text-4xl sm:leading-snug lg:text-5xl lg:leading-[1.2]">
                  {t("home.heroTitle", "Innovative Digital Solutions for Your Business")}
                </h1>
                
                {/* Description */}
                <p className="mx-auto mb-9 max-w-[600px] text-base font-medium text-white sm:text-lg sm:leading-[1.44]">
                  {t(
                    "home.heroDesc",
                    "At Bitika, we specialize in delivering innovative and reliable digital solutions tailored to meet your needs. From software licensing to professional creative services, our priority is serving you with excellence. Join us as we redefine convenience and quality in the digital world."
                  )}
                </p>
                
                {/* Call to Action Buttons */}
                <div className="mb-10 flex flex-wrap items-center justify-center gap-5">
                  <Link
                    href="/products"
                    className="inline-flex items-center justify-center rounded-lg bg-white px-8 py-4 text-center text-base font-semibold text-dark shadow-lg transition-all duration-300 ease-in-out hover:bg-gray-100 hover:shadow-xl hover:-translate-y-1"
                  >
                    <svg
                      className="mr-2 h-5 w-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                      />
                    </svg>
                    {t("home.exploreProducts", "Explore Our Products")}
                  </Link>
                  
                  <Link
                    href="/contact"
                    className="flex items-center gap-3 rounded-lg border-2 border-white/30 bg-white/10 px-8 py-4 text-base font-semibold text-white backdrop-blur-sm transition-all duration-300 ease-in-out hover:bg-white hover:text-dark hover:border-white"
                  >
                    <svg
                      className="h-5 w-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                    {t("home.contactUs", "Contact Us")}
                  </Link>
                </div>

                {/* Trust Indicators */}
                <div className="mb-8">
                  <p className="mb-4 text-center text-sm font-medium text-white/80">
                    {t("home.trustedBy", "Trusted by businesses worldwide")}
                  </p>
                  <div className="flex items-center justify-center gap-8 opacity-60">
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-2 rounded-full bg-white"></div>
                      <span className="text-sm text-white">{t("home.softwareLicensing", "Software Licensing")}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-2 rounded-full bg-white"></div>
                      <span className="text-sm text-white">{t("home.creativeServices", "Creative Services")}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-2 rounded-full bg-white"></div>
                      <span className="text-sm text-white">{t("home.digitalSolutions", "Digital Solutions")}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Hero Image */}
            <div className="w-full px-4">
              <div
                className="wow fadeInUp relative z-10 mx-auto max-w-[845px]"
                data-wow-delay=".25s"
              >
                <div className="mt-16">
                  <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                    <Image
                      src="/images/hero/hero-image.png"
                      alt="Bitika Digital Solutions"
                      className="mx-auto max-w-full"
                      width={845}
                      height={256}
                    />
                    {/* Overlay gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent"></div>
                  </div>
                </div>
                
                {/* Floating Elements */}
                <div className="absolute -left-4 -top-4 z-[-1]">
                  <div className="h-20 w-20 rounded-full bg-white/10 backdrop-blur-sm"></div>
                </div>
                <div className="absolute -right-4 -bottom-4 z-[-1]">
                  <div className="h-16 w-16 rounded-full bg-white/10 backdrop-blur-sm"></div>
                </div>
                <div className="absolute left-1/2 -top-8 z-[-1]">
                  <div className="h-12 w-12 rounded-full bg-white/10 backdrop-blur-sm"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Wave */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden">
          <svg
            className="relative block h-[60px] w-full"
            data-name="Layer 1"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
          >
            <path
              d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.63,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
              className="fill-white"
            ></path>
          </svg>
        </div>
      </section>
    </>
  );
};

export default Hero;
