import { Price } from "@/types/price";

export const pricingData: Price[] = [
  {
    id: "service_software_licensing",
    unit_amount: 50 * 100,
    nickname: "Software Solutions",
    offers: [
      "Microsoft 365 Licenses",
      "Windows Pro Activation",
      "Software Installation Support",
      "License Management",
      "Technical Documentation",
      "Email Support",
    ],
  },
  {
    id: "service_technical_support_monthly",
    unit_amount: 99 * 100,
    nickname: "Monthly Support",
    offers: [
      "Unlimited Remote Support",
      "PC & Phone Troubleshooting",
      "System Optimization",
      "Virus & Malware Removal",
      "Software Installation",
      "24/7 Email Support",
    ],
  },
  {
    id: "service_technical_support_yearly",
    unit_amount: 999 * 100,
    nickname: "Yearly Support",
    offers: [
      "Everything in Monthly Plan",
      "Priority Support Queue",
      "On-site Visits (if needed)",
      "Hardware Diagnostics",
      "Network Setup & Configuration",
      "Data Backup Solutions",
    ],
  },
  {
    id: "service_technical_support_problem",
    unit_amount: 75 * 100,
    nickname: "Per Problem",
    offers: [
      "Single Issue Resolution",
      "Remote Diagnosis",
      "Step-by-step Solution",
      "Follow-up Support (7 days)",
      "Documentation Provided",
      "Quick Response Time",
    ],
  },
  {
    id: "service_creative_solutions",
    unit_amount: 120 * 100,
    nickname: "Creative Services",
    offers: [
      "Video Editing",
      "Photo Editing",
      "Graphic Design",
      "Brand Identity",
      "Marketing Materials",
      "Unlimited Revisions",
    ],
  },
];
