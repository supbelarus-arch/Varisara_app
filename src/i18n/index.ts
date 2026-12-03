import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getLocales } from 'expo-localization';
import ru, { Translation } from './ru';
import en from './en';

export type Language = 'ru' | 'en';

const LANGUAGE_KEY = '@varishara/language';
const translations: Record<Language, Translation> = { ru, en };

/** Replace {placeholders} in a string with values. */
export function format(template: string, params: Record<string, string | number> = {}): string {
  return template.replace(/\{(\w+)\}/g, (_, key) => (key in params ? String(params[key]) : `{${key}}`));
}

function detectDeviceLanguage(): Language {
  try {
    const code = getLocales()[0]?.languageCode ?? 'en';
    return ['ru', 'uk', 'be', 'kk'].includes(code) ? 'ru' : 'en';
  } catch {
    return 'en';
  }
}

interface I18nContextValue {
  language: Language;
  t: Translation;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  ready: boolean;
}

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>(detectDeviceLanguage());
  const [ready, setReady] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(LANGUAGE_KEY)
      .then((stored) => {
        if (stored === 'ru' || stored === 'en') setLanguageState(stored);
      })
      .catch(() => undefined)
      .finally(() => setReady(true));
  }, []);

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    AsyncStorage.setItem(LANGUAGE_KEY, lang).catch(() => undefined);
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguage(language === 'ru' ? 'en' : 'ru');
  }, [language, setLanguage]);

  const value = useMemo(
    () => ({ language, t: translations[language], setLanguage, toggleLanguage, ready }),
    [language, setLanguage, toggleLanguage, ready],
  );

  return React.createElement(I18nContext.Provider, { value }, children);
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used within I18nProvider');
  return ctx;
}
