"use client";

import { Testimonial } from "@/types/testimonial";
import SectionTitle from "../Common/SectionTitle";
import SingleTestimonial from "./SingleTestimonial";
import { useTranslation } from "@/i18n/TranslationProvider";

const testimonialData: Testimonial[] = [
  {
    id: 1,
    name: "Sarah Johnson",
    designation: "CEO @ TechStart Solutions",
    content: "",
    image: "",
    star: 5,
  },
  {
    id: 2,
    name: "Michael Chen",
    designation: "CTO @ Digital Innovations Inc",
    content: "",
    image: "",
    star: 5,
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    designation: "Founder @ Creative Agency Pro",
    content: "",
    image: "",
    star: 5,
  },
];

const Testimonials = () => {
  const { t } = useTranslation();

  return (
    <section className="bg-gray-1 py-20 dark:bg-dark-2 md:py-[120px]">
      <div className="container px-4">
        <SectionTitle
          subtitle={t("testimonials.subtitle", "Testimonials")}
          title={t("testimonials.title", "What Our Clients Say")}
          paragraph={t(
            "testimonials.paragraph",
            "Discover how Bitika has transformed businesses with our innovative digital solutions. Our clients share their success stories and the impact we've made on their digital transformation journey.",
          )}
          width="640px"
          center
        />

        <div className="mt-[60px] flex flex-wrap lg:mt-20 gap-y-8">
          {testimonialData.map((testimonial, i) => {
            const content = t(`testimonials.items.q${testimonial.id}.content`);
            const name = t(`testimonials.items.q${testimonial.id}.name`, testimonial.name);
            const designation = t(
              `testimonials.items.q${testimonial.id}.designation`,
              testimonial.designation,
            );
            return (
              <SingleTestimonial
                key={i}
                testimonial={{ ...testimonial, content, name, designation }}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
