'use client';

import { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext();

const translations = {
  english: {
    appTitle: 'Civic Rights FAQ',
    appSubtitle: 'SDG 16 - Peace, Justice & Strong Institutions',
    home: 'Home',
    chat: 'Chat',
    about: 'About',
    admin: 'Admin',
    chatPlaceholder: 'Ask about your civic rights...',
    send: 'Send',
    loading: 'Loading...',
    error: 'Error',
    errorTitle: 'Something went wrong',
    tryAgain: 'Try Again',
    clearHistory: 'Clear History',
    searchHistory: 'Search History'
  },
  hindi: {
    appTitle: 'नागरिक अधिकार FAQ',
    appSubtitle: 'SDG 16 - शांति, न्याय और मजबूत संस्थाएं',
    home: 'होम',
    chat: 'चैट',
    about: 'के बारे में',
    admin: 'एडमिन',
    chatPlaceholder: 'अपने नागरिक अधिकारों के बारे में पूछें...',
    send: 'भेजें',
    loading: 'लोड हो रहा है...',
    error: 'त्रुटि',
    errorTitle: 'कुछ गलत हो गया',
    tryAgain: 'पुनः प्रयास करें',
    clearHistory: 'इतिहास साफ़ करें',
    searchHistory: 'खोज इतिहास'
  },
  marathi: {
    appTitle: 'नागरी हक्क FAQ',
    appSubtitle: 'SDG 16 - शांती, न्याय आणि मजबूत संस्था',
    home: 'मुख्य',
    chat: 'चॅट',
    about: 'माहिती',
    admin: 'प्रशासक',
    chatPlaceholder: 'तुमच्या नागरी हक्कांबद्दल विचारा...',
    send: 'पाठवा',
    loading: 'लोड होत आहे...',
    error: 'त्रुटी',
    errorTitle: 'काहीतरी चुकले',
    tryAgain: 'पुन्हा प्रयत्न करा',
    clearHistory: 'इतिहास साफ करा',
    searchHistory: 'शोध इतिहास'
  }
};

export const LanguageProvider = ({ children }) => {
  const [currentLanguage, setCurrentLanguage] = useState('english');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('language') || 'english';
    setCurrentLanguage(savedLanguage);
  }, []);

  const setLanguage = (language) => {
    setCurrentLanguage(language);
    localStorage.setItem('language', language);
  };

  const t = (key) => {
    return translations[currentLanguage]?.[key] || translations.english[key] || key;
  };

  return (
    <LanguageContext.Provider value={{
      currentLanguage,
      setLanguage,
      t,
      translations
    }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguageContext = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguageContext must be used within a LanguageProvider');
  }
  return context;
};
