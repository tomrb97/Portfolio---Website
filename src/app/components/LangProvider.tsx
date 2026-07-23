import React, { createContext, useContext, useState, useEffect } from 'react';
import type { Lang } from '../i18n';
import { translations } from '../i18n';

interface LangContextType {
  lang: Lang;
  t: typeof translations.en;
  toggleLang: () => void;
  isHe: boolean;
}

const LangContext = createContext<LangContextType>({
  lang: 'en',
  t: translations.en,
  toggleLang: () => {},
  isHe: false,
});

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>(() => {
    return (localStorage.getItem('sta-lang') as Lang) || 'en';
  });

  const toggleLang = () => {
    setLang(l => {
      const next = l === 'en' ? 'he' : 'en';
      localStorage.setItem('sta-lang', next);
      return next;
    });
  };

  const isHe = lang === 'he';

  // Set dir + font on <html>
  useEffect(() => {
    document.documentElement.dir = isHe ? 'rtl' : 'ltr';
    document.documentElement.lang = isHe ? 'he' : 'en';
    if (isHe) {
      document.documentElement.style.setProperty('--font-interface', "'Tel Aviv Modernist', sans-serif");
      document.documentElement.style.setProperty('--font-display', "'Tel Aviv Modernist', sans-serif");
    } else {
      document.documentElement.style.removeProperty('--font-interface');
      document.documentElement.style.removeProperty('--font-display');
    }
  }, [isHe]);

  return (
    <LangContext.Provider value={{ lang, t: translations[lang] as typeof translations.en, toggleLang, isHe }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}
