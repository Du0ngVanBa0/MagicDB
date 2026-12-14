import {
  formatGrowPerLv,
  formatPermille,
  formatStatusTag,
  getHeroScopeKey,
} from '../../engine/heroesData';
import type { TranslationDict } from '../../i18n/translations';
import { useI18n } from '../../i18n/useI18n';
import type { HeroFullEntry } from '../../types/heroes';

interface HeroSkillsSectionProps {
  hero: HeroFullEntry;
}

function getScopeLabel(
  scope: number,
  party: number,
  t: (k: keyof TranslationDict) => string,
): string {
  const key = getHeroScopeKey(scope, party);
  return key ? t(key) : scope > 0 ? `#${scope}` : '';
}

function getUltTypeTag(
  skillType: number,
  t: (k: keyof TranslationDict) => string,
): { label: string; cls: string } | null {
  if (skillType === 2) {
    return { label: t('heroSkillTypeHeal'), cls: 'bg-mode-normal-soft text-mode-normal' };
  }
  if (skillType === 3) {
    return { label: t('heroSkillTypeBuff'), cls: 'bg-accent-soft text-accent' };
  }
  if (skillType === 4) {
    return { label: t('heroSkillTypeControl'), cls: 'bg-mode-sss-soft text-mode-sss' };
  }
  return null;
}

