import { useCallback, useEffect, useState } from 'react';
import { Sidebar, type AppRoute } from './components/layout/Sidebar';
import { TopBar } from './components/layout/TopBar';
import { AppPrefsProvider } from './i18n/I18nContext';
import { useI18n } from './i18n/useI18n';
import { CalculatorPage } from './pages/CalculatorPage';
import { DropLookupPage } from './pages/DropLookupPage';
import { HeroesPage } from './pages/HeroesPage';
import { RankingsPage } from './pages/RankingsPage';
import { SkinsPage } from './pages/SkinsPage';
import type { ItemKind } from './types/drops';

function parseHashRoute(): AppRoute {
  if (window.location.hash.startsWith('#/heroes')) return 'heroes';
  if (window.location.hash.startsWith('#/rankings')) return 'rankings';
  if (window.location.hash.startsWith('#/calculator')) return 'calculator';
  if (window.location.hash.startsWith('#/skins')) return 'skins';
  return 'drops';
}

function AppShell() {
  const { t } = useI18n();
  const [activeRoute, setActiveRoute] = useState<AppRoute>(parseHashRoute);
  const [activeKind, setActiveKind] = useState<ItemKind>(7);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onHashChange = () => setActiveRoute(parseHashRoute());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleSelectRoute = useCallback((route: AppRoute) => {
    const targetHash =
      route === 'heroes'
        ? '#/heroes'
        : route === 'rankings'
          ? '#/rankings'
          : route === 'calculator'
            ? '#/calculator'
            : route === 'skins'
              ? '#/skins'
              : '#/';
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    setActiveRoute(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="min-h-dvh bg-canvas text-text-primary">
      <TopBar
        onOpenMobileMenu={() => setMobileMenuOpen(true)}
        onSelectRoute={handleSelectRoute}
      />

      <Sidebar
        activeRoute={activeRoute}
        onSelectRoute={handleSelectRoute}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <main className="mx-auto max-w-screen-xl px-3 pb-12 pt-20 sm:px-6 md:pl-22">
        {activeRoute === 'heroes' ? (
          <HeroesPage />
        ) : activeRoute === 'rankings' ? (
          <RankingsPage />
        ) : activeRoute === 'calculator' ? (
          <CalculatorPage />
        ) : activeRoute === 'skins' ? (
          <SkinsPage />
        ) : (
          <DropLookupPage kind={activeKind} onKindChange={setActiveKind} />
        )}

        <footer className="mt-10 border-t border-border pt-6 text-center text-xs text-text-muted">
          <p>{t('footerNote')}</p>
          <p className="mt-1.5 font-semibold text-text-secondary">
            {t('footerAuthor')} ·{' '}
            <a
              href="https://github.com/Du0ngVanBa0"
              target="_blank"
              rel="noreferrer"
              className="text-accent underline-offset-4 hover:underline"
            >
              github.com/Du0ngVanBa0
            </a>
          </p>
        </footer>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AppPrefsProvider>
      <AppShell />
    </AppPrefsProvider>
  );
}
