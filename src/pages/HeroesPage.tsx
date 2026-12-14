import { Loader2, Users } from 'lucide-react';
import { useCallback, useDeferredValue, useEffect, useMemo, useState } from 'react';
import { HeroCard } from '../components/heroes/HeroCard';
import { HeroDetailModal } from '../components/heroes/HeroDetailModal';
import { HeroFilterBar } from '../components/heroes/HeroFilterBar';
import { Pagination } from '../components/ui/Pagination';
import { SectionCard } from '../components/ui/SectionCard';
import { filterAndSortHeroes, loadHeroesDb } from '../engine/heroesData';
import { useI18n } from '../i18n/useI18n';
import type { ViewMode } from '../types/drops';
import type {
  HeroFullEntry,
  HeroSortMode,
  ResolvedHeroesDb,
} from '../types/heroes';

export function HeroesPage() {
  const { t } = useI18n();
  const [db, setDb] = useState<ResolvedHeroesDb | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [star, setStar] = useState<number>(0);
  const [career, setCareer] = useState<number>(0);
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<HeroSortMode>('star_desc');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(24);
  const [selectedHero, setSelectedHero] = useState<HeroFullEntry | null>(null);

  const deferredQuery = useDeferredValue(query);

  useEffect(() => {
    let alive = true;
    loadHeroesDb()
      .then((loaded) => {
        if (alive) setDb(loaded);
      })
      .catch((err: unknown) => {
        if (alive) setLoadError(err instanceof Error ? err.message : String(err));
      });
    return () => {
      alive = false;
    };
  }, []);

  const filtered = useMemo(
    () => (db ? filterAndSortHeroes(db, { star, career, query: deferredQuery, sort }) : []),
    [db, star, career, deferredQuery, sort],
  );

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const pagedHeroes = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  }, [filtered, safePage, pageSize]);

  const siblingForms = useMemo(() => {
    if (!db || !selectedHero) return [];
    const key = selectedHero.roleId > 0 ? selectedHero.roleId : -selectedHero.id;
    return db.formsByRoleId.get(key) ?? [selectedHero];
  }, [db, selectedHero]);

  const handleSelectHero = useCallback((hero: HeroFullEntry) => {
    setSelectedHero(hero);
  }, []);

  const handleJumpRole = useCallback(
    (roleId: number) => {
      if (!db) return;
      const forms = db.formsByRoleId.get(roleId);
      if (forms && forms.length > 0) {
        setSelectedHero(forms[forms.length - 1]!);
      }
    },
    [db],
  );

  const handleReset = useCallback(() => {
    setStar(0);
    setCareer(0);
    setQuery('');
    setSort('star_desc');
    setPage(1);
  }, []);

  if (loadError) {
    return (
      <div className="rounded-2xl border border-rarity-6/40 bg-surface p-6 text-center">
        <p className="text-sm font-bold text-rarity-6">{loadError}</p>
      </div>
    );
  }

  if (!db) {
    return (
      <div className="flex min-h-[55vh] flex-col items-center justify-center gap-3 text-center">
        <Loader2 className="h-9 w-9 animate-spin text-accent" />
        <p className="text-base font-bold text-text-primary">
          {t('loadingEngine')}
        </p>
        <p className="text-xs text-text-secondary">{t('loadingSub')}</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-extrabold tracking-tight text-text-primary sm:text-3xl">
          {t('heroesTitle')}
        </h1>
        <p className="max-w-2xl text-xs text-text-secondary sm:text-sm">
          {t('heroesSubtitle')}
        </p>
      </div>

      <SectionCard
        title={t('heroesSectionTab')}
        icon={<Users className="h-4 w-4" />}
        headerRight={
          <span className="font-mono text-xs font-bold text-text-secondary">
            {filtered.length} {t('heroesUnit')}
          </span>
        }
      >
        <div className="flex flex-col gap-4">
          <HeroFilterBar
            query={query}
            onQueryChange={(next) => { setQuery(next); setPage(1); }}
            star={star}
            starsAvailable={db.starsAvailable}
            onStarChange={(next) => { setStar(next); setPage(1); }}
            career={career}
            onCareerChange={(next) => { setCareer(next); setPage(1); }}
            sort={sort}
            onSortChange={(next) => { setSort(next); setPage(1); }}
            viewMode={viewMode}
            onViewModeChange={setViewMode}
          />

          {pagedHeroes.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-2 rounded-xl border border-border bg-canvas/50 py-12 text-center">
              <p className="text-sm font-bold text-text-primary">
                {t('heroesEmptyTitle')}
              </p>
              <p className="text-xs text-text-secondary">
                {t('heroesEmptyDesc')}
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="mt-2 inline-flex h-9 cursor-pointer items-center rounded-lg bg-accent px-4 text-xs font-bold text-text-inverse transition-colors hover:bg-accent-hover"
              >
                {t('resetFilters')}
              </button>
            </div>
          ) : (
            <div
              className={
                viewMode === 'grid'
                  ? 'grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3'
                  : 'flex flex-col gap-2'
              }
            >
              {pagedHeroes.map((hero) => {
                const key = hero.roleId > 0 ? hero.roleId : -hero.id;
                const formsCount = db.formsByRoleId.get(key)?.length ?? 1;
                return (
                  <HeroCard
                    key={hero.id}
                    hero={hero}
                    formsCount={formsCount}
                    viewMode={viewMode}
                    onSelect={handleSelectHero}
                  />
                );
              })}
            </div>
          )}

          <Pagination
            page={safePage}
            totalPages={totalPages}
            totalItems={filtered.length}
            pageSize={pageSize}
            onPageChange={(next) => {
              setPage(next);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onPageSizeChange={(nextSize) => {
              setPageSize(nextSize);
              setPage(1);
            }}
          />
        </div>
      </SectionCard>

      <HeroDetailModal
        hero={selectedHero}
        siblingForms={siblingForms}
        onClose={() => setSelectedHero(null)}
        onSelectForm={setSelectedHero}
        onJumpRole={handleJumpRole}
      />
    </div>
  );
}
