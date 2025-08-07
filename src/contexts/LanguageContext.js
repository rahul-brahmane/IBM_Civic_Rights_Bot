"use client";

import { createContext, useContext, useState, useEffect } from "react";
import { translations } from "@/data/translations";

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState("english");

  useEffect(() => {
    // Get saved language from localStorage
    if (typeof window !== "undefined") {
      const savedLanguage =
        localStorage.getItem("civicRightsLanguage") || "english";
      setLanguage(savedLanguage);
    }
  }, []);

  const changeLanguage = (newLanguage) => {
    setLanguage(newLanguage);
    if (typeof window !== "undefined") {
      localStorage.setItem("civicRightsLanguage", newLanguage);
    }
  };

  const t = (key) => {
    const keys = key.split(".");
    let translation = translations[language] || translations.english;

    for (const k of keys) {
      translation = translation?.[k];
      if (!translation) break;
    }

    return translation || key;
  };

  return (
    <LanguageContext.Provider value={{ language, changeLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguageContext = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error(
      "useLanguageContext must be used within a LanguageProvider"
    );
  }
  return context;
};
