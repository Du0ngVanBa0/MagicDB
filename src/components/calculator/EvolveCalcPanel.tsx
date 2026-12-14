import { AlertTriangle } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  calcEvolve,
  encodeEvolveStage,
  formatShortNum,
} from '../../engine/upgradeCalc';
import { useI18n } from '../../i18n/useI18n';
import type { UpgradesDataset } from '../../types/upgrades';
import { SelectDropdown } from '../ui/SelectDropdown';
import { AssetIcon } from './AssetIcon';

interface EvolveCalcPanelProps {
  data: UpgradesDataset;
}

const STAR_OPTIONS = [4, 5, 6, 7].map((s) => ({ value: String(s), label: `${s}★` }));
const UC_OPTIONS = [0, 1, 2, 3, 4].map((u) => ({ value: String(u), label: `+${u}` }));

const PRESETS = [
  { label: '4★+4 → 5★+0', fs: 4, fu: 4, ts: 5, tu: 0 },
  { label: '5★+0 → 6★+0', fs: 5, fu: 0, ts: 6, tu: 0 },
  { label: '6★+0 → 7★+0', fs: 6, fu: 0, ts: 7, tu: 0 },
  { label: '5★+0 → 7★+4', fs: 5, fu: 0, ts: 7, tu: 4 },
];

export function EvolveCalcPanel({ data }: EvolveCalcPanelProps) {
  const { t } = useI18n();
  const [fromStar, setFromStar] = useState(5);
  const [fromUc, setFromUc] = useState(0);
  const [toStar, setToStar] = useState(7);
  const [toUc, setToUc] = useState(4);

  const clampTarget = (fs: number, fu: number, ts: number, tu: number) => {
    if (encodeEvolveStage(ts, tu) <= encodeEvolveStage(fs, fu)) {
      if (fu < 4) { setToStar(fs); setToUc(fu + 1); }
      else if (fs < 7) { setToStar(fs + 1); setToUc(0); }
      else { setToStar(7); setToUc(4); }
    } else {
      setToStar(ts);
      setToUc(tu);
    }
  };

  const result = useMemo(
    () => calcEvolve(data, fromStar, fromUc, toStar, toUc),
    [data, fromStar, fromUc, toStar, toUc],
  );

  const copiesSummary = useMemo(
    () =>
      Object.entries(result.copiesByStar)
        .map(([starStr, cnt]) => ({ star: Number(starStr), cnt }))
        .sort((a, b) => a.star - b.star),
    [result.copiesByStar],
  );

  return (
    <div className="flex flex-col gap-3.5">
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        <div className="flex flex-wrap items-center gap-2 rounded-xl border border-border bg-surface-elevated/60 p-2.5">
          <span className="min-w-[38px] text-xs font-bold uppercase text-text-secondary">
            {t('calcFrom')}
          </span>
          <SelectDropdown
            value={String(fromStar)}
            options={STAR_OPTIONS}
            compact
            onChange={(v) => {
              const ns = Number(v);
              setFromStar(ns);
              clampTarget(ns, fromUc, toStar, toUc);
            }}
          />
          <SelectDropdown
            value={String(fromUc)}
            options={UC_OPTIONS}
            compact
            onChange={(v) => {
              const nu = Number(v);
              setFromUc(nu);
              clampTarget(fromStar, nu, toStar, toUc);
            }}
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 rounded-xl border border-border bg-surface-elevated/60 p-2.5">
          <span className="min-w-[38px] text-xs font-bold uppercase text-text-secondary">
            {t('calcTo')}
          </span>
          <SelectDropdown
            value={String(toStar)}
            options={STAR_OPTIONS}
            compact
            onChange={(v) => clampTarget(fromStar, fromUc, Number(v), toUc)}
          />
          <SelectDropdown
            value={String(toUc)}
            options={UC_OPTIONS}
            compact
            onChange={(v) => clampTarget(fromStar, fromUc, toStar, Number(v))}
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
              setFromStar(p.fs);
              setFromUc(p.fu);
              setToStar(p.ts);
              setToUc(p.tu);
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
              <th className="px-3 py-2.5 text-right font-bold">
                <span className="inline-flex items-center gap-1.5">
                  <AssetIcon src="./assets/calc/crystal.webp" size={16} />
                  <span>{t('calcEvolveCrystalCol')}</span>
                </span>
              </th>
              <th className="px-3 py-2.5 text-right font-bold">
                <span className="inline-flex items-center gap-1.5">
                  <AssetIcon src="./assets/calc/gold.webp" size={16} />
                  <span>{t('calcGoldCol')}</span>
                </span>
              </th>
              <th className="px-3 py-2.5 text-right font-bold">{t('calcEvolveCopiesCol')}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border bg-surface-elevated/40">
            {result.steps.map((st, idx) => (
              <tr
                key={`${st.fromLabel}-${idx}`}
                className={st.isStarUp ? 'bg-accent-soft/55 font-semibold' : ''}
              >
                <td className="whitespace-nowrap px-3 py-2 text-text-primary">
                  {st.fromLabel} → <span className="font-bold text-accent">{st.toLabel}</span>
                </td>
                <td className="whitespace-nowrap px-3 py-2 text-right font-bold text-mode-normal">
                  {st.crystals !== null ? st.crystals.toLocaleString() : '—'}
                </td>
                <td className="whitespace-nowrap px-3 py-2 text-right font-bold text-rarity-5">
                  {st.gold.toLocaleString()}
                </td>
                <td className="whitespace-nowrap px-3 py-2 text-right font-semibold text-text-primary">
                  {st.copies > 0 ? (
                    <span className="inline-flex items-center gap-1.5">
                      <AssetIcon src={`./assets/frames/${st.copyStar}.webp`} size={16} />
                      <span>
                        {st.copies}× {st.copyStar}★
                      </span>
                    </span>
                  ) : (
                    '—'
                  )}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot className="border-t-2 border-border-hover bg-canvas font-bold">
            <tr>
              <td className="whitespace-nowrap px-3 py-3 text-text-primary">
                {t('calcTotalLabel')} ({fromStar}★+{fromUc} → {toStar}★+{toUc})
              </td>
              <td className="whitespace-nowrap px-3 py-3 text-right text-mode-normal">
                <span className="inline-flex items-center gap-1.5 text-sm font-extrabold">
                  <AssetIcon src="./assets/calc/crystal.webp" size={18} />
                  <span>
                    {result.totalCrystals > 0 ? result.totalCrystals.toLocaleString() : '—'}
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
              <td className="px-3 py-3 text-right text-accent">
                {copiesSummary.length > 0 ? (
                  <div className="inline-flex flex-wrap items-center justify-end gap-x-2.5 gap-y-1">
                    {copiesSummary.map((item) => (
                      <span key={item.star} className="inline-flex items-center gap-1 whitespace-nowrap">
                        <AssetIcon src={`./assets/frames/${item.star}.webp`} size={16} />
                        <span>
                          {item.cnt}× {item.star}★
                        </span>
                      </span>
                    ))}
                  </div>
                ) : (
                  '—'
                )}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>

      {result.starUps > 0 && (
        <div className="flex items-start gap-2 rounded-xl border border-mode-hard/40 bg-mode-hard-soft px-3.5 py-2.5 text-xs text-mode-hard">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{t('calcAdvanceNote')}</span>
        </div>
      )}
    </div>
  );
}
