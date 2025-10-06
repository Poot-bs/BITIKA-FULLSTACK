"use client";

import { SessionProvider } from "next-auth/react";
import { ThemeProvider } from "next-themes";
import { PropsWithChildren } from "react";
import { Toaster } from "react-hot-toast";
import { TranslationProvider } from "@/i18n/TranslationProvider";
import { DEFAULT_LOCALE } from "@/i18n/dictionaries";

export default function Providers({ children }: PropsWithChildren) {
  return (
    <SessionProvider>
      <ThemeProvider
        attribute="class"
        enableSystem={false}
        defaultTheme="light"
      >
        <Toaster />
        <TranslationProvider initialLocale={DEFAULT_LOCALE}>
          {children}
        </TranslationProvider>
      </ThemeProvider>
    </SessionProvider>
  );
}
