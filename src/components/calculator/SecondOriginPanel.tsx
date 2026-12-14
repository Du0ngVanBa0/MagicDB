import { useMemo, useState } from 'react';
import { formatShortNum } from '../../engine/upgradeCalc';
import { useI18n } from '../../i18n/useI18n';
import type { UpgradesDataset } from '../../types/upgrades';
import { NumberStepper } from '../ui/NumberStepper';
import { SelectDropdown } from '../ui/SelectDropdown';
import { AssetIcon } from './AssetIcon';

interface SecondOriginPanelProps {
  data: UpgradesDataset;
}

export function SecondOriginPanel({ data }: SecondOriginPanelProps) {
  const { t } = useI18n();
  const [talentId, setTalentId] = useState(1);
  const [fromLv, setFromLv] = useState(0);
  const [toLv, setToLv] = useState(20);

  const safeFrom = Math.max(0, Math.min(fromLv, 19));
  const safeTo = Math.max(safeFrom + 1, Math.min(toLv, 20));

  const activeTalent =
    data.magicTalents.find((x) => x.id === talentId) ?? data.magicTalents[0];

  const rows = useMemo(() => {
    if (!activeTalent) return [];
    return activeTalent.levels
      .filter((r) => r.level > safeFrom && r.level <= safeTo)
      .map((r) => ({
        lv: r.level,
        gold: r.gold,
        stones: r.stones,
        reqLv: r.reqLv,
        valText: activeTalent.isTenthPct
          ? `${(r.val / 10).toFixed(1)}%`
          : r.val.toLocaleString(),
      }));
  }, [activeTalent, safeFrom, safeTo]);

  const totals = useMemo(() => {
    const startVal = activeTalent?.levels.find((r) => r.level === safeFrom)?.val ?? 0;
    const endVal = activeTalent?.levels.find((r) => r.level === safeTo)?.val ?? 0;
    const diff = endVal - startVal;
    return {
      gold: rows.reduce((s, r) => s + r.gold, 0),
      stones: rows.reduce((s, r) => s + r.stones, 0),
      maxReq: rows.reduce((m, r) => Math.max(m, r.reqLv), 0),
      delta: activeTalent?.isTenthPct
        ? `+${(diff / 10).toFixed(1)}%`
        : `+${diff.toLocaleString()}`,
    };
  }, [rows, activeTalent, safeFrom, safeTo]);

  return (
    <div className="flex flex-col gap-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="inline-flex items-center gap-2">
          <AssetIcon src={`./assets/calc/talent_${activeTalent?.id ?? 1}.webp`} size={28} />
          <SelectDropdown
            value={String(talentId)}
            options={data.magicTalents.map((item) => ({
              value: String(item.id),
              label: `${item.name} (${item.stat})`,
            }))}
            onChange={(v) => setTalentId(Number(v))}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        <NumberStepper
          label={t('calcFrom')}
          value={safeFrom}
          min={0}
          max={19}
          onChange={(next) => {
            setFromLv(next);
            if (safeTo <= next) setToLv(Math.min(20, next + 1));
          }}
        />
        <NumberStepper
          label={t('calcTo')}
          value={safeTo}
          min={safeFrom + 1}
          max={20}
          showMaxButton
          onChange={(next) => setToLv(next)}
        />
      </div>

      <div className="max-h-[420px] overflow-auto rounded-xl border border-border">
        <table className="w-full text-left text-xs">
          <thead className="sticky top-0 z-10 border-b border-border bg-canvas text-[11px] uppercase tracking-wide text-text-muted">
            <tr>
              <th className="px-3 py-2.5 font-bold">{t('calcLevelCol')}</th>
              <th className="px-3 py-2.5 text-right font-bold">
                <span className="inline-flex items-center gap-1.5">
                  <AssetIcon src="./assets/calc/gold.webp" size={16} />
                  <span>{t('calcGoldCol')}</span>
                </span>
              </th>
              <th className="px-3 py-2.5 text-right font-bold">
                <span className="inline-flex items-center gap-1.5">
                  <AssetIcon src="./assets/calc/magic_stone.webp" size={16} />
                  <span>{t('calcMagicStones')}</span>
                </span>
              </th>
              <th className="px-3 py-2.5 text-right font-bold">
                <span className="inline-flex items-center gap-1.5">
                  <AssetIcon src={`./assets/calc/talent_${activeTalent?.id ?? 1}.webp`} size={16} />
                  <span>{activeTalent?.stat ?? t('calcBonusCol')}</span>
                </span>
              </th>
              <th className="px-3 py-2.5 text-right font-bold">{t('calcReqPlayerLv')}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border bg-surface-elevated/40">
            {rows.map((r) => (
              <tr key={r.lv}>
                <td className="whitespace-nowrap px-3 py-2 font-semibold text-text-primary">
                  Lv.{r.lv}
                </td>
                <td className="whitespace-nowrap px-3 py-2 text-right font-bold text-rarity-5">
                  {r.gold.toLocaleString()}
                </td>
                <td className="whitespace-nowrap px-3 py-2 text-right font-semibold text-accent">
                  {r.stones.toLocaleString()}
                </td>
                <td className="whitespace-nowrap px-3 py-2 text-right font-semibold text-mode-normal">
                  {r.valText}
                </td>
                <td className="whitespace-nowrap px-3 py-2 text-right text-text-secondary">
                  Lv.{r.reqLv}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot className="sticky bottom-0 z-10 border-t-2 border-border-hover bg-canvas font-bold">
            <tr>
              <td className="whitespace-nowrap px-3 py-2.5 text-text-primary">
                {t('calcTotalLabel')} (Lv.{safeFrom} → Lv.{safeTo})
              </td>
              <td className="whitespace-nowrap px-3 py-2.5 text-right text-rarity-5">
                {formatShortNum(totals.gold)}
              </td>
              <td className="whitespace-nowrap px-3 py-2.5 text-right text-accent">
                {totals.stones.toLocaleString()}
              </td>
              <td className="whitespace-nowrap px-3 py-2.5 text-right text-mode-normal">
                {totals.delta}
              </td>
              <td className="whitespace-nowrap px-3 py-2.5 text-right text-text-secondary">
                Lv.{totals.maxReq}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}
