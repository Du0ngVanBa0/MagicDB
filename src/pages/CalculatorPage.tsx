import { Loader2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { AdvanceCalcPanel } from '../components/calculator/AdvanceCalcPanel';
import { AssetIcon } from '../components/calculator/AssetIcon';
import { EvolveCalcPanel } from '../components/calculator/EvolveCalcPanel';
import { RefineCalcPanel } from '../components/calculator/RefineCalcPanel';
import { SecondOriginPanel } from '../components/calculator/SecondOriginPanel';
import { SectionCard } from '../components/ui/SectionCard';
import { loadUpgradesDataset } from '../engine/upgradeCalc';
import { useI18n } from '../i18n/useI18n';
import type { CalcTabId, UpgradesDataset } from '../types/upgrades';

const TABS: Array<{
  id: CalcTabId;
  labelKey: 'calcTabAdvance' | 'calcTabRefine' | 'calcTabEvolve' | 'calcTabOrigin';
  iconSrc: string;
}> = [
  { id: 'advance', labelKey: 'calcTabAdvance', iconSrc: './assets/calc/adv_8jie.webp' },
  { id: 'refine', labelKey: 'calcTabRefine', iconSrc: './assets/calc/refine_stone.webp' },
  { id: 'evolve', labelKey: 'calcTabEvolve', iconSrc: './assets/calc/crystal.webp' },
  { id: 'origin', labelKey: 'calcTabOrigin', iconSrc: './assets/calc/magic_stone.webp' },
];

export function CalculatorPage() {
  const { t } = useI18n();
  const [data, setData] = useState<UpgradesDataset | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<CalcTabId>('advance');

  useEffect(() => {
    let alive = true;
    loadUpgradesDataset()
      .then((ds) => {
        if (alive) setData(ds);
      })
      .catch((err: unknown) => {
        if (alive) setLoadError(err instanceof Error ? err.message : String(err));
      });
    return () => {
      alive = false;
    };
  }, []);

  if (loadError) {
    return (
      <div className="rounded-2xl border border-rarity-6/40 bg-surface p-6 text-center">
        <p className="text-sm font-bold text-rarity-6">{loadError}</p>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="flex min-h-[55vh] flex-col items-center justify-center gap-3 text-center">
        <Loader2 className="h-9 w-9 animate-spin text-accent" />
        <p className="text-base font-bold text-text-primary">{t('loadingEngine')}</p>
        <p className="text-xs text-text-secondary">{t('loadingSub')}</p>
      </div>
    );
  }

  const currentTab = TABS.find((x) => x.id === activeTab) ?? TABS[0]!;

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-extrabold tracking-tight text-text-primary sm:text-3xl">
          {t('calcTitle')}
        </h1>
        <p className="max-w-2xl text-xs text-text-secondary sm:text-sm">
          {t('calcSubtitle')}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-border bg-surface/90 p-3 shadow-sm">
        {TABS.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl border px-3.5 text-xs font-bold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-accent sm:text-sm ${
                active
                  ? 'border-accent bg-accent text-text-inverse'
                  : 'border-border bg-canvas text-text-secondary hover:border-border-hover hover:text-text-primary'
              }`}
            >
              <AssetIcon src={tab.iconSrc} size={20} />
              <span>{t(tab.labelKey)}</span>
            </button>
          );
        })}
      </div>

      <SectionCard
        title={t(currentTab.labelKey)}
        icon={<AssetIcon src={currentTab.iconSrc} size={18} />}
      >
        {activeTab === 'advance' && <AdvanceCalcPanel data={data} />}
        {activeTab === 'refine' && <RefineCalcPanel data={data} />}
        {activeTab === 'evolve' && <EvolveCalcPanel data={data} />}
        {activeTab === 'origin' && <SecondOriginPanel data={data} />}
      </SectionCard>
    </div>
  );
}
