import {
  Calculator,
  Compass,
  Database,
  ExternalLink,
  Globe,
  Palette,
  Trophy,
  Users,
  X,
} from 'lucide-react';
import { useI18n } from '../../i18n/useI18n';
import { DiscordIcon, FacebookIcon } from '../ui/BrandIcons';

export type AppRoute = 'drops' | 'heroes' | 'rankings' | 'calculator' | 'skins';

interface SidebarProps {
  activeRoute: AppRoute;
  onSelectRoute: (route: AppRoute) => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

interface MainNavItem {
  route: AppRoute;
  labelKey: 'navDropDb' | 'navHeroesCodex' | 'navRankings' | 'navCalculator' | 'navSkinGallery';
  icon: typeof Database;
  badge?: string;
}

const MAIN_NAV: MainNavItem[] = [
  { route: 'drops', labelKey: 'navDropDb', icon: Database },
  { route: 'heroes', labelKey: 'navHeroesCodex', icon: Users },
  { route: 'rankings', labelKey: 'navRankings', icon: Trophy },
  { route: 'calculator', labelKey: 'navCalculator', icon: Calculator },
  { route: 'skins', labelKey: 'navSkinGallery', icon: Palette, badge: 'MOD' },
];

export function Sidebar({
  activeRoute,
  onSelectRoute,
  mobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const { t } = useI18n();

  const handlePick = (route: AppRoute) => {
    onSelectRoute(route);
    onCloseMobile();
  };

  return (
    <>
      {mobileOpen && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 z-40 bg-canvas/75 backdrop-blur-xs md:hidden"
        />
      )}

      <aside
        aria-label="Sidebar"
        className={`group/nav fixed bottom-0 left-0 top-16 z-50 flex flex-col border-r border-border bg-surface transition-[width,transform] duration-200 ease-out md:z-30 md:w-16 md:translate-x-0 md:hover:w-60 md:hover:shadow-2xl ${
          mobileOpen ? 'w-64 translate-x-0 shadow-2xl' : 'w-64 -translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-border px-4 py-3 md:hidden">
          <span className="text-xs font-bold uppercase tracking-wider text-text-secondary">
            {t('navSectionMain')}
          </span>
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label={t('drawerClose')}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-text-secondary hover:bg-surface-hover hover:text-text-primary"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <nav className="flex flex-1 flex-col gap-1 overflow-y-auto overflow-x-hidden py-3">
          <div className="flex h-6 shrink-0 items-center overflow-hidden whitespace-nowrap px-[22px] text-[11px] font-bold uppercase tracking-wider text-text-muted opacity-100 transition-opacity duration-150 md:opacity-0 md:group-hover/nav:opacity-100">
            {t('navSectionMain')}
          </div>

          {MAIN_NAV.map((item) => {
            const Icon = item.icon;
            const active = activeRoute === item.route;
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handlePick(item.route)}
                title={t(item.labelKey)}
                className={`flex h-11 w-full shrink-0 cursor-pointer items-center gap-3.5 overflow-hidden px-[22px] text-left text-sm font-semibold transition-colors duration-150 ${
                  active
                    ? 'bg-accent text-text-inverse'
                    : 'text-text-secondary hover:bg-surface-hover hover:text-text-primary'
                }`}
              >
                <span className="relative shrink-0">
                  <Icon className="h-5 w-5" />
                  {item.badge && !active && (
                    <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-accent" />
                  )}
                </span>
                <span className="flex flex-1 items-center justify-between gap-2 truncate whitespace-nowrap opacity-100 transition-opacity duration-150 md:opacity-0 md:group-hover/nav:opacity-100">
                  <span className="truncate">{t(item.labelKey)}</span>
                  {item.badge && (
                    <span
                      className={`rounded px-1.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wider ${
                        active
                          ? 'bg-canvas/20 text-text-inverse'
                          : 'bg-accent-soft text-accent'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </span>
              </button>
            );
          })}

          <div className="my-2 shrink-0 border-t border-border" />

          <div className="flex h-6 shrink-0 items-center overflow-hidden whitespace-nowrap px-[22px] text-[11px] font-bold uppercase tracking-wider text-text-muted opacity-100 transition-opacity duration-150 md:opacity-0 md:group-hover/nav:opacity-100">
            {t('navSectionTools')}
          </div>