export function HeroSkillsSection({ hero }: HeroSkillsSectionProps) {
  const { t } = useI18n();

  const secondaryStats: string[] = [];
  if (hero.sp > 0) secondaryStats.push(`SP ${hero.sp}`);
  if (hero.crit > 0) secondaryStats.push(`Crit ${formatPermille(hero.crit)}`);
  if (hero.dodge > 0) secondaryStats.push(`Dodge ${formatPermille(hero.dodge)}`);
  if (hero.hit > 0) secondaryStats.push(`Hit ${formatPermille(hero.hit)}`);
  if (hero.block > 0) secondaryStats.push(`Block ${formatPermille(hero.block)}`);
  if (hero.tough > 0) secondaryStats.push(`Tough ${formatPermille(hero.tough)}`);
  if (hero.parry > 0) secondaryStats.push(`Parry ${formatPermille(hero.parry)}`);

  const ult = hero.ultimate;
  const ultTypeTag = ult ? getUltTypeTag(ult.skillType, t) : null;
  const ultStatus =
    ult && ult.statusEffect && ult.statusChance > 0
      ? formatStatusTag(ult.statusEffect, ult.statusChance, ult.statusRound)
      : '';

  return (
    <div className="space-y-4">
      <section className="space-y-2">
        <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-text-muted">
          {t('heroSecStats')}
        </h3>
        <div className="grid grid-cols-2 gap-2">
          {[
            { label: 'HP', val: hero.hp, grow: hero.hpGrow, cls: 'text-rarity-2' },
            { label: 'ATK', val: hero.atk, grow: hero.atkGrow, cls: 'text-rarity-6' },
            { label: 'DEF', val: hero.def, grow: hero.defGrow, cls: 'text-rarity-3' },
            { label: 'Magic', val: hero.mp, grow: hero.mpGrow, cls: 'text-rarity-4' },
          ].map((s) => (
            <div key={s.label} className="rounded-xl border border-border bg-canvas p-2.5">
              <div className={`text-[11px] font-extrabold ${s.cls}`}>{s.label}</div>
              <div className="mt-0.5 font-mono text-sm font-bold text-text-primary">
                {s.val.toLocaleString()}{' '}
                <span className="text-xs font-semibold text-text-secondary">
                  (+{formatGrowPerLv(s.grow)})
                </span>
              </div>
            </div>
          ))}
        </div>

        {secondaryStats.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {secondaryStats.map((pill) => (
              <span
                key={pill}
                className="rounded-lg border border-border bg-canvas px-2 py-1 font-mono text-[11px] font-semibold text-text-secondary"
              >
                {pill}
              </span>
            ))}
          </div>
        )}
      </section>

      <section className="space-y-2">
        <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-text-muted">
          {t('heroSecSkills')}
        </h3>

        {ult && (
          <div className="rounded-xl border border-mode-hard/40 bg-canvas p-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-mode-hard-soft px-2 py-0.5 text-[10px] font-extrabold uppercase text-mode-hard">
                {t('heroSkillUltimate')}
              </span>
              <span className="text-sm font-extrabold text-text-primary">
                {ult.name}
              </span>
            </div>
            <div className="mt-1.5 flex flex-wrap gap-1.5 font-mono text-[11px]">
              {hero.sp > 0 && (
                <span className="rounded bg-surface px-2 py-0.5 font-semibold text-text-secondary">
                  SP {hero.sp}
                </span>
              )}
              {ultTypeTag && !(ult.skillType === 2 && ult.base > 0) && (
                <span className={`rounded px-2 py-0.5 font-bold ${ultTypeTag.cls}`}>
                  {ultTypeTag.label}
                </span>
              )}
              {ult.base > 0 && ult.skillType !== 3 && (
                <span
                  className={`rounded px-2 py-0.5 font-bold ${
                    ult.skillType === 2
                      ? 'bg-mode-normal-soft text-mode-normal'
                      : 'bg-surface text-rarity-5'
                  }`}
                >
                  {ult.skillType === 2 ? t('heroSkillTypeHeal') : 'DMG'}{' '}
                  {ult.base}%
                </span>
              )}
              {ult.skillType !== 3 && (
                <span className="rounded bg-rarity-4/14 px-2 py-0.5 font-bold text-rarity-4">
                  {t('heroScaleMagic')}
                </span>
              )}
              {ult.scope > 0 && (
                <span className="rounded bg-surface px-2 py-0.5 font-semibold text-text-secondary">
                  {getScopeLabel(ult.scope, ult.party, t)}
                </span>
              )}
              {ultStatus && (
                <span className="rounded bg-mode-sss-soft px-2 py-0.5 font-bold text-mode-sss">
                  {ultStatus}
                </span>
              )}
            </div>
            {ult.desc && (
              <p className="mt-2 text-xs leading-relaxed text-text-secondary">
                {ult.desc}
              </p>
            )}
          </div>
        )}

        {hero.talent && (
          <div className="rounded-xl border border-accent/40 bg-canvas p-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-accent-soft px-2 py-0.5 text-[10px] font-extrabold uppercase text-accent">
                {t('heroSkillTalent')}
              </span>
              <span className="text-sm font-extrabold text-text-primary">
                {hero.talent.name}
              </span>
            </div>
            <div className="mt-1.5 flex flex-wrap gap-1.5 font-mono text-[11px]">
              {hero.talent.chance > 0 && (
                <span className="rounded bg-surface px-2 py-0.5 font-semibold text-accent">
                  {t('heroSkillChance')} {formatPermille(hero.talent.chance)}
                </span>
              )}
              {hero.talent.base > 0 && (
                <span className="rounded bg-surface px-2 py-0.5 font-bold text-rarity-5">
                  DMG {hero.talent.base}%
                </span>
              )}
              <span className="rounded bg-rarity-4/14 px-2 py-0.5 font-bold text-rarity-4">
                {t('heroScaleMagic')}
              </span>
              {hero.talent.scope > 0 && (
                <span className="rounded bg-surface px-2 py-0.5 font-semibold text-text-secondary">
                  {getScopeLabel(hero.talent.scope, 0, t)}
                </span>
              )}
            </div>
            {hero.talent.desc && (
              <p className="mt-2 text-xs leading-relaxed text-text-secondary">
                {hero.talent.desc}
              </p>
            )}
          </div>
        )}

        {hero.normal && (
          <div className="rounded-xl border border-border bg-canvas p-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-surface-elevated px-2 py-0.5 text-[10px] font-extrabold uppercase text-text-secondary">
                {t('heroSkillNormal')}
              </span>
              <span className="text-sm font-bold text-text-primary">
                {hero.normal.name}
              </span>
              <span className="rounded bg-rarity-6/12 px-2 py-0.5 font-mono text-[11px] font-bold text-rarity-6">
                {t('heroScaleAtk')}
              </span>
            </div>
            {hero.normal.desc && (
              <p className="mt-1.5 text-xs leading-relaxed text-text-secondary">
                {hero.normal.desc}
              </p>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
