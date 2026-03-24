"use client";

import { useState, useCallback, useEffect } from "react";
import { I18nContext, translations, type Locale } from "./i18n";

export default function I18nProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [locale, setLocaleState] = useState<Locale>("vi");

  useEffect(() => {
    const saved = localStorage.getItem("duotech-locale") as Locale | null;
    if (saved && (saved === "vi" || saved === "en")) {
      setLocaleState(saved);
    } else {
      // Auto-detect: if user's browser language is not Vietnamese, default to English
      const browserLang = navigator.language?.toLowerCase() || "";
      if (!browserLang.startsWith("vi")) {
        setLocaleState("en");
      }
    }
  }, []);

  const setLocale = useCallback((l: Locale) => {
    setLocaleState(l);
    localStorage.setItem("duotech-locale", l);
    // Update html lang attribute
    document.documentElement.lang = l;
  }, []);

  return (
    <I18nContext.Provider
      value={{ locale, t: translations[locale], setLocale }}
    >
      {children}
    </I18nContext.Provider>
  );
}
