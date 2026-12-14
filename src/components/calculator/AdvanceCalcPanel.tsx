import { useMemo, useState } from 'react';
import {
  ADVANCE_7_CAP,
  calcAdvance7,
  formatShortNum,
} from '../../engine/upgradeCalc';
import { useI18n } from '../../i18n/useI18n';
import type { UpgradesDataset } from '../../types/upgrades';
import { SelectDropdown } from '../ui/SelectDropdown';
import { AssetIcon } from './AssetIcon';

interface AdvanceCalcPanelProps {
  data: UpgradesDataset;
}

const RANK_OPTIONS = Array.from({ length: ADVANCE_7_CAP + 1 }, (_, i) => ({
  value: String(i),
  label: `+${i}`,
}));

const PRESETS = [
  { label: '+0 → +9', f: 0, to: 9 },
  { label: '+0 → +12', f: 0, to: 12 },
  { label: '+12 → +19', f: 12, to: 19 },
  { label: '+19 → +25', f: 19, to: 25 },
  { label: '+0 → +25', f: 0, to: 25 },
];

export function AdvanceCalcPanel({ data }: AdvanceCalcPanelProps) {
  const { t } = useI18n();
  const [fromRank, setFromRank] = useState(0);
  const [toRank, setToRank] = useState(ADVANCE_7_CAP);

  const result = useMemo(
    () => calcAdvance7(data, fromRank, toRank),
    [data, fromRank, toRank],
  );

  const directSummary = useMemo(() => {
    const parts: string[] = [];
    if (result.directCounts.r0 > 0) parts.push(`${result.directCounts.r0}× (+0)`);
    if (result.directCounts.r3 > 0) parts.push(`${result.directCounts.r3}× (+3)`);
    if (result.directCounts.r4 > 0) parts.push(`${result.directCounts.r4}× (+4)`);
    if (result.directCounts.r5 > 0) parts.push(`${result.directCounts.r5}× (+5)`);
    return parts.length > 0 ? parts.join(' · ') : '—';
  }, [result.directCounts]);

  const frameIcon = './assets/frames/7.webp';

  return (
    <div className="flex flex-col gap-3.5">
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        <div className="flex flex-wrap items-center gap-2 rounded-xl border border-border bg-surface-elevated/60 p-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-md border border-rarity-7/40 bg-canvas px-2 py-1 text-xs font-extrabold text-rarity-7">
            <AssetIcon src={frameIcon} size={16} />
            <span>7★</span>
          </span>
          <span className="min-w-[38px] text-xs font-bold uppercase text-text-secondary">
            {t('calcFrom')}
          </span>
          <SelectDropdown
            value={String(fromRank)}
            options={RANK_OPTIONS.slice(0, ADVANCE_7_CAP)}
            compact
            onChange={(v) => {
              const nr = Number(v);
              setFromRank(nr);
              if (toRank <= nr) setToRank(Math.min(ADVANCE_7_CAP, nr + 1));
            }}
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 rounded-xl border border-border bg-surface-elevated/60 p-2.5">
          <span className="min-w-[38px] text-xs font-bold uppercase text-text-secondary">
            {t('calcTo')}
          </span>
          <SelectDropdown
            value={String(toRank)}
            options={RANK_OPTIONS.slice(1)}
            compact
            onChange={(v) => {
              const nr = Number(v);
              setToRank(nr);
              if (fromRank >= nr) setFromRank(Math.max(0, nr - 1));
            }}
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        <span className="mr-1 text-xs font-semibold text-text-muted">{t('calcPresets')}:</span>
        {PRESETS.map((p) => (
          <button
            key={p.label}
            type="button"
            onClick={() => {
              setFromRank(p.f);
              setToRank(p.to);
            }}
            className="h-8 cursor-pointer rounded-lg border border-border bg-canvas px-2.5 text-xs font-semibold text-text-secondary transition-colors hover:border-accent hover:text-accent"
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="overflow-x-auto rounded-xl border border-border">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-border bg-canvas text-[11px] uppercase tracking-wide text-text-muted">
            <tr>
              <th className="px-3 py-2.5 font-bold">{t('calcStepCol')}</th>
              <th className="px-3 py-2.5 font-bold">{t('calcMaterialCol')}</th>
              <th className="px-3 py-2.5 text-right font-bold">
                <span className="inline-flex items-center gap-1.5">
                  <AssetIcon src={frameIcon} size={16} />
                  <span>{t('calcRawCardsCol')}</span>
                </span>
              </th>
              <th className="px-3 py-2.5 text-right font-bold">
                <span className="inline-flex items-center gap-1.5">
                  <AssetIcon src="./assets/calc/gold.webp" size={16} />
                  <span>{t('calcGoldCol')}</span>
                </span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border bg-surface-elevated/40">
            {result.steps.map((st) => (
              <tr
                key={st.fromRank}
                className={st.materialRank !== null && st.materialRank >= 3 ? 'bg-accent-soft/45' : ''}
              >
                <td className="whitespace-nowrap px-3 py-2 font-semibold text-text-primary">
                  +{st.fromRank} → <span className="text-accent">+{st.toRank}</span>
                </td>
                <td className="whitespace-nowrap px-3 py-2 text-text-secondary">
                  {st.materialRank === null ? (
                    <span className="text-text-muted">{t('calcDirectNone')}</span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 font-semibold text-text-primary">
                      <AssetIcon src={frameIcon} size={16} />
                      <span>1× 7★ (+{st.materialRank})</span>
                    </span>
                  )}
                </td>
                <td className="whitespace-nowrap px-3 py-2 text-right font-bold text-text-primary">
                  {st.rawCards > 0 ? `${st.rawCards} ${t('calcCardsUnit')}` : '—'}
                </td>
                <td className="whitespace-nowrap px-3 py-2 text-right font-bold text-rarity-5">
                  {st.gold.toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot className="border-t-2 border-border-hover bg-canvas font-bold">
            <tr>
              <td className="whitespace-nowrap px-3 py-3 text-text-primary">
                {t('calcTotalLabel')} (+{fromRank} → +{toRank})
              </td>
              <td className="px-3 py-3 text-accent">{directSummary}</td>
              <td className="whitespace-nowrap px-3 py-3 text-right text-text-primary">
                <span className="inline-flex items-center gap-1.5">
                  <AssetIcon src={frameIcon} size={18} />
                  <span>
                    {result.totalRawCards} {t('calcCardsUnit')}
                  </span>
                </span>
              </td>
              <td className="whitespace-nowrap px-3 py-3 text-right text-rarity-5">
                <div className="inline-flex flex-col items-end leading-tight">
                  <span className="inline-flex items-center gap-1.5 text-sm font-extrabold">
                    <AssetIcon src="./assets/calc/gold.webp" size={18} />
                    <span>{formatShortNum(result.totalGold)}</span>
                  </span>
                  <span className="text-[10px] font-medium text-text-muted">
                    {result.totalGold.toLocaleString()}
                  </span>
                </div>
              </td>
            </tr>
            {result.fodderBuildGold > 0 && (
              <tr className="border-t border-border bg-surface-elevated/60 text-[11px] font-semibold text-text-secondary">
                <td colSpan={3} className="px-3 py-2">
                  + {t('calcFodderGoldNote')} (R3 / R4 / R5):{' '}
                  <span className="text-rarity-5">+{formatShortNum(result.fodderBuildGold)}</span>
                </td>
                <td className="whitespace-nowrap px-3 py-2 text-right text-rarity-5">
                  = {formatShortNum(result.totalGold + result.fodderBuildGold)}
                </td>
              </tr>
            )}
          </tfoot>
        </table>
      </div>
    </div>
  );
}
