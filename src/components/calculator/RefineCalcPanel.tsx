import { useMemo, useState } from 'react';
import { formatShortNum } from '../../engine/upgradeCalc';
import { useI18n } from '../../i18n/useI18n';
import type { UpgradesDataset } from '../../types/upgrades';
import { SegmentedToggle } from '../ui/SegmentedToggle';
import { SelectDropdown } from '../ui/SelectDropdown';
import { AssetIcon } from './AssetIcon';
import { Equip7SkillsGrid } from './Equip7SkillsGrid';

interface RefineCalcPanelProps {
  data: UpgradesDataset;
}

const RANK_OPTIONS = Array.from({ length: 10 }, (_, i) => ({
  value: String(i),
  label: `+${i}`,
}));

const MAGIC_COUNT_OPTIONS = Array.from({ length: 6 }, (_, i) => ({
  value: String(i),
  label: i === 0 ? '0' : `${i}/5 Magic`,
}));

export function RefineCalcPanel({ data }: RefineCalcPanelProps) {
  const { t } = useI18n();
  const [star, setStar] = useState<'5' | '6' | '7'>('7');
  const [fromRank, setFromRank] = useState(0);
  const [toRank, setToRank] = useState(9);
  const [magicCount, setMagicCount] = useState(5);

  const rows = useMemo(() => {
    const base = data.refine[star].filter(
      (r) => r.rank > fromRank && r.rank <= toRank,
    );
    const items = base.map((r) => ({
      label: `${star}★ +${r.rank - 1} → +${r.rank}`,
      stones: r.stones,
      gold: r.gold,
      isMagic: false,
    }));

    if (star === '7' && magicCount > 0) {
      const m = data.refine.magicPerUnlock;
      for (let i = 0; i < magicCount; i++) {
        items.push({
          label: `Magic ${5 - i}`,
          stones: m.stones,
          gold: m.gold,
          isMagic: true,
        });
      }
    }
    return items;
  }, [data.refine, star, fromRank, toRank, magicCount]);

  const totalStones = useMemo(() => rows.reduce((s, r) => s + r.stones, 0), [rows]);
  const totalGold = useMemo(() => rows.reduce((s, r) => s + r.gold, 0), [rows]);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <SegmentedToggle<'5' | '6' | '7'>
          value={star}
          showLabel
          onChange={setStar}
          options={[
            { value: '5', label: '5★' },
            { value: '6', label: '6★' },
            { value: '7', label: '7★' },
          ]}
        />

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold uppercase text-text-secondary">
            {t('calcFrom')}
          </span>
          <SelectDropdown
            value={String(fromRank)}
            options={RANK_OPTIONS.slice(0, 9)}
            compact
            onChange={(v) => {
              const nr = Number(v);
              setFromRank(nr);
              if (toRank <= nr) setToRank(Math.min(9, nr + 1));
            }}
          />

          <span className="text-xs font-bold uppercase text-text-secondary">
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

          {star === '7' && (
            <>
              <span className="text-xs font-bold uppercase text-text-secondary">
                {t('calcMagicUnlockLabel')}
              </span>
              <SelectDropdown
                value={String(magicCount)}
                options={MAGIC_COUNT_OPTIONS}
                compact
                onChange={(v) => setMagicCount(Number(v))}
              />
            </>
          )}
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-border">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-border bg-canvas text-[11px] uppercase tracking-wide text-text-muted">
            <tr>
              <th className="px-3 py-2.5 font-bold">{t('calcStepCol')}</th>
              <th className="px-3 py-2.5 text-right font-bold">
                <span className="inline-flex items-center gap-1.5">
                  <AssetIcon src="./assets/calc/refine_stone.webp" size={16} />
                  <span>{t('calcRefineStonesCol')}</span>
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
            {rows.map((r) => (
              <tr key={r.label} className={r.isMagic ? 'bg-accent-soft/50 font-semibold' : ''}>
                <td className="whitespace-nowrap px-3 py-2 font-semibold text-text-primary">
                  {r.isMagic ? <span className="text-accent">{r.label}</span> : r.label}
                </td>
                <td className="whitespace-nowrap px-3 py-2 text-right font-bold text-text-primary">
                  {r.stones.toLocaleString()}
                </td>
                <td className="whitespace-nowrap px-3 py-2 text-right font-bold text-rarity-5">
                  {r.gold.toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot className="border-t-2 border-border-hover bg-canvas font-bold">
            <tr>
              <td className="whitespace-nowrap px-3 py-3 text-text-primary">
                {t('calcTotalLabel')}
              </td>
              <td className="whitespace-nowrap px-3 py-3 text-right text-accent">
                <span className="inline-flex items-center gap-1.5 text-sm font-extrabold">
                  <AssetIcon src="./assets/calc/refine_stone.webp" size={18} />
                  <span>{totalStones.toLocaleString()}</span>
                </span>
              </td>
              <td className="whitespace-nowrap px-3 py-3 text-right text-rarity-5">
                <div className="inline-flex flex-col items-end leading-tight">
                  <span className="inline-flex items-center gap-1.5 text-sm font-extrabold">
                    <AssetIcon src="./assets/calc/gold.webp" size={18} />
                    <span>{formatShortNum(totalGold)}</span>
                  </span>
                  <span className="text-[10px] font-medium text-text-muted">
                    {totalGold.toLocaleString()}
                  </span>
                </div>
              </td>
            </tr>
          </tfoot>
        </table>
      </div>

      {star === '7' && <Equip7SkillsGrid items={data.equip7Items} />}
    </div>
  );
}
