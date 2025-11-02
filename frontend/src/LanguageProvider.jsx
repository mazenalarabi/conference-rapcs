import React, { createContext, useEffect, useState } from 'react';
import en from './locales/en.json';
import ar from './locales/ar.json';

export const LangContext = createContext();

const translations = { en, ar };

export default function LanguageProvider({ children }){
  const defaultLang = (localStorage.getItem('lang')) || (process.env.VITE_DEFAULT_LANG || 'en');
  const [lang, setLang] = useState(defaultLang);
  const [t, setT] = useState(translations[defaultLang]);

  useEffect(()=>{
    localStorage.setItem('lang', lang);
    setT(translations[lang] || translations['en']);
    document.documentElement.lang = lang;
    document.documentElement.dir = (lang === 'ar') ? 'rtl' : 'ltr';
  }, [lang]);

  return (
    <LangContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LangContext.Provider>
  )
}
