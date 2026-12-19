"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { DICTIONARIES, LOCALE_LABELS, type Dictionary, type Locale } from "@/i18n/dictionaries";

interface LanguageContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: Dictionary;
  isRtl: boolean;
}

const LanguageContext = createContext<LanguageContextValue>({
  locale: "en",
  setLocale: () => {},
  t: DICTIONARIES.en,
  isRtl: false,
});

const STORAGE_KEY = "alyasin-locale";

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY) as Locale | null;
    if (saved && (saved === "en" || saved === "de" || saved === "fr" || saved === "ar")) {
      setLocaleState(saved);
      document.documentElement.lang = LOCALE_LABELS[saved].htmlLang;
      document.documentElement.dir = LOCALE_LABELS[saved].dir;
    }
  }, []);

  const setLocale = (next: Locale) => {
    setLocaleState(next);
    window.localStorage.setItem(STORAGE_KEY, next);
    document.documentElement.lang = LOCALE_LABELS[next].htmlLang;
    document.documentElement.dir = LOCALE_LABELS[next].dir;
  };

  return (
    <LanguageContext.Provider
      value={{
        locale,
        setLocale,
        t: DICTIONARIES[locale],
        isRtl: locale === "ar",
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
