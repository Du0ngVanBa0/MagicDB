import { Crown, Loader2, Trophy } from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { PodiumCards } from '../components/rankings/PodiumCards';
import { RankingList } from '../components/rankings/RankingList';
import { ServerTabsBar } from '../components/rankings/ServerTabsBar';
import { Pagination } from '../components/ui/Pagination';
import { SectionCard } from '../components/ui/SectionCard';
import { buildRankingEntries, fetchRankingsData } from '../engine/rankingsApi';
import { useI18n } from '../i18n/useI18n';
import type {
  Leader7StarMap,
  RankingSortMode,
  RankingsPayload,
} from '../types/rankings';

export function RankingsPage() {
  const { t } = useI18n();
  const [payload, setPayload] = useState<RankingsPayload | null>(null);
  const [leaderMap, setLeaderMap] = useState<Leader7StarMap | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  const [selectedServer, setSelectedServer] = useState<string>('ALL');
  const [sortMode, setSortMode] = useState<RankingSortMode>('power');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(24);

  const boardTopRef = useRef<HTMLDivElement>(null);

  const loadData = useCallback(async (force = false) => {
    setRefreshing(true);
    try {
      const data = await fetchRankingsData(force);
      setPayload(data.payload);
      setLeaderMap(data.leaderMap);
      setLoadError(null);
    } catch (err: unknown) {
      setLoadError(err instanceof Error ? err.message : String(err));
    } finally {
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    void loadData(false);
  }, [loadData]);

  const entries = useMemo(() => {
    if (!payload || !leaderMap) return [];
    return buildRankingEntries(payload, selectedServer, sortMode, leaderMap);
  }, [payload, leaderMap, selectedServer, sortMode]);

  const showPodium = entries.length >= 3;

  const listEntries = useMemo(
    () => (showPodium ? entries.slice(3) : entries),
    [entries, showPodium],
  );

  const totalPages = Math.max(1, Math.ceil(listEntries.length / pageSize));
  const safePage = Math.min(page, totalPages);

  useEffect(() => {
    setPage(1);
  }, [selectedServer, sortMode, pageSize]);

  const pagedEntries = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return listEntries.slice(start, start + pageSize);
  }, [listEntries, safePage, pageSize]);

  const handlePageChange = useCallback((next: number) => {
    setPage(next);
    boardTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  if (loadError && !payload) {
    return (
      <div className="rounded-2xl border border-rarity-6/40 bg-surface p-6 text-center">
        <p className="text-sm font-bold text-rarity-6">{loadError}</p>
      </div>
    );
  }

  if (!payload || !leaderMap) {
    return (
      <div className="flex min-h-[55vh] flex-col items-center justify-center gap-3 text-center">
        <Loader2 className="h-9 w-9 animate-spin text-accent" />
        <p className="text-base font-bold text-text-primary">{t('loadingEngine')}</p>
        <p className="text-xs text-text-secondary">{t('loadingSub')}</p>
      </div>
    );
  }

  const showServerBadge = selectedServer === 'ALL';

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-extrabold tracking-tight text-text-primary sm:text-3xl">
          {t('rankTitle')}
        </h1>
        <p className="max-w-2xl text-xs text-text-secondary sm:text-sm">
          {t('rankSubtitle')}
        </p>
      </div>

      <ServerTabsBar
        payload={payload}
        selectedServer={selectedServer}
        onSelectServer={setSelectedServer}
        sortMode={sortMode}
        onSortModeChange={setSortMode}
        refreshing={refreshing}
        onRefresh={() => void loadData(true)}
      />

      {showPodium && (
        <SectionCard title={t('rankTopSection')} icon={<Crown className="h-4 w-4" />}>
          <PodiumCards
            entries={entries}
            showServerBadge={showServerBadge}
            sortMode={sortMode}
          />
        </SectionCard>
      )}

      <div ref={boardTopRef} className="scroll-mt-20">
        <SectionCard
          title={t('rankBoardSection')}
          icon={<Trophy className="h-4 w-4" />}
          headerRight={
            <span className="rounded-lg border border-border bg-canvas px-2.5 py-1 text-xs font-semibold text-text-secondary">
              {entries.length.toLocaleString()} {t('rankPlayers').toLowerCase()}
            </span>
          }
        >
          <div className="flex flex-col gap-3.5">
            <RankingList
              entries={pagedEntries}
              showServerBadge={showServerBadge}
              sortMode={sortMode}
            />

            {listEntries.length > pageSize && (
              <Pagination
                page={safePage}
                totalPages={totalPages}
                totalItems={listEntries.length}
                pageSize={pageSize}
                onPageChange={handlePageChange}
                onPageSizeChange={setPageSize}
              />
            )}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
