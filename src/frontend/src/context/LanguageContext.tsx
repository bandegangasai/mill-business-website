import { createContext, useContext, useState } from "react";
import { type Language, translations } from "../data/translations";

interface LanguageContextType {
  language: Language;
  setLanguage: (l: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined,
);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    const stored = localStorage.getItem("slm-lang");
    if (
      stored === "en" ||
      stored === "hi" ||
      stored === "mr" ||
      stored === "te"
    ) {
      return stored;
    }
    return "en";
  });

  const setLanguage = (l: Language) => {
    localStorage.setItem("slm-lang", l);
    setLanguageState(l);
  };

  const t = (key: string): string => {
    return translations[language][key] ?? translations.en[key] ?? key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextType {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}
