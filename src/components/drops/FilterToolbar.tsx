import { ArrowUpDown, Gift, LayoutGrid, List } from 'lucide-react';
import { useI18n } from '../../i18n/useI18n';
import type { DifficultyMode, ItemKind, SortMode, ViewMode } from '../../types/drops';
import { RarityPill } from '../ui/RarityPill';
import { SegmentedToggle } from '../ui/SegmentedToggle';
import { SelectDropdown } from '../ui/SelectDropdown';

interface FilterToolbarProps {
  kind: ItemKind;
  onKindChange: (k: ItemKind) => void;
  diff: DifficultyMode;
  onDiffChange: (d: DifficultyMode) => void;
  star: number;
  onStarChange: (s: number) => void;
  sortMode: SortMode;
  onSortChange: (s: SortMode) => void;
  includeBonus: boolean;
  onIncludeBonusChange: (v: boolean) => void;
  viewMode: ViewMode;
  onViewModeChange: (v: ViewMode) => void;
}

const STARS = [7, 6, 5, 4, 3, 2, 1];

export function FilterToolbar({
  kind,
  onKindChange,
  diff,
  onDiffChange,
  star,
  onStarChange,
  sortMode,
  onSortChange,
  includeBonus,
  onIncludeBonusChange,
  viewMode,
  onViewModeChange,
}: FilterToolbarProps) {
  const { t } = useI18n();

  const categories: Array<{ value: ItemKind; label: string }> = [
    { value: 7, label: t('catFragments') },
    { value: 4, label: t('catHeroes') },
    { value: 5, label: t('catEquipment') },
    { value: 6, label: t('catProps') },
    { value: 0, label: t('catAll') },
  ];

  const difficulties: Array<{ value: DifficultyMode; label: string; activeCls: string }> = [
    {
      value: 0,
      label: t('modeAllTitle'),
      activeCls: 'border-accent bg-accent-soft text-accent',
    },
    {
      value: 1,
      label: 'Normal',
      activeCls: 'border-mode-normal bg-mode-normal-soft text-mode-normal',
    },
    {
      value: 2,
      label: 'Hard / Elite',
      activeCls: 'border-mode-hard bg-mode-hard-soft text-mode-hard',
    },
    {
      value: 3,
      label: 'Nightmare (SSS)',
      activeCls: 'border-mode-sss bg-mode-sss-soft text-mode-sss',
    },
  ];

  return (
    <div className="flex flex-col gap-2.5">
      {/* Row 1: Category pills + Compact Difficulty pills */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
          {categories.map((cat) => {
            const active = kind === cat.value;
            return (
              <button
                key={cat.value}
                type="button"
                onClick={() => onKindChange(cat.value)}
                className={`h-9 shrink-0 cursor-pointer rounded-lg border px-3 text-xs font-semibold transition-colors duration-150 ${
                  active
                    ? 'border-accent bg-accent text-text-inverse'
                    : 'border-border bg-canvas text-text-secondary hover:border-border-hover hover:text-text-primary'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
          {difficulties.map((d) => {
            const active = diff === d.value;
            return (
              <button
                key={d.value}
                type="button"
                onClick={() => onDiffChange(d.value)}
                aria-pressed={active}
                className={`h-8 shrink-0 cursor-pointer rounded-lg border px-2.5 text-xs font-semibold transition-colors duration-150 ${
                  active
                    ? d.activeCls
                    : 'border-border bg-canvas text-text-secondary hover:border-border-hover hover:text-text-primary'
                }`}
              >
                {d.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Row 2: Rarity stars + Bonus + Custom Sort Dropdown + Grid/List */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {STARS.map((st) => (
            <RarityPill
              key={st}
              star={st}
              active={star === st}
              onClick={() => onStarChange(star === st ? 0 : st)}
            />
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onIncludeBonusChange(!includeBonus)}
            aria-pressed={includeBonus}
            className={`inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border px-3 text-xs font-semibold transition-colors ${
              includeBonus
                ? 'border-accent bg-accent-soft text-accent'
                : 'border-border bg-canvas text-text-secondary hover:border-border-hover hover:text-text-primary'
            }`}
          >
            <Gift className="h-3.5 w-3.5 shrink-0" />
            <span className="whitespace-nowrap">{t('includeBonus')}</span>
          </button>

          <SelectDropdown<SortMode>
            value={sortMode}
            onChange={onSortChange}
            icon={<ArrowUpDown className="h-3.5 w-3.5" />}
            options={[
              { value: 'star_desc', label: t('sortStarDesc') },
              { value: 'stages_desc', label: t('sortStagesDesc') },
              { value: 'name_asc', label: t('sortNameAsc') },
            ]}
          />

          <SegmentedToggle<ViewMode>
            value={viewMode}
            onChange={onViewModeChange}
            options={[
              { value: 'grid', label: t('viewGrid'), icon: <LayoutGrid className="h-4 w-4" /> },
              { value: 'list', label: t('viewList'), icon: <List className="h-4 w-4" /> },
            ]}
          />
        </div>
      </div>
    </div>
  );
}
