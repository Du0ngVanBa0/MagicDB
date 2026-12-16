import { Github, Globe, Menu, Moon, Sun } from 'lucide-react';
import { useI18n } from '../../i18n/useI18n';
import { NotificationBell } from './NotificationBell';
import type { AppRoute } from './Sidebar';

interface TopBarProps {
  onOpenMobileMenu: () => void;
  onSelectRoute: (route: AppRoute) => void;
}

export function TopBar({ onOpenMobileMenu, onSelectRoute }: TopBarProps) {
  const { locale, toggleLocale, theme, toggleTheme, t } = useI18n();

  return (
    <header className="fixed inset-x-0 top-0 z-40 h-16 border-b border-border bg-canvas/80 backdrop-blur-md">
      <div className="flex h-full items-center justify-between gap-2 px-3 sm:px-5">
        <div className="flex min-w-0 items-center gap-2 sm:gap-2.5">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label={t('openMenu')}
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-border bg-surface text-text-primary transition-colors hover:border-border-hover hover:bg-surface-hover md:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>

          <a
            href="#/"
            className="flex min-w-0 items-center gap-2 py-1 pr-1 transition-opacity hover:opacity-90 sm:gap-2.5 sm:pr-2"
          >
            <img
              src="./assets/app-icon.webp"
              alt="MagicDB"
              width={36}
              height={36}
              className="h-8 w-8 shrink-0 rounded-xl border border-accent/60 bg-surface object-cover shadow-xs sm:h-9 sm:w-9"
            />
            <div className="flex min-w-0 flex-col leading-none">
              <span className="truncate text-sm font-extrabold tracking-tight text-text-primary sm:text-base">
                {t('brandTitle')}
              </span>
              <span className="hidden text-[11px] font-medium text-text-secondary sm:inline">
                {t('brandSubtitle')}
              </span>
            </div>
          </a>
        </div>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <NotificationBell onNavigate={onSelectRoute} />

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'night' ? t('themeToLight') : t('themeToNight')}
            title={theme === 'night' ? t('themeToLight') : t('themeToNight')}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-border bg-surface text-text-secondary transition-colors hover:border-border-hover hover:bg-surface-hover hover:text-text-primary sm:h-9 sm:w-9"
          >
            {theme === 'night' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={toggleLocale}
            className="inline-flex h-8 w-[52px] cursor-pointer items-center justify-center gap-1 rounded-full border border-border bg-surface text-xs font-semibold uppercase tracking-wide text-text-primary transition-colors hover:border-border-hover hover:bg-surface-hover sm:h-9 sm:w-[62px] sm:gap-1.5"
          >
            <Globe className="h-3.5 w-3.5 text-accent" />
            <span>{locale}</span>
          </button>

          <a
            href="https://github.com/Du0ngVanBa0/MagicDB"
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-8 w-8 items-center justify-center gap-1.5 rounded-full bg-accent text-xs font-bold text-text-inverse transition-colors hover:bg-accent-hover sm:h-9 sm:w-auto sm:px-4"
          >
            <Github className="h-4 w-4" />
            <span className="hidden sm:inline">GitHub</span>
          </a>
        </div>
      </div>
    </header>
  );
}
