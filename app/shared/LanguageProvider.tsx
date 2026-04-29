"use client";
import React, { createContext, useContext, useState } from 'react';

const LanguageContext = createContext({
  lang: 'uz',
  setLang: (lang: 'uz' | 'en' | 'ru') => {},
});

export const LanguageProvider = ({ children }: { children: React.ReactNode }) => {
  const [lang, setLang] = useState<'uz' | 'en' | 'ru'>('uz');
  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLang = () => useContext(LanguageContext);