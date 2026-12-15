import { Check, Copy, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { formatHeroPlainText } from '../../engine/heroesData';
import { useI18n } from '../../i18n/useI18n';
import type { HeroFullEntry } from '../../types/heroes';
import { ItemAvatar } from '../ui/ItemAvatar';
import { StarBadge } from '../ui/RarityPill';
import { HeroAwakenRelations } from './HeroAwakenRelations';
import { HeroSkillsSection } from './HeroSkillsSection';

interface HeroDetailModalProps {
  hero: HeroFullEntry | null;
  siblingForms: HeroFullEntry[];
  onClose: () => void;
  onSelectForm: (hero: HeroFullEntry) => void;
  onJumpRole: (roleId: number) => void;
}

function getCareerKey(career: number) {
  if (career === 1) return 'heroCareerAttack' as const;
  if (career === 2) return 'heroCareerMagic' as const;
  if (career === 3) return 'heroCareerDefense' as const;
  if (career === 4) return 'heroCareerPower' as const;
  return 'heroCareerOther' as const;
}

export function HeroDetailModal({
  hero,
  siblingForms,
  onClose,
  onSelectForm,
  onJumpRole,
}: HeroDetailModalProps) {
  const { t } = useI18n();
  const [copied, setCopied] = useState(false);
  const [evolvePlus, setEvolvePlus] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setCopied(false);
    setEvolvePlus(0);
    scrollRef.current?.scrollTo({ top: 0 });
  }, [hero?.id]);

  useEffect(() => {
    if (!hero) return;
    const prevHtml = document.documentElement.style.overflow;
    const prevBody = document.body.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    return () => {
      document.documentElement.style.overflow = prevHtml;
      document.body.style.overflow = prevBody;
    };
  }, [hero]);

  if (!hero) return null;

  const careerLabel = t(getCareerKey(hero.career));

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(
        formatHeroPlainText(hero, careerLabel, evolvePlus),
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // clipboard unavailable
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-end overflow-hidden md:items-stretch">
      <div
        aria-hidden="true"
        className="fixed inset-0 touch-none bg-canvas/75 backdrop-blur-xs"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-label={hero.name}
        className="relative z-10 flex h-[85dvh] w-full flex-col rounded-t-2xl border-t border-border bg-surface shadow-2xl md:h-dvh md:max-w-2xl md:rounded-none md:border-l md:border-t-0"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-border p-4 sm:p-5">
          <div className="flex min-w-0 items-start gap-3.5">
            <ItemAvatar
              icon={hero.icon}
              star={hero.star}
              kind={4}
              name={hero.name}
              size="md"
            />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5">
                <h2 className="truncate text-base font-extrabold text-text-primary sm:text-lg">
                  {hero.name}
                </h2>
                <StarBadge star={hero.star} />
                {hero.quality && (
                  <span className="rounded-md bg-surface-elevated px-2 py-0.5 text-[11px] font-extrabold text-text-primary">
                    {hero.quality}
                  </span>
                )}
              </div>

              <div className="mt-1.5 flex flex-wrap items-center gap-1.5 text-[11px] font-semibold">
                <span className="rounded bg-accent-soft px-2 py-0.5 text-accent">
                  {careerLabel}
                </span>
                {hero.race && (
                  <span className="rounded bg-canvas px-2 py-0.5 text-text-secondary">
                    {hero.race}
                  </span>
                )}
                {hero.maxStar > hero.minStar && (
                  <span className="rounded bg-canvas px-2 py-0.5 font-mono text-text-secondary">
                    {hero.minStar}★→{hero.maxStar}★
                  </span>
                )}
              </div>

              <p className="mt-1 font-mono text-[11px] text-text-muted">
                ID: {hero.id} · RoleID: {hero.roleId}
                {hero.source ? ` · ${hero.source}` : ''}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t('drawerClose')}
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-border bg-canvas text-text-secondary transition-colors duration-150 hover:border-border-hover hover:text-text-primary focus-visible:outline-2 focus-visible:outline-accent"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Sub-toolbar: Star Form switcher + Copy */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-canvas/60 px-4 py-2.5 sm:px-5">
          <div className="flex flex-wrap items-center gap-1.5">
            {siblingForms.length > 1 ? (
              <>
                <span className="text-[11px] font-bold text-text-muted">
                  {t('heroFormsLabel')}:
                </span>
                {siblingForms.map((f) => {
                  const active = f.id === hero.id;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => onSelectForm(f)}
                      className={`inline-flex h-7 cursor-pointer items-center rounded-lg border px-2.5 font-mono text-xs font-bold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-accent ${
                        active
                          ? 'border-accent bg-accent text-text-inverse'
                          : 'border-border bg-surface text-text-secondary hover:border-border-hover hover:text-text-primary'
                      }`}
                    >
                      {f.star}★
                    </button>
                  );
                })}
              </>
            ) : (
              <span className="text-xs font-semibold text-text-secondary">
                {t('heroDetailHint')}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex h-8 min-w-[126px] shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-accent px-3 text-xs font-bold text-text-inverse transition-colors duration-150 hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-accent"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
            <span>{copied ? t('drawerCopied') : t('heroCopyInfo')}</span>
          </button>
        </div>

        {/* Scrollable Full Info Body */}
        <div
          ref={scrollRef}
          className="flex-1 space-y-5 overflow-y-auto overscroll-contain p-4 [scrollbar-gutter:stable] sm:p-5"
        >
          {hero.desc &&
            hero.desc.toLowerCase() !== hero.name.toLowerCase() && (
              <p className="rounded-xl border border-border bg-canvas/70 p-3 text-xs italic leading-relaxed text-text-secondary">
                {hero.desc}
              </p>
            )}

          <HeroSkillsSection
            hero={hero}
            evolvePlus={evolvePlus}
            onChangeEvolvePlus={setEvolvePlus}
          />
          <HeroAwakenRelations
            hero={hero}
            evolvePlus={evolvePlus}
            onJumpRole={onJumpRole}
          />
        </div>
      </div>
    </div>
  );
}
