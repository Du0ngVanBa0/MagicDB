import { ExternalLink, Monitor, Palette, Smartphone } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { MOD_APK_DOWNLOAD_URL, MOD_PC_DOWNLOAD_URL } from '../config/appLinks';
import { SkinCard } from '../components/skins/SkinCard';
import { SkinFilterBar } from '../components/skins/SkinFilterBar';
import { SkinPreviewModal } from '../components/skins/SkinPreviewModal';
import { Pagination } from '../components/ui/Pagination';
import { SectionCard } from '../components/ui/SectionCard';
import {
  filterAndSortSkins,
  loadSkinsDataset,
  type SkinSortMode,
} from '../engine/skinsData';
import { useI18n } from '../i18n/useI18n';
import type { SkinRefEntry, SkinsDataset } from '../types/skins';

export function SkinsPage() {
  const { t } = useI18n();
  const [data, setData] = useState<SkinsDataset | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<SkinSortMode>('newest');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(24);
  const [selected, setSelected] = useState<SkinRefEntry | null>(null);

  useEffect(() => {
    let alive = true;
    loadSkinsDataset()
      .then((ds) => {
        if (alive) setData(ds);
      })
      .catch((err: unknown) => {
        if (alive) {
          setError(err instanceof Error ? err.message : String(err));
        }
      });
    return () => {
      alive = false;
    };
  }, []);

  const filtered = useMemo(() => {
    if (!data) return [];
    return filterAndSortSkins(data.skins, { query, sort });
  }, [data, query, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);

  const pageItems = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  }, [filtered, safePage, pageSize]);

  return (
    <div className="space-y-4">
      {error ? (
        <div className="rounded-2xl border border-mode-sss/40 bg-surface p-6 text-sm text-mode-sss">
          {error}
        </div>
      ) : !data ? (
        <div className="flex min-h-[260px] flex-col items-center justify-center rounded-2xl border border-border bg-surface p-8 text-center">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-border border-t-accent" />
          <p className="mt-3 text-sm font-semibold text-text-primary">
            {t('loadingEngine')}
          </p>
        </div>
      ) : (
        <SectionCard
          title={t('skinsSectionTab')}
          icon={<Palette className="h-4 w-4" />}
          headerRight={
            <div className="flex flex-wrap items-center justify-end gap-2">
              <span className="font-mono text-xs font-bold text-text-secondary">
                {filtered.length.toLocaleString()} {t('skinsUnit')}
              </span>
              <a
                href={MOD_PC_DOWNLOAD_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-7 items-center gap-1 rounded-lg bg-accent px-2.5 text-[11px] font-extrabold text-text-inverse transition-colors duration-150 hover:bg-accent-hover"
              >
                <Monitor className="h-3 w-3 shrink-0" />
                <span className="hidden sm:inline">{t('skinsOpenStudioCta')}</span>
                <span className="sm:hidden">PC</span>
                <ExternalLink className="h-3 w-3 shrink-0" />
              </a>
              <a
                href={MOD_APK_DOWNLOAD_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-7 items-center gap-1 rounded-lg border border-accent/50 bg-accent-soft px-2.5 text-[11px] font-extrabold text-accent transition-colors duration-150 hover:bg-accent hover:text-text-inverse"
              >
                <Smartphone className="h-3 w-3 shrink-0" />
                <span className="hidden sm:inline">{t('skinsOpenApkCta')}</span>
                <span className="sm:hidden">APK</span>
                <ExternalLink className="h-3 w-3 shrink-0" />
              </a>
            </div>
          }
        >
          <div className="space-y-4">
            <SkinFilterBar
              query={query}
              onQueryChange={(q) => {
                setQuery(q);
                setPage(1);
              }}
              sort={sort}
              onSortChange={(s) => {
                setSort(s);
                setPage(1);
              }}
            />

            {pageItems.length === 0 ? (
              <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-canvas/50 px-6 py-14 text-center">
                <p className="text-base font-bold text-text-primary">
                  {t('skinsEmptyTitle')}
                </p>
                <p className="mt-1 max-w-md text-xs text-text-secondary">
                  {t('skinsEmptyDesc')}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    setPage(1);
                  }}
                  className="mt-4 inline-flex h-9 cursor-pointer items-center rounded-xl bg-accent px-4 text-xs font-bold text-text-inverse hover:bg-accent-hover"
                >
                  {t('resetFilters')}
                </button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5">
                  {pageItems.map((skin) => (
                    <SkinCard
                      key={skin.id}
                      skin={skin}
                      onPreview={setSelected}
                    />
                  ))}
                </div>

                <Pagination
                  page={safePage}
                  totalPages={totalPages}
                  totalItems={filtered.length}
                  pageSize={pageSize}
                  onPageChange={(p) => {
                    setPage(p);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  onPageSizeChange={(n) => {
                    setPageSize(n);
                    setPage(1);
                  }}
                />
              </>
            )}
          </div>
        </SectionCard>
      )}

      <SkinPreviewModal skin={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
