"use client";

import React from "react";
import { useTranslation } from "@/i18n/TranslationProvider";

export default function LanguageToggle() {
  const { locale, setLocale } = useTranslation();
  const other = locale === "en" ? "ar" : "en";

  return (
    <button
      onClick={() => setLocale(other)}
      className="ml-4 inline-flex items-center rounded-md border px-3 py-1 text-sm"
    >
      {other.toUpperCase()}
    </button>
  );
}
