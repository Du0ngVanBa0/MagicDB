import { ArrowDownUp, LayoutGrid, List, Shield } from 'lucide-react';
import { useI18n } from '../../i18n/useI18n';
import type { ViewMode } from '../../types/drops';
import type { HeroSortMode } from '../../types/heroes';
import { RarityPill } from '../ui/RarityPill';
import { SearchInput } from '../ui/SearchInput';
import { SegmentedToggle } from '../ui/SegmentedToggle';
import { SelectDropdown } from '../ui/SelectDropdown';

interface HeroFilterBarProps {
  query: string;
  onQueryChange: (next: string) => void;
  star: number;
  starsAvailable: number[];
  onStarChange: (next: number) => void;
  career: number;
  onCareerChange: (next: number) => void;
  sort: HeroSortMode;
  onSortChange: (next: HeroSortMode) => void;
  viewMode: ViewMode;
  onViewModeChange: (next: ViewMode) => void;
}

export function HeroFilterBar({
  query,
  onQueryChange,
  star,
  starsAvailable,
  onStarChange,
  career,
  onCareerChange,
  sort,
  onSortChange,
  viewMode,
  onViewModeChange,
}: HeroFilterBarProps) {
  const { t } = useI18n();

  return (
    <div className="flex flex-col gap-3">
      <SearchInput
        value={query}
        onChange={onQueryChange}
        placeholder={t('heroesSearchPlaceholder')}
      />

      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => onStarChange(0)}
            className={`inline-flex h-8 cursor-pointer items-center justify-center rounded-lg border px-2.5 text-xs font-bold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-accent ${
              star === 0
                ? 'border-accent bg-accent text-text-inverse'
                : 'border-border bg-canvas text-text-secondary hover:border-border-hover hover:text-text-primary'
            }`}
          >
            {t('catAll')}
          </button>
          {starsAvailable.map((s) => (
            <RarityPill
              key={s}
              star={s}
              active={star === s}
              onClick={() => onStarChange(star === s ? 0 : s)}
            />
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <SelectDropdown<string>
            value={String(career)}
            onChange={(v) => onCareerChange(Number(v))}
            icon={<Shield className="h-3.5 w-3.5" />}
            options={[
              { value: '0', label: t('heroCareerAll') },
              { value: '1', label: t('heroCareerAttack') },
              { value: '2', label: t('heroCareerMagic') },
              { value: '3', label: t('heroCareerDefense') },
              { value: '4', label: t('heroCareerPower') },
            ]}
          />

          <SelectDropdown<HeroSortMode>
            value={sort}
            onChange={onSortChange}
            icon={<ArrowDownUp className="h-3.5 w-3.5" />}
            options={[
              { value: 'star_desc', label: t('sortStarDesc') },
              { value: 'name_asc', label: t('sortNameAsc') },
              { value: 'hp_desc', label: t('heroSortHp') },
              { value: 'atk_desc', label: t('heroSortAtk') },
              { value: 'def_desc', label: t('heroSortDef') },
              { value: 'mp_desc', label: t('heroSortMp') },
            ]}
          />

          <SegmentedToggle<ViewMode>
            value={viewMode}
            onChange={onViewModeChange}
            options={[
              {
                value: 'grid',
                label: t('viewGrid'),
                icon: <LayoutGrid className="h-4 w-4" />,
              },
              {
                value: 'list',
                label: t('viewList'),
                icon: <List className="h-4 w-4" />,
              },
            ]}
          />
        </div>
      </div>
    </div>
  );
}
