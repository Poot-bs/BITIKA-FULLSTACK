"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { dictionaries, DEFAULT_LOCALE } from "./dictionaries";

type Dict = Record<string, any>;

const TranslationContext = createContext<{
  t: (key: string, fallback?: any) => any;
  locale: string;
  setLocale: (l: string) => void;
}>({
  t: (k) => k,
  locale: DEFAULT_LOCALE,
  setLocale: () => {},
});

export function TranslationProvider({
  children,
  initialLocale,
}: {
  children: React.ReactNode;
  initialLocale?: string;
}) {
  // Start with server-friendly default to avoid hydration mismatch.
  const [locale, setLocale] = useState(initialLocale || DEFAULT_LOCALE);

  // Do NOT read persisted locale on mount. We keep the server-friendly default (initialLocale)
  // so the page renders in English on first load. Persist only after mount when the user
  // explicitly changes the locale.
  const mountedRef = React.useRef(false);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  useEffect(() => {
    // persist only after initial mount to avoid overwriting user's stored preference
    // unintentionally during hydration.
    if (mountedRef.current) {
      try {
        localStorage.setItem("locale", locale);
      } catch (e) {
        // ignore
      }
    }

    // update document language and direction (client-only)
    if (typeof document !== "undefined") {
      document.documentElement.lang = locale;
      document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
    }
  }, [locale]);

  const dict: Dict = useMemo(() => dictionaries[locale] || dictionaries[DEFAULT_LOCALE], [locale]);

  const t = (key: string, fallback: any = undefined): any => {
    const parts = key.split(".");
    let cur: any = dict;
    for (const p of parts) {
      if (cur == null) return fallback !== undefined ? fallback : key;
      cur = cur[p];
    }
    return cur !== undefined ? cur : fallback !== undefined ? fallback : key;
  };

  return (
    <TranslationContext.Provider value={{ t, locale, setLocale }}>
      {children}
    </TranslationContext.Provider>
  );
}

export const useTranslation = () => useContext(TranslationContext);
