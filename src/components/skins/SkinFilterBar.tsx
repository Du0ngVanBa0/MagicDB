import { ArrowDownAZ, ArrowUpZA, Search, X } from 'lucide-react';
import type { SkinSortMode } from '../../engine/skinsData';
import { useI18n } from '../../i18n/useI18n';

interface SkinFilterBarProps {
  query: string;
  onQueryChange: (q: string) => void;
  sort: SkinSortMode;
  onSortChange: (s: SkinSortMode) => void;
}

export function SkinFilterBar({
  query,
  onQueryChange,
  sort,
  onSortChange,
}: SkinFilterBarProps) {
  const { t } = useI18n();

  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
      <div className="relative w-full sm:max-w-md">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
        <input
          type="text"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder={t('skinsSearchPlaceholder')}
          className="h-9 w-full rounded-xl border border-border bg-canvas pl-9 pr-8 text-xs text-text-primary placeholder:text-text-muted focus:border-accent focus:outline-none sm:text-sm"
        />
        {query && (
          <button
            type="button"
            onClick={() => onQueryChange('')}
            aria-label={t('clearSearch')}
            className="absolute right-2 top-1/2 flex h-6 w-6 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md text-text-muted hover:bg-surface-hover hover:text-text-primary"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      <div className="flex shrink-0 items-center gap-1.5">
        <button
          type="button"
          onClick={() => onSortChange('name_asc')}
          className={`inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-xl border px-3 text-xs font-bold transition-colors duration-150 ${
            sort === 'name_asc'
              ? 'border-accent bg-accent text-text-inverse'
              : 'border-border bg-canvas text-text-secondary hover:border-border-hover hover:text-text-primary'
          }`}
        >
          <ArrowDownAZ className="h-4 w-4 shrink-0" />
          <span>A → Z</span>
        </button>
        <button
          type="button"
          onClick={() => onSortChange('name_desc')}
          className={`inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-xl border px-3 text-xs font-bold transition-colors duration-150 ${
            sort === 'name_desc'
              ? 'border-accent bg-accent text-text-inverse'
              : 'border-border bg-canvas text-text-secondary hover:border-border-hover hover:text-text-primary'
          }`}
        >
          <ArrowUpZA className="h-4 w-4 shrink-0" />
          <span>Z → A</span>
        </button>
      </div>
    </div>
  );
}
