import { Github, Globe, Menu, Moon, Sun } from 'lucide-react';
import { useI18n } from '../../i18n/useI18n';

interface TopBarProps {
  onOpenMobileMenu: () => void;
}

export function TopBar({ onOpenMobileMenu }: TopBarProps) {
  const { locale, toggleLocale, theme, toggleTheme, t } = useI18n();

  return (
    <header className="fixed inset-x-0 top-0 z-40 h-16 border-b border-border bg-canvas/80 backdrop-blur-md">
      <div className="flex h-full items-center justify-between px-3 sm:px-5">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label={t('openMenu')}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-border bg-surface text-text-primary transition-colors hover:border-border-hover hover:bg-surface-hover md:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>

          <a
            href="#/"
            className="flex items-center gap-2.5 rounded-xl py-1 pr-2 transition-opacity hover:opacity-90"
          >
            <img
              src="./assets/app-icon.webp"
              alt="MagicDB"
              width={36}
              height={36}
              className="h-9 w-9 rounded-xl border border-accent/60 bg-surface object-cover shadow-xs"
            />
            <div className="flex flex-col leading-none">
              <span className="text-base font-extrabold tracking-tight text-text-primary">
                {t('brandTitle')}
              </span>
              <span className="hidden text-[11px] font-medium text-text-secondary sm:inline">
                {t('brandSubtitle')}
              </span>
            </div>
          </a>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'night' ? t('themeToLight') : t('themeToNight')}
            title={theme === 'night' ? t('themeToLight') : t('themeToNight')}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-border bg-surface text-text-secondary transition-colors hover:border-border-hover hover:bg-surface-hover hover:text-text-primary"
          >
            {theme === 'night' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={toggleLocale}
            className="inline-flex h-9 w-[62px] cursor-pointer items-center justify-center gap-1.5 rounded-full border border-border bg-surface text-xs font-semibold uppercase tracking-wide text-text-primary transition-colors hover:border-border-hover hover:bg-surface-hover"
          >
            <Globe className="h-3.5 w-3.5 text-accent" />
            <span>{locale}</span>
          </button>

          <a
            href="https://github.com/Du0ngVanBa0/MagicDB"
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-9 items-center gap-1.5 rounded-full bg-accent px-3.5 text-xs font-bold text-text-inverse transition-colors hover:bg-accent-hover sm:px-4"
          >
            <Github className="h-4 w-4" />
            <span className="hidden sm:inline">GitHub</span>
          </a>
        </div>
      </div>
    </header>
  );
}
