import { memo } from 'react';
import { useI18n } from '../../i18n/useI18n';
import type { HeroFullEntry } from '../../types/heroes';
import { ItemAvatar } from '../ui/ItemAvatar';
import { StarBadge } from '../ui/RarityPill';

interface HeroCardProps {
  hero: HeroFullEntry;
  formsCount: number;
  viewMode: 'grid' | 'list';
  onSelect: (hero: HeroFullEntry) => void;
}

const CAREER_STYLE: Record<number, string> = {
  1: 'bg-rarity-6/12 text-rarity-6',
  2: 'bg-rarity-4/14 text-rarity-4',
  3: 'bg-rarity-3/14 text-rarity-3',
  4: 'bg-rarity-2/14 text-rarity-2',
};

function getCareerKey(career: number) {
  if (career === 1) return 'heroCareerAttack' as const;
  if (career === 2) return 'heroCareerMagic' as const;
  if (career === 3) return 'heroCareerDefense' as const;
  if (career === 4) return 'heroCareerPower' as const;
  return 'heroCareerOther' as const;
}

export const HeroCard = memo(function HeroCard({
  hero,
  formsCount,
  viewMode,
  onSelect,
}: HeroCardProps) {
  const { t } = useI18n();
  const careerCls = CAREER_STYLE[hero.career] ?? 'bg-surface-elevated text-text-secondary';

  if (viewMode === 'list') {
    return (
      <button
        type="button"
        onClick={() => onSelect(hero)}
        className="flex w-full cursor-pointer items-center gap-3 rounded-xl border border-border bg-canvas/70 px-3 py-2.5 text-left transition-colors duration-150 hover:border-border-hover hover:bg-surface-hover/60 focus-visible:outline-2 focus-visible:outline-accent"
      >
        <ItemAvatar
          icon={hero.icon}
          star={hero.star}
          kind={4}
          name={hero.name}
          size="sm"
        />

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="truncate text-sm font-extrabold text-text-primary">
              {hero.name}
            </span>
            <StarBadge star={hero.star} />
            {hero.quality && (
              <span className="rounded bg-surface-elevated px-1.5 py-0.5 text-[10px] font-extrabold text-text-primary">
                {hero.quality}
              </span>
            )}
            <span className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${careerCls}`}>
              {t(getCareerKey(hero.career))}
            </span>
            {formsCount > 1 && hero.maxStar > hero.minStar && (
              <span className="hidden rounded bg-surface px-1.5 py-0.5 text-[10px] font-semibold text-text-muted sm:inline">
                {hero.minStar}★→{hero.maxStar}★
              </span>
            )}
          </div>
          <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 font-mono text-[11px] text-text-secondary">
            <span>
              <strong className="text-rarity-2">HP</strong> {hero.hp.toLocaleString()}
            </span>
            <span>
              <strong className="text-rarity-6">ATK</strong> {hero.atk.toLocaleString()}
            </span>
            <span>
              <strong className="text-rarity-3">DEF</strong> {hero.def.toLocaleString()}
            </span>
            <span>
              <strong className="text-rarity-4">MP</strong> {hero.mp.toLocaleString()}
            </span>
          </div>
        </div>

        <div className="hidden shrink-0 items-center gap-2 text-[11px] font-semibold text-text-muted md:flex">
          <span>
            {t('heroAwakenShort')}: <strong className="text-text-primary">{hero.awakens.length}</strong>
          </span>
          <span>
            {t('heroFateShort')}: <strong className="text-text-primary">{hero.relations.length}</strong>
          </span>
        </div>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={() => onSelect(hero)}
      className="flex cursor-pointer flex-col gap-2.5 rounded-xl border border-border bg-canvas/70 p-3 text-left transition-colors duration-150 hover:border-border-hover hover:bg-surface-hover/60 focus-visible:outline-2 focus-visible:outline-accent"
    >
      <div className="flex items-start gap-3">
        <ItemAvatar
          icon={hero.icon}
          star={hero.star}
          kind={4}
          name={hero.name}
          size="md"
        />
        <div className="min-w-0 flex-1">
          <div className="truncate text-sm font-extrabold text-text-primary">
            {hero.name}
          </div>
          <div className="mt-1 flex flex-wrap items-center gap-1">
            <StarBadge star={hero.star} />
            {hero.quality && (
              <span className="rounded bg-surface-elevated px-1.5 py-0.5 text-[10px] font-extrabold text-text-primary">
                {hero.quality}
              </span>
            )}
            <span className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${careerCls}`}>
              {t(getCareerKey(hero.career))}
            </span>
          </div>
          <div className="mt-1.5 flex items-center gap-2 text-[11px] text-text-muted">
            <span>
              {t('heroAwakenShort')} {hero.awakens.length}
            </span>
            <span>·</span>
            <span>
              {t('heroFateShort')} {hero.relations.length}
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-1.5 border-t border-border/70 pt-2 font-mono text-[11px]">
        <div className="flex items-center justify-between rounded bg-surface px-2 py-1">
          <span className="font-bold text-rarity-2">HP</span>
          <span className="font-semibold text-text-primary">{hero.hp.toLocaleString()}</span>
        </div>
        <div className="flex items-center justify-between rounded bg-surface px-2 py-1">
          <span className="font-bold text-rarity-6">ATK</span>
          <span className="font-semibold text-text-primary">{hero.atk.toLocaleString()}</span>
        </div>
        <div className="flex items-center justify-between rounded bg-surface px-2 py-1">
          <span className="font-bold text-rarity-3">DEF</span>
          <span className="font-semibold text-text-primary">{hero.def.toLocaleString()}</span>
        </div>
        <div className="flex items-center justify-between rounded bg-surface px-2 py-1">
          <span className="font-bold text-rarity-4">Magic</span>
          <span className="font-semibold text-text-primary">{hero.mp.toLocaleString()}</span>
        </div>
      </div>
    </button>
  );
});
