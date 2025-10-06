"use client";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { useState } from "react";
import Loader from "@/components/Common/Loader";
import { useTranslation } from "@/i18n/TranslationProvider";

const BitikaSignUp = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    company: "",
    phone: "",
    role: "client",
    projectType: "",
    budget: "",
    timeline: "",
  });

  const { t } = useTranslation();

  const handleSubmit = (e: any) => {
    e.preventDefault();
    setLoading(true);

    fetch("/api/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    })
      .then((res) => res.json())
      .then((data) => {
        toast.success(t("auth.signup.success", "Welcome to Bitika! Account created successfully"));
        setLoading(false);
        router.push("/signin");
      })
      .catch((err) => {
        toast.error(err.message);
        setLoading(false);
      });
  };

  return (
    <section className="bg-[#F4F7FF] py-14 dark:bg-dark lg:py-[90px]">
      <div className="container">
        <div className="-mx-4 flex flex-wrap">
          <div className="w-full px-4">
            <div
              className="wow fadeInUp shadow-form relative mx-auto max-w-[600px] overflow-hidden rounded-xl bg-white px-8 py-14 text-center dark:bg-dark-2 sm:px-12 md:px-[60px]"
              data-wow-delay=".15s"
            >
              <div className="mb-10 text-center">
                <Link href="/" className="mx-auto inline-block max-w-[160px]">
                  <Image
                    src="/images/logo/logo.svg"
                    alt="Bitika Logo"
                    width={140}
                    height={30}
                    className="dark:hidden"
                  />
                  <Image
                    src="/images/logo/logo-white.svg"
                    alt="Bitika Logo"
                    width={140}
                    height={30}
                    className="hidden dark:block"
                  />
                </Link>
                <p className="mb-2 text-base text-body-color dark:text-dark-6">
                  {t("auth.signup.join", "Join Bitika - Digital Solutions Platform")}
                </p>
                <h2 className="mb-2 text-3xl font-bold text-dark dark:text-white">
                  {t("auth.signup.createAccount", "Create Your Account")}
                </h2>
                <p className="text-base text-body-color dark:text-dark-6">
                  {t("auth.signup.getStarted", "Get started with our digital solutions services")}
                </p>
              </div>

              <form onSubmit={handleSubmit}>
                {/* Personal Information */}
                <div className="mb-6">
                    <h3 className="mb-4 text-lg font-semibold text-dark dark:text-white text-left">
                    {t("auth.signup.personalInfo", "Personal Information")}
                  </h3>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <input
                        type="text"
                        placeholder={t("auth.signup.fullName", "Full Name *")}
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full rounded-md border border-stroke bg-transparent px-5 py-3 text-base text-dark outline-none transition placeholder:text-dark-6 focus:border-primary focus-visible:shadow-none dark:border-dark-3 dark:text-white dark:focus:border-primary"
                        required
                      />
                    </div>
                    <div>
                      <input
                        type="email"
                        placeholder={t("auth.signup.email", "Email Address *")}
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full rounded-md border border-stroke bg-transparent px-5 py-3 text-base text-dark outline-none transition placeholder:text-dark-6 focus:border-primary focus-visible:shadow-none dark:border-dark-3 dark:text-white dark:focus:border-primary"
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Business Information */}
                <div className="mb-6">
                    <h3 className="mb-4 text-lg font-semibold text-dark dark:text-white text-left">
                      {t("auth.signup.businessInfo", "Business Information")}
                    </h3>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <input
                        type="text"
                        placeholder="Company Name"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className="w-full rounded-md border border-stroke bg-transparent px-5 py-3 text-base text-dark outline-none transition placeholder:text-dark-6 focus:border-primary focus-visible:shadow-none dark:border-dark-3 dark:text-white dark:focus:border-primary"
                      />
                    </div>
                    <div>
                      <input
                        type="tel"
                        placeholder="Phone Number"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full rounded-md border border-stroke bg-transparent px-5 py-3 text-base text-dark outline-none transition placeholder:text-dark-6 focus:border-primary focus-visible:shadow-none dark:border-dark-3 dark:text-white dark:focus:border-primary"
                      />
                    </div>
                  </div>
                </div>

                {/* Project Requirements */}
                <div className="mb-6">
                  <h3 className="mb-4 text-lg font-semibold text-dark dark:text-white text-left">
                    Project Requirements
                  </h3>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div>
                      <select
                        value={formData.projectType}
                        onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                        className="w-full rounded-md border border-stroke bg-transparent px-5 py-3 text-base text-dark outline-none transition focus:border-primary focus-visible:shadow-none dark:border-dark-3 dark:text-white dark:focus:border-primary"
                      >
                        <option value="">{t("auth.signup.projectType", "Project Type")}</option>
                        <option value="web-development">Web Development</option>
                        <option value="mobile-app">Mobile App</option>
                        <option value="consulting">Consulting</option>
                        <option value="design">Graphic Design</option>
                      </select>
                    </div>
                    <div>
                      <select
                        value={formData.budget}
                        onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                        className="w-full rounded-md border border-stroke bg-transparent px-5 py-3 text-base text-dark outline-none transition focus:border-primary focus-visible:shadow-none dark:border-dark-3 dark:text-white dark:focus:border-primary"
                      >
                        <option value="">{t("auth.signup.budgetRange", "Budget Range")}</option>
                        <option value="small">$1,000 - $5,000</option>
                        <option value="medium">$5,000 - $15,000</option>
                        <option value="large">$15,000+</option>
                      </select>
                    </div>
                    <div>
                      <select
                        value={formData.timeline}
                        onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                        className="w-full rounded-md border border-stroke bg-transparent px-5 py-3 text-base text-dark outline-none transition focus:border-primary focus-visible:shadow-none dark:border-dark-3 dark:text-white dark:focus:border-primary"
                      >
                        <option value="">{t("auth.signup.timeline", "Timeline")}</option>
                        <option value="urgent">Urgent (1-2 weeks)</option>
                        <option value="normal">Normal (1-2 months)</option>
                        <option value="flexible">Flexible (3+ months)</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Security */}
                <div className="mb-6">
                  <h3 className="mb-4 text-lg font-semibold text-dark dark:text-white text-left">
                    {t("auth.signup.security", "Security")}
                  </h3>
                  <div>
                    <input
                      type="password"
                      placeholder={t("auth.signup.createPassword", "Create Password *")}
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      className="w-full rounded-md border border-stroke bg-transparent px-5 py-3 text-base text-dark outline-none transition placeholder:text-dark-6 focus:border-primary focus-visible:shadow-none dark:border-dark-3 dark:text-white dark:focus:border-primary"
                      required
                    />
                  </div>
                </div>

                <div className="mb-10">
                  <button
                    type="submit"
                    className="flex w-full cursor-pointer items-center justify-center rounded-md border border-primary bg-primary px-5 py-3 text-base text-white transition duration-300 ease-in-out hover:bg-primary/90"
                  >
                    {t("auth.signup.createButton", "Create Bitika Account")} {loading && <Loader />}
                  </button>
                </div>

                <p className="text-center text-base text-body-color dark:text-dark-6">
                  Already have an account?{" "}
                  <Link href="/signin" className="text-primary hover:underline">
                    Sign In
                  </Link>
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BitikaSignUp;

