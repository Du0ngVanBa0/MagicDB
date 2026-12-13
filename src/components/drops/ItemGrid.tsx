import { ChevronRight, RotateCcw, SearchX, Star } from 'lucide-react';
import { memo } from 'react';
import { useI18n } from '../../i18n/useI18n';
import type { ItemQueryResult, ViewMode } from '../../types/drops';
import { ItemAvatar } from '../ui/ItemAvatar';
import { ModeBadge } from '../ui/ModeBadge';

interface ItemGridProps {
  items: ItemQueryResult[];
  viewMode: ViewMode;
  selectedKey: string | null;
  onSelect: (item: ItemQueryResult) => void;
  onResetFilters: () => void;
}

const STAR_TEXT_CLS: Record<number, string> = {
  7: 'text-rarity-7',
  6: 'text-rarity-6',
  5: 'text-rarity-5',
  4: 'text-rarity-4',
  3: 'text-rarity-3',
  2: 'text-rarity-2',
  1: 'text-rarity-1',
};

const GridCard = memo(function GridCard({
  item,
  selected,
  onSelect,
}: {
  item: ItemQueryResult;
  selected: boolean;
  onSelect: (item: ItemQueryResult) => void;
}) {
  const { t } = useI18n();
  const starCls = STAR_TEXT_CLS[item.star] ?? 'text-text-secondary';

  return (
    <button
      type="button"
      onClick={() => onSelect(item)}
      className={`group flex cursor-pointer flex-col items-center rounded-xl border bg-canvas p-3 text-center transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-accent ${
        selected
          ? 'border-accent ring-1 ring-accent'
          : 'border-border hover:border-accent/60 hover:bg-surface-elevated/60'
      }`}
    >
      <ItemAvatar
        icon={item.icon}
        star={item.star}
        kind={item.kind}
        name={item.name}
        size="md"
      />

      <div className="mt-2.5 flex items-center gap-1 text-[11px] font-bold">
        <span className={starCls}>{item.star}★</span>
        <span className="text-text-muted">·</span>
        <span className="font-mono text-text-secondary">
          {item.matchedCount} {t('stagesUnit')}
        </span>
      </div>

      <h3 className="mt-1 h-5 w-full truncate text-xs font-bold leading-5 text-text-primary group-hover:text-accent sm:text-sm">
        {item.name}
      </h3>

      <div className="mt-2 flex min-h-[22px] flex-wrap items-center justify-center gap-1">
        {item.normalCount > 0 && (
          <span className="rounded bg-mode-normal-soft px-1.5 py-0.5 font-mono text-[10px] font-bold text-mode-normal">
            N:{item.normalCount}
          </span>
        )}
        {item.hardCount > 0 && (
          <span className="rounded bg-mode-hard-soft px-1.5 py-0.5 font-mono text-[10px] font-bold text-mode-hard">
            H:{item.hardCount}
          </span>
        )}
        {item.sssCount > 0 && (
          <span className="rounded bg-mode-sss-soft px-1.5 py-0.5 font-mono text-[10px] font-bold text-mode-sss">
            S:{item.sssCount}
          </span>
        )}
      </div>
    </button>
  );
});

const ListRow = memo(function ListRow({
  item,
  selected,
  onSelect,
}: {
  item: ItemQueryResult;
  selected: boolean;
  onSelect: (item: ItemQueryResult) => void;
}) {
  const { t } = useI18n();
  const starCls = STAR_TEXT_CLS[item.star] ?? 'text-text-secondary';

  return (
    <button
      type="button"
      onClick={() => onSelect(item)}
      className={`group flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl border bg-canvas px-3 py-2.5 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-accent ${
        selected
          ? 'border-accent ring-1 ring-accent'
          : 'border-border hover:border-border-hover hover:bg-surface-elevated/50'
      }`}
    >
      <div className="flex min-w-0 items-center gap-3">
        <ItemAvatar
          icon={item.icon}
          star={item.star}
          kind={item.kind}
          name={item.name}
          size="sm"
        />
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className={`inline-flex items-center gap-0.5 text-xs font-bold ${starCls}`}>
              {item.star}
              <Star className="h-3 w-3 fill-current" />
            </span>
            <h3 className="truncate text-sm font-bold text-text-primary group-hover:text-accent">
              {item.name}
            </h3>
          </div>
          <div className="mt-1 flex flex-wrap items-center gap-1.5">
            <span className="font-mono text-[11px] text-text-muted">#{item.tid}</span>
            {item.normalCount > 0 && <ModeBadge diff={1} compact />}
            {item.hardCount > 0 && <ModeBadge diff={2} compact />}
            {item.sssCount > 0 && <ModeBadge diff={3} compact />}
          </div>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <span className="rounded-lg border border-border bg-surface px-2.5 py-1 font-mono text-xs font-bold text-text-primary">
          {item.matchedCount} {t('stagesUnit')}
        </span>
        <ChevronRight className="h-4 w-4 text-text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-accent" />
      </div>
    </button>
  );
});

export function ItemGrid({
  items,
  viewMode,
  selectedKey,
  onSelect,
  onResetFilters,
}: ItemGridProps) {
  const { t } = useI18n();

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-canvas px-4 py-14 text-center">
        <SearchX className="h-10 w-10 text-text-muted" />
        <h3 className="mt-3 text-base font-bold text-text-primary">{t('noResultsTitle')}</h3>
        <p className="mt-1 max-w-md text-xs text-text-secondary sm:text-sm">
          {t('noResultsDesc')}
        </p>
        <button
          type="button"
          onClick={onResetFilters}
          className="mt-4 inline-flex h-10 cursor-pointer items-center gap-2 rounded-full bg-accent px-5 text-xs font-bold text-text-inverse transition-colors hover:bg-accent-hover"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>{t('resetFilters')}</span>
        </button>
      </div>
    );
  }

  if (viewMode === 'list') {
    return (
      <div className="flex flex-col gap-2">
        {items.map((item) => (
          <ListRow
            key={item.key}
            item={item}
            selected={item.key === selectedKey}
            onSelect={onSelect}
          />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
      {items.map((item) => (
        <GridCard
          key={item.key}
          item={item}
          selected={item.key === selectedKey}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
}
