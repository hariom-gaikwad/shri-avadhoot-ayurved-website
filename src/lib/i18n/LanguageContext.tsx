'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import type { Locale, Translations } from './types';
import { en } from './en';

const STORAGE_KEY = 'shri-avadhoot-lang';

const loadedDictionaries: Partial<Record<Locale, Translations>> = {
  en,
};

async function loadDictionary(locale: Locale): Promise<Translations> {
  if (loadedDictionaries[locale]) {
    return loadedDictionaries[locale] as Translations;
  }
  if (locale === 'mr') {
    const mod = await import('./mr');
    loadedDictionaries.mr = mod.mr;
    return mod.mr;
  }
  if (locale === 'hi') {
    const mod = await import('./hi');
    loadedDictionaries.hi = mod.hi;
    return mod.hi;
  }
  return en;
}

interface LanguageContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: Translations;
  isDevanagari: boolean;
}

const LanguageContext = createContext<LanguageContextValue>({
  locale: 'en',
  setLocale: () => {},
  t: en,
  isDevanagari: false,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>('en');
  const [dict, setDict] = useState<Translations>(en);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY) as Locale | null;
      if (saved === 'mr' || saved === 'hi') {
        loadDictionary(saved).then((loaded) => {
          setLocaleState(saved);
          setDict(loaded);
          document.documentElement.lang = saved;
        });
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const setLocale = (next: Locale) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage access errors
    }
    if (typeof document !== 'undefined') {
      document.documentElement.lang = next;
    }
    if (loadedDictionaries[next]) {
      setLocaleState(next);
      setDict(loadedDictionaries[next] as Translations);
      return;
    }
    loadDictionary(next).then((loaded) => {
      setLocaleState(next);
      setDict(loaded);
    });
  };

  return (
    <LanguageContext.Provider
      value={{
        locale,
        setLocale,
        t: dict,
        isDevanagari: locale === 'mr' || locale === 'hi',
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