          <a
            href="https://magiconline.net/"
            target="_blank"
            rel="noreferrer"
            title={t('navOfficialSite')}
            className="flex h-11 w-full shrink-0 items-center gap-3.5 overflow-hidden px-[22px] text-sm font-semibold text-text-secondary transition-colors duration-150 hover:bg-surface-hover hover:text-text-primary"
          >
            <Globe className="h-5 w-5 shrink-0 text-accent" />
            <span className="flex flex-1 items-center justify-between truncate whitespace-nowrap opacity-100 transition-opacity duration-150 md:opacity-0 md:group-hover/nav:opacity-100">
              <span>{t('navOfficialSite')}</span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-70" />
            </span>
          </a>

          <a
            href="https://discord.gg/K62z2BYvgK"
            target="_blank"
            rel="noreferrer"
            title={t('navDiscordOfficial')}
            className="flex h-11 w-full shrink-0 items-center gap-3.5 overflow-hidden px-[22px] text-sm font-semibold text-text-secondary transition-colors duration-150 hover:bg-surface-hover hover:text-text-primary"
          >
            <DiscordIcon className="h-5 w-5 shrink-0 text-accent" />
            <span className="flex flex-1 items-center justify-between truncate whitespace-nowrap opacity-100 transition-opacity duration-150 md:opacity-0 md:group-hover/nav:opacity-100">
              <span>{t('navDiscordOfficial')}</span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-70" />
            </span>
          </a>

          <a
            href="https://discord.gg/ZbvXq8Y6AX"
            target="_blank"
            rel="noreferrer"
            title={t('navDiscordVn')}
            className="flex h-11 w-full shrink-0 items-center gap-3.5 overflow-hidden px-[22px] text-sm font-semibold text-text-secondary transition-colors duration-150 hover:bg-surface-hover hover:text-text-primary"
          >
            <DiscordIcon className="h-5 w-5 shrink-0 text-accent" />
            <span className="flex flex-1 items-center justify-between truncate whitespace-nowrap opacity-100 transition-opacity duration-150 md:opacity-0 md:group-hover/nav:opacity-100">
              <span>{t('navDiscordVn')}</span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-70" />
            </span>
          </a>

          <a
            href="https://www.facebook.com/groups/dragon.mage.community"
            target="_blank"
            rel="noreferrer"
            title={t('navFacebookGroup')}
            className="flex h-11 w-full shrink-0 items-center gap-3.5 overflow-hidden px-[22px] text-sm font-semibold text-text-secondary transition-colors duration-150 hover:bg-surface-hover hover:text-text-primary"
          >
            <FacebookIcon className="h-5 w-5 shrink-0 text-accent" />
            <span className="flex flex-1 items-center justify-between truncate whitespace-nowrap opacity-100 transition-opacity duration-150 md:opacity-0 md:group-hover/nav:opacity-100">
              <span>{t('navFacebookGroup')}</span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-70" />
            </span>
          </a>

          <a
            href="https://github.com/Du0ngVanBa0/MagicOnline-AssetStudio/releases"
            target="_blank"
            rel="noreferrer"
            title={t('navStudio')}
            className="flex h-11 w-full shrink-0 items-center gap-3.5 overflow-hidden px-[22px] text-sm font-semibold text-text-secondary transition-colors duration-150 hover:bg-surface-hover hover:text-text-primary"
          >
            <Compass className="h-5 w-5 shrink-0 text-accent" />
            <span className="flex flex-1 items-center justify-between truncate whitespace-nowrap opacity-100 transition-opacity duration-150 md:opacity-0 md:group-hover/nav:opacity-100">
              <span>{t('navStudio')}</span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-70" />
            </span>
          </a>
        </nav>

        <div className="flex h-10 shrink-0 items-center justify-center overflow-hidden border-t border-border px-2">
          <div className="truncate whitespace-nowrap text-[10px] font-semibold text-text-muted">
            <span className="md:group-hover/nav:hidden">♥ DVB</span>
            <span className="hidden md:group-hover/nav:inline">{t('footerAuthor')}</span>
          </div>
        </div>
      </aside>
    </>
  );
}
