import { useState } from 'react';
import { Sidebar } from './components/layout/Sidebar';
import { TopBar } from './components/layout/TopBar';
import { AppPrefsProvider } from './i18n/I18nContext';
import { useI18n } from './i18n/useI18n';
import { DropLookupPage } from './pages/DropLookupPage';
import type { ItemKind } from './types/drops';

function AppShell() {
  const { t } = useI18n();
  const [activeKind, setActiveKind] = useState<ItemKind>(7);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-dvh bg-canvas text-text-primary">
      <TopBar onOpenMobileMenu={() => setMobileMenuOpen(true)} />

      <Sidebar
        activeKind={activeKind}
        onSelectKind={setActiveKind}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <main className="mx-auto max-w-screen-xl px-3 pb-12 pt-20 sm:px-6 md:pl-22">
        <DropLookupPage kind={activeKind} onKindChange={setActiveKind} />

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
