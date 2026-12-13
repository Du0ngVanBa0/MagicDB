import { Check, ChevronDown, Copy, Gift, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useI18n } from '../../i18n/useI18n';
import type { ItemQueryResult, StageHitOutput } from '../../types/drops';
import { ItemAvatar } from '../ui/ItemAvatar';
import { ModeBadge } from '../ui/ModeBadge';

interface StageDrawerModalProps {
  item: ItemQueryResult | null;
  stages: StageHitOutput[];
  onClose: () => void;
  onCopy: () => string;
  onJumpItem: (itemKey: string) => void;
}

export function StageDrawerModal({
  item,
  stages,
  onClose,
  onCopy,
  onJumpItem,
}: StageDrawerModalProps) {
  const { t } = useI18n();
  const [expandedQid, setExpandedQid] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setExpandedQid(stages[0]?.qid ?? null);
    setCopied(false);
  }, [item?.key, stages]);

  useEffect(() => {
    if (!item) return;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
    };
  }, [item]);

  if (!item) return null;

  const handleCopy = async () => {
    const text = onCopy();
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // fallback ignored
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
        aria-label={item.name}
        className="relative z-10 flex h-[85dvh] w-full flex-col rounded-t-2xl border-t border-border bg-surface shadow-2xl md:h-dvh md:max-w-xl md:rounded-none md:border-l md:border-t-0"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-border p-4 sm:p-5">
          <div className="flex min-w-0 items-center gap-3.5">
            <ItemAvatar
              icon={item.icon}
              star={item.star}
              kind={item.kind}
              name={item.name}
              size="md"
            />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="truncate text-base font-extrabold text-text-primary sm:text-lg">
                  {item.name}
                </h2>
                <span className="rounded-md bg-accent-soft px-2 py-0.5 font-mono text-xs font-bold text-accent">
                  {item.star}★
                </span>
              </div>
              <p className="mt-1 font-mono text-xs text-text-secondary">
                ID: {item.tid} · {stages.length} {t('stagesUnit')}
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-1.5 text-[11px] font-semibold">
                <span className="rounded bg-mode-normal-soft px-2 py-0.5 text-mode-normal">
                  Normal: {item.normalCount}
                </span>
                <span className="rounded bg-mode-hard-soft px-2 py-0.5 text-mode-hard">
                  Hard: {item.hardCount}
                </span>
                <span className="rounded bg-mode-sss-soft px-2 py-0.5 text-mode-sss">
                  SSS: {item.sssCount}
                </span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t('drawerClose')}
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-border bg-canvas text-text-secondary transition-colors hover:border-border-hover hover:text-text-primary"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Sub-toolbar */}
        <div className="flex items-center justify-between gap-2 border-b border-border bg-canvas/60 px-4 py-2.5 sm:px-5">
          <span className="text-xs font-medium text-text-secondary">
            {t('drawerTapToExpand')}
          </span>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex h-8 min-w-[122px] shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-accent px-3 text-xs font-bold text-text-inverse transition-colors hover:bg-accent-hover"
          >
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{copied ? t('drawerCopied') : t('drawerCopyList')}</span>
          </button>
        </div>

        {/* Stages List */}
        <div className="flex-1 space-y-2 overflow-y-auto overscroll-contain p-3 [scrollbar-gutter:stable] sm:p-4">
          {stages.map((st) => {
            const expanded = expandedQid === st.qid;
            const farmDrops = st.allDrops.filter((d) => !d.bonus);
            const bonusDrops = st.allDrops.filter((d) => d.bonus);

            return (
              <div
                key={`${st.qid}-${st.bonus ? 'b' : 'f'}`}
                className={`overflow-hidden rounded-xl border bg-canvas transition-colors ${
                  expanded ? 'border-accent/70' : 'border-border'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setExpandedQid(expanded ? null : st.qid)}
                  className="flex w-full cursor-pointer items-center justify-between gap-2 p-3 text-left transition-colors hover:bg-surface-elevated/50"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <ModeBadge diff={st.diff} />
                      <span className="rounded bg-surface px-1.5 py-0.5 font-mono text-[11px] font-semibold text-text-secondary">
                        Map {st.map}-{st.ord}
                      </span>
                      <span className="font-mono text-xs font-bold text-accent">
                        ×{st.amt}
                      </span>
                      {st.bonus && (
                        <span className="inline-flex items-center gap-1 rounded bg-mode-hard-soft px-1.5 py-0.5 text-[10px] font-bold text-mode-hard">
                          <Gift className="h-3 w-3" />
                          {t('drawerFirstClear')}
                        </span>
                      )}
                    </div>

                    <div className="mt-1.5 text-sm font-bold text-text-primary">
                      Ch.{st.ch} — {st.chName}
                    </div>
                    <div className="mt-0.5 text-xs text-text-secondary">
                      {t('drawerStageWord')} {st.stg}: {st.stgName}
                    </div>
                    <div className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-0.5 font-mono text-[11px] text-text-muted">
                      <span>{t('drawerReqLv')}{st.lv}</span>
                      <span>·</span>
                      <span>{st.fc} {t('drawerRunsPerDay')}</span>
                      <span>·</span>
                      <span>{st.ap} {t('drawerStamina')}</span>
                    </div>
                  </div>

                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-text-muted transition-transform duration-150 ${
                      expanded ? 'rotate-180 text-accent' : ''
                    }`}
                  />
                </button>

                {expanded && (
                  <div className="border-t border-border bg-surface/60 px-3 py-3">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] text-text-secondary">
                      <span>{t('drawerEnemyLv')}{st.mlv}</span>
                      <span>EXP: {st.exp.toLocaleString()}</span>
                      <span>{t('drawerGold')}: {st.gold.toLocaleString()}</span>
                      <span className="text-text-muted">QID: {st.qid}</span>
                    </div>

                    <div className="mt-3 text-[11px] font-bold uppercase tracking-wider text-text-muted">
                      {t('drawerStageDrops')}
                    </div>
                    <div className="mt-1.5 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                      {farmDrops.map((d, idx) => (
                        <button
                          key={`${d.key}-${idx}`}
                          type="button"
                          onClick={() => onJumpItem(d.key)}
                          className="flex cursor-pointer items-center gap-2 rounded-lg border border-border bg-canvas p-1.5 text-left transition-colors hover:border-accent"
                        >
                          <ItemAvatar icon={d.icon} star={d.star} kind={d.kind} name={d.name} size="sm" />
                          <div className="min-w-0 flex-1">
                            <div className="truncate text-xs font-semibold text-text-primary">
                              {d.name}
                            </div>
                            <div className="font-mono text-[11px] text-text-secondary">
                              {d.star}★ · ×{d.amt}
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>

                    {bonusDrops.length > 0 && (
                      <>
                        <div className="mt-3 text-[11px] font-bold uppercase tracking-wider text-mode-hard">
                          {t('drawerFirstClear')}
                        </div>
                        <div className="mt-1.5 flex flex-wrap gap-1.5">
                          {bonusDrops.map((d, idx) => (
                            <button
                              key={`b-${d.key}-${idx}`}
                              type="button"
                              onClick={() => onJumpItem(d.key)}
                              className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-border bg-canvas px-2 py-1 text-xs font-semibold text-text-primary transition-colors hover:border-accent"
                            >
                              <span>{d.name}</span>
                              <span className="font-mono text-mode-hard">×{d.amt.toLocaleString()}</span>
                            </button>
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
