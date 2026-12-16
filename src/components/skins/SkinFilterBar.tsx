import { ArrowDownUp, Search, X } from 'lucide-react';
import type { SkinSortMode } from '../../engine/skinsData';
import { useI18n } from '../../i18n/useI18n';
import { SelectDropdown } from '../ui/SelectDropdown';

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

      <div className="shrink-0">
        <SelectDropdown<SkinSortMode>
          value={sort}
          onChange={onSortChange}
          icon={<ArrowDownUp className="h-3.5 w-3.5" />}
          options={[
            { value: 'newest', label: t('skinsSortNewest') },
            { value: 'name_asc', label: t('sortNameAsc') },
            { value: 'name_desc', label: t('skinsSortNameDesc') },
          ]}
        />
      </div>
    </div>
  );
}
