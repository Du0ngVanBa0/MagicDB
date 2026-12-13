import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { Locale, ThemeMode } from '../types/drops';
import { TRANSLATIONS, type TranslationDict } from './translations';
import { AppPrefsContext } from './useI18n';

function detectInitialLocale(): Locale {
  try {
    const saved = localStorage.getItem('magicdb_locale');
    if (saved === 'en' || saved === 'vi') return saved;
    if (navigator.language.toLowerCase().startsWith('vi')) return 'vi';
  } catch {
    // ignore storage errors
  }
  return 'vi';
}

function detectInitialTheme(): ThemeMode {
  try {
    const saved = localStorage.getItem('magicdb_theme');
    if (saved === 'night' || saved === 'light') return saved;
  } catch {
    // ignore storage errors
  }
  return 'night';
}

export function AppPrefsProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(detectInitialLocale);
  const [theme, setTheme] = useState<ThemeMode>(detectInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.setAttribute('lang', locale);
    try {
      localStorage.setItem('magicdb_theme', theme);
      localStorage.setItem('magicdb_locale', locale);
    } catch {
      // ignore storage errors
    }
  }, [theme, locale]);

  const setLocale = useCallback((loc: Locale) => {
    setLocaleState(loc);
  }, []);

  const toggleLocale = useCallback(() => {
    setLocaleState((prev) => (prev === 'vi' ? 'en' : 'vi'));
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'night' ? 'light' : 'night'));
  }, []);

  const t = useCallback(
    <K extends keyof TranslationDict>(key: K): TranslationDict[K] => TRANSLATIONS[locale][key],
    [locale],
  );

  const value = useMemo(
    () => ({ locale, setLocale, toggleLocale, theme, toggleTheme, t }),
    [locale, setLocale, toggleLocale, theme, toggleTheme, t],
  );

  return <AppPrefsContext.Provider value={value}>{children}</AppPrefsContext.Provider>;
}
