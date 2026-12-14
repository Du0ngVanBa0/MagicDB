import { Info } from 'lucide-react';
import { useI18n } from '../../i18n/useI18n';
import type { Equip7Item } from '../../types/upgrades';

interface Equip7SkillsGridProps {
  items: Equip7Item[];
}

export function Equip7SkillsGrid({ items }: Equip7SkillsGridProps) {
  const { locale, t } = useI18n();

  return (
    <div className="flex flex-col gap-3 pt-1">
      <div className="flex flex-col gap-1">
        <h3 className="text-sm font-extrabold text-text-primary">
          {t('calcEquip7Title')}
        </h3>
        <p className="inline-flex items-center gap-1.5 text-xs text-text-secondary">
          <Info className="h-3.5 w-3.5 shrink-0 text-accent" />
          <span>{t('calcMagicOrderNote')}</span>
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">
        {items.map((eq) => (
          <div
            key={eq.id}
            className="flex flex-col gap-2.5 rounded-xl border border-border bg-surface-elevated/60 p-3.5"
          >
            <div className="flex items-center gap-3">
              <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-canvas">
                <img
                  src="./assets/frames/7.webp"
                  alt=""
                  loading="lazy"
                  width={48}
                  height={48}
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover"
                />
                <img
                  src={`./assets/calc/${eq.icon}`}
                  alt={eq.name}
                  loading="lazy"
                  width={48}
                  height={48}
                  className="relative h-full w-full object-contain p-1"
                />
              </div>
              <div className="min-w-0">
                <div className="truncate text-sm font-extrabold text-text-primary">
                  {locale === 'vi' ? eq.viName : eq.name}
                </div>
                <div className="text-xs font-semibold text-mode-normal">
                  {eq.statLabel}: {eq.baseStat.toLocaleString()} (+{eq.growStat.toLocaleString()}/Lv)
                </div>
              </div>
            </div>

            <div className="divide-y divide-border overflow-hidden rounded-lg border border-border bg-canvas/70 text-xs">
              {eq.magics.map((mg) => (
                <div
                  key={mg.id}
                  className="flex items-center justify-between gap-2 px-2.5 py-1.5"
                >
                  <span className="shrink-0 font-extrabold text-accent">
                    Magic {mg.slot}
                  </span>
                  <span className="text-right font-medium text-text-primary">
                    {locale === 'vi' ? mg.vi : mg.en}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
