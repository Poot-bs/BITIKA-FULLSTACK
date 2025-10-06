import Breadcrumb from "@/components/Common/Breadcrumb";
import Faq from "@/components/Faq";
import Pricing from "@/components/Pricing";
import { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Services | Bitika - Digital Solutions & Problem Resolution",
  description: "Comprehensive digital services and problem-solving solutions for your business needs",
};

const ServicesPage = () => {
  return (
    <>
      <Breadcrumb pageName="Our Services" />
      <Pricing />
      <Faq />
    </>
  );
};

export default ServicesPage;
