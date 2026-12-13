import { createContext, useContext } from 'react';
import type { Locale, ThemeMode } from '../types/drops';
import type { TranslationDict } from './translations';

export interface AppPrefsContextValue {
  locale: Locale;
  setLocale: (loc: Locale) => void;
  toggleLocale: () => void;
  theme: ThemeMode;
  toggleTheme: () => void;
  t: <K extends keyof TranslationDict>(key: K) => TranslationDict[K];
}

export const AppPrefsContext = createContext<AppPrefsContextValue | null>(null);

export function useI18n(): AppPrefsContextValue {
  const ctx = useContext(AppPrefsContext);
  if (!ctx) throw new Error('useI18n must be used inside AppPrefsProvider');
  return ctx;
}
