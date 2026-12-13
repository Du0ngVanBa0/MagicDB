import { Database, Loader2 } from 'lucide-react';
import { useCallback, useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import { FilterToolbar } from '../components/drops/FilterToolbar';
import { ItemGrid } from '../components/drops/ItemGrid';
import { StageDrawerModal } from '../components/drops/StageDrawerModal';
import { Pagination } from '../components/ui/Pagination';
import { SearchInput } from '../components/ui/SearchInput';
import { SectionCard } from '../components/ui/SectionCard';
import { loadDropEngine, type WasmDropService } from '../engine/wasmBridge';
import { useI18n } from '../i18n/useI18n';
import type {
  DifficultyMode,
  ItemKind,
  ItemQueryResult,
  SortMode,
  ViewMode,
} from '../types/drops';

interface DropLookupPageProps {
  kind: ItemKind;
  onKindChange: (next: ItemKind) => void;
}

export function DropLookupPage({ kind, onKindChange }: DropLookupPageProps) {
  const { locale, t } = useI18n();
  const [engine, setEngine] = useState<WasmDropService | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);
  const [star, setStar] = useState(0);
  const [diff, setDiff] = useState<DifficultyMode>(0);
  const [sortMode, setSortMode] = useState<SortMode>('star_desc');
  const [includeBonus, setIncludeBonus] = useState(false);
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(24);
  const [selectedItem, setSelectedItem] = useState<ItemQueryResult | null>(null);

  const sectionTopRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let alive = true;
    loadDropEngine()
      .then((svc) => {
        if (!alive) return;
        setEngine(svc);
      })
      .catch((err: unknown) => {
        if (!alive) return;
        setLoadError(err instanceof Error ? err.message : String(err));
      });
    return () => {
      alive = false;
    };
  }, []);

  const queryRes = useMemo(() => {
    if (!engine) return { items: [], elapsedMs: 0 };
    return engine.queryItems(deferredQuery, kind, star, diff, includeBonus, sortMode);
  }, [engine, deferredQuery, kind, star, diff, includeBonus, sortMode]);

  const totalPages = Math.max(1, Math.ceil(queryRes.items.length / pageSize));
  const safePage = Math.min(page, totalPages);

  useEffect(() => {
    setPage(1);
  }, [deferredQuery, kind, star, diff, includeBonus, sortMode, pageSize]);

  const pagedItems = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return queryRes.items.slice(start, start + pageSize);
  }, [queryRes.items, safePage, pageSize]);

  const selectedStages = useMemo(() => {
    if (!engine || !selectedItem) return [];
    return engine.getItemStages(selectedItem.key, diff, includeBonus);
  }, [engine, selectedItem, diff, includeBonus]);

  const handlePageChange = useCallback((next: number) => {
    setPage(next);
    sectionTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const handleResetFilters = useCallback(() => {
    setQuery('');
    setStar(0);
    setDiff(0);
    setIncludeBonus(false);
    setPage(1);
    onKindChange(7);
  }, [onKindChange]);

  const handleCopy = useCallback(() => {
    if (!engine || !selectedItem) return '';
    return engine.formatCopyText(selectedItem.key, diff, includeBonus, locale);
  }, [engine, selectedItem, diff, includeBonus, locale]);

  const handleJumpItem = useCallback(
    (itemKey: string) => {
      if (!engine) return;
      const all = engine.queryItems('', 0, 0, 0, true, 'star_desc').items;
      const found = all.find((x) => x.key === itemKey);
      if (found) setSelectedItem(found);
    },
    [engine],
  );

  if (loadError) {
    return (
      <div className="rounded-2xl border border-rarity-6/40 bg-surface p-6 text-center">
        <p className="text-sm font-bold text-rarity-6">{loadError}</p>
      </div>
    );
  }

  if (!engine) {
    return (
      <div className="flex min-h-[55vh] flex-col items-center justify-center gap-3 text-center">
        <Loader2 className="h-9 w-9 animate-spin text-accent" />
        <h2 className="text-base font-bold text-text-primary">{t('loadingEngine')}</h2>
        <p className="text-xs text-text-secondary sm:text-sm">{t('loadingSub')}</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold tracking-tight text-text-primary sm:text-2xl">
        {t('pageTitle')}
      </h1>

      <SearchInput value={query} onChange={setQuery} />

      <div ref={sectionTopRef} className="scroll-mt-20">
        <SectionCard
          title={`${t('resultsSectionTab')} (${queryRes.items.length})`}
          icon={<Database className="h-4 w-4" />}
        >
          <div className="space-y-4">
            <FilterToolbar
              kind={kind}
              onKindChange={onKindChange}
              diff={diff}
              onDiffChange={setDiff}
              star={star}
              onStarChange={setStar}
              sortMode={sortMode}
              onSortChange={setSortMode}
              includeBonus={includeBonus}
              onIncludeBonusChange={setIncludeBonus}
              viewMode={viewMode}
              onViewModeChange={setViewMode}
            />

            <ItemGrid
              items={pagedItems}
              viewMode={viewMode}
              selectedKey={selectedItem?.key ?? null}
              onSelect={setSelectedItem}
              onResetFilters={handleResetFilters}
            />

            <Pagination
              page={safePage}
              totalPages={totalPages}
              totalItems={queryRes.items.length}
              pageSize={pageSize}
              onPageChange={handlePageChange}
              onPageSizeChange={setPageSize}
            />
          </div>
        </SectionCard>
      </div>

      <StageDrawerModal
        item={selectedItem}
        stages={selectedStages}
        onClose={() => setSelectedItem(null)}
        onCopy={handleCopy}
        onJumpItem={handleJumpItem}
      />
    </div>
  );
}
