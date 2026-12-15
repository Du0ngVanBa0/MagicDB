import {
  formatAwakenUnlock,
  formatRelationBonus,
} from '../../engine/heroesData';
import type { TranslationDict } from '../../i18n/translations';
import { useI18n } from '../../i18n/useI18n';
import type { HeroFullEntry } from '../../types/heroes';

interface HeroAwakenRelationsProps {
  hero: HeroFullEntry;
  evolvePlus: number;
  onJumpRole: (roleId: number) => void;
}

function getAwakenTypeLabel(
  type: number,
  t: (k: keyof TranslationDict) => string,
): string {
  if (type === 3) return t('heroAwakenTypeAura');
  if (type === 1) return t('heroAwakenTypeTrigger');
  return t('heroAwakenTypePassive');
}

export function HeroAwakenRelations({
  hero,
  evolvePlus,
  onJumpRole,
}: HeroAwakenRelationsProps) {
  const { t } = useI18n();

  return (
    <div className="space-y-4">
      {/* Awaken Passives */}
      <section className="space-y-2">
        <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-text-muted">
          {t('heroSecAwaken')} ({hero.awakens.length})
        </h3>

        {hero.awakens.length === 0 ? (
          <div className="rounded-xl border border-border bg-canvas p-3 text-xs text-text-muted">
            {t('heroNoAwaken')}
          </div>
        ) : (
          <div className="divide-y divide-border/70 overflow-hidden rounded-xl border border-border bg-canvas">
            {hero.awakens.map((a) => {
              const unlocked = hero.star * 10 + evolvePlus >= a.rawLv;
              return (
                <div key={`${a.slot}-${a.id}`} className="p-3">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span
                      className={`rounded-md px-2 py-0.5 font-mono text-[11px] font-extrabold ${
                        unlocked
                          ? 'bg-mode-normal-soft text-mode-normal'
                          : 'bg-surface-elevated text-text-muted'
                      }`}
                    >
                      {formatAwakenUnlock(a)}
                    </span>
                    <span
                      className={`text-xs font-extrabold sm:text-sm ${
                        unlocked ? 'text-text-primary' : 'text-text-secondary'
                      }`}
                    >
                      {a.name}
                    </span>
                    <span className="rounded bg-surface px-1.5 py-0.5 text-[10px] font-semibold text-text-muted">
                      {getAwakenTypeLabel(a.type, t)}
                    </span>
                  </div>
                  {a.desc && (
                    <p
                      className={`mt-1.5 text-xs leading-relaxed ${
                        unlocked ? 'text-text-secondary' : 'text-text-muted'
                      }`}
                    >
                      {a.desc}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Fate Bonds / Relations */}
      <section className="space-y-2">
        <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-text-muted">
          {t('heroSecFate')} ({hero.relations.length})
        </h3>

        {hero.relations.length === 0 ? (
          <div className="rounded-xl border border-border bg-canvas p-3 text-xs text-text-muted">
            {t('heroNoFate')}
          </div>
        ) : (
          <div className="divide-y divide-border/70 overflow-hidden rounded-xl border border-border bg-canvas">
            {hero.relations.map((r) => {
              const isEquip = r.type === 2;
              return (
                <div key={r.id} className="space-y-2 p-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span
                        className={`rounded-md px-2 py-0.5 text-[10px] font-extrabold uppercase ${
                          isEquip
                            ? 'bg-mode-hard-soft text-mode-hard'
                            : 'bg-accent-soft text-accent'
                        }`}
                      >
                        {isEquip ? t('heroFateEquipTag') : t('heroFateHeroTag')}
                      </span>
                      <span className="text-xs font-extrabold text-text-primary sm:text-sm">
                        {r.name}
                      </span>
                    </div>
                    <span className="rounded-md bg-mode-normal-soft px-2 py-0.5 font-mono text-[11px] font-bold text-mode-normal">
                      {formatRelationBonus(r)}
                    </span>
                  </div>

                  {isEquip ? (
                    <div className="text-xs text-text-secondary">
                      <span className="text-text-muted">
                        {t('heroFateEquipPrefix')}:{' '}
                      </span>
                      <span className="font-semibold text-text-primary">
                        {r.equipName || t('catEquipment')}
                        {r.equipStar ? ` (${r.equipStar}★)` : ''}
                      </span>
                    </div>
                  ) : (
                    <div className="flex flex-wrap items-center gap-1.5 text-xs">
                      <span className="text-text-muted">
                        {t('heroFateDeployPrefix')}:
                      </span>
                      {(r.partners ?? []).map((p) =>
                        p.roleId > 0 ? (
                          <button
                            key={p.roleId}
                            type="button"
                            onClick={() => onJumpRole(p.roleId)}
                            className="cursor-pointer rounded-md border border-border bg-surface px-2 py-0.5 text-xs font-semibold text-text-primary transition-colors duration-150 hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-accent"
                          >
                            {p.name}
                          </button>
                        ) : (
                          <span
                            key={p.name}
                            className="rounded-md border border-dashed border-border bg-surface/60 px-2 py-0.5 text-xs font-semibold text-text-muted"
                          >
                            {p.name}
                          </span>
                        ),
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
