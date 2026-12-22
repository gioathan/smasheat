"use client";

import { createContext, useCallback, useContext, useEffect, useSyncExternalStore } from "react";
import { content, type Lang, type SiteContent } from "@/content/translations";

const STORAGE_KEY = "smasheat-lang";

type LanguageContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: SiteContent;
};

const LanguageContext = createContext<LanguageContextValue>({
  lang: "en",
  setLang: () => {},
  t: content.en,
});

export function useLanguage() {
  return useContext(LanguageContext);
}

// The saved language lives in localStorage; a tiny external store keeps
// every consumer in sync without setState-in-effect. Server render is EN.
const listeners = new Set<() => void>();
function subscribeLang(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
function savedLang(): Lang {
  return window.localStorage.getItem(STORAGE_KEY) === "el" ? "el" : "en";
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const lang = useSyncExternalStore(subscribeLang, savedLang, () => "en" as Lang);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    window.localStorage.setItem(STORAGE_KEY, next);
    listeners.forEach((listener) => listener());
  }, []);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: content[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

/** EN | ΕΛ switcher for the header (desktop bar and mobile header). */
export function LanguageToggle({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const { lang, setLang, t } = useLanguage();
  const options: { value: Lang; label: string }[] = [
    { value: "en", label: "EN" },
    { value: "el", label: "ΕΛ" },
  ];
  return (
    <div
      role="group"
      aria-label={t.ui.language}
      className={`flex shrink-0 items-center rounded-lg border p-0.5 font-label text-xs font-bold tracking-[0.06em] ${
        tone === "dark" ? "border-white/15 text-cream" : "border-char/15 text-char"
      }`}
    >
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={lang === option.value}
          onClick={() => setLang(option.value)}
          className={`rounded-md px-2 py-1 transition-colors ${
            lang === option.value
              ? "bg-flame text-white"
              : tone === "dark"
                ? "text-cream/70 hover:text-cream"
                : "text-char-soft hover:text-char"
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

export function SkipToContent() {
  const { t } = useLanguage();
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-70 focus:rounded-lg focus:bg-char focus:px-4 focus:py-3 focus:font-label focus:font-bold focus:text-cream"
    >
      {t.ui.skipToContent}
    </a>
  );
}
