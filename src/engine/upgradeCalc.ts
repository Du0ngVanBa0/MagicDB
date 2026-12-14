import type {
  AdvanceCalcResult,
  AdvanceStepItem,
  EvolveCalcResult,
  EvolveStepItem,
  UpgradesDataset,
} from '../types/upgrades';

let cachedDataset: UpgradesDataset | null = null;

export async function loadUpgradesDataset(): Promise<UpgradesDataset> {
  if (cachedDataset) return cachedDataset;
  const res = await fetch('./data/upgrades.json');
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const parsed = (await res.json()) as UpgradesDataset;
  cachedDataset = parsed;
  return parsed;
}

export function getEvolveLvCap(star: number, uc: number): number {
  const base = star >= 7 ? 125 : (star - 1) * 20;
  return Math.min(127, base + uc * 5);
}

export function getEvolveGrowthPct(uc: number): number {
  return 60 + uc * 10;
}

export function encodeEvolveStage(star: number, uc: number): number {
  return (star - 2) * 5 + uc;
}

export function calcEvolve(
  data: UpgradesDataset,
  fromStar: number,
  fromUc: number,
  toStar: number,
  toUc: number,
): EvolveCalcResult {
  const steps: EvolveStepItem[] = [];
  let s = fromStar;
  let uc = fromUc;
  let totalGold = 0;
  let totalCrystals = 0;
  let starUps = 0;
  const copiesByStar: Record<number, number> = {};

  while (encodeEvolveStage(s, uc) < encodeEvolveStage(toStar, toUc)) {
    const cfg = data.evolveStars.find((x) => x.star === s);
    if (!cfg) break;

    const crystalRow = data.evolveCrystals[String(s)];
    const copyRow = data.evolveCopies[String(s)];
    const stepIdx = uc < 4 ? uc : 4;
    const crystals: number | null = crystalRow ? (crystalRow[stepIdx] ?? null) : null;
    const copies: number = copyRow ? (copyRow[stepIdx] ?? 0) : 0;

    if (crystals !== null) totalCrystals += crystals;
    if (copies > 0) copiesByStar[s] = (copiesByStar[s] ?? 0) + copies;

    if (uc < 4) {
      const gold = cfg.updateTopLevelGold * (uc + 1);
      const nextUc = uc + 1;
      totalGold += gold;
      steps.push({
        fromLabel: `${s}★ +${uc}`,
        toLabel: `${s}★ +${nextUc}`,
        isStarUp: false,
        gold,
        crystals,
        copyStar: s,
        copies,
      });
      uc = nextUc;
    } else {
      const nextStar = s + 1;
      const gold = cfg.updateStarGold;
      totalGold += gold;
      starUps += 1;
      steps.push({
        fromLabel: `${s}★ +4`,
        toLabel: `${nextStar}★ +0`,
        isStarUp: true,
        gold,
        crystals,
        copyStar: s,
        copies,
      });
      s = nextStar;
      uc = 0;
    }
  }

  return { totalGold, totalCrystals, starUps, copiesByStar, steps };
}

export const ADVANCE_7_CAP = 25;

/** Exact fodder requirement from AdvancedJinJieLayer.lua */
export function getAdvanceMaterialRank(currentRank: number): number | null {
  if (currentRank <= 2) return null;
  if (currentRank < 9) return 0;
  if (currentRank === 9) return 3;
  if (currentRank === 10) return 4;
  return 5;
}

function rawCardsForRank(rank: number): number {
  if (rank <= 3) return 1;
  let total = 1;
  for (let r = 0; r < rank; r++) {
    const mat = getAdvanceMaterialRank(r);
    if (mat !== null) total += rawCardsForRank(mat);
  }
  return total;
}

function buildGoldFor7StarRank(rank: number, goldArr: number[]): number {
  let sum = 0;
  for (let r = 0; r < rank; r++) {
    sum += goldArr[r] ?? 0;
  }
  return sum;
}

export function calcAdvance7(
  data: UpgradesDataset,
  fromRank: number,
  toRank: number,
): AdvanceCalcResult {
  const cap = ADVANCE_7_CAP;
  const start = Math.max(0, Math.min(fromRank, cap));
  const end = Math.max(start, Math.min(toRank, cap));

  const steps: AdvanceStepItem[] = [];
  const directCounts = { r0: 0, r3: 0, r4: 0, r5: 0 };
  let totalRawCards = 0;
  let totalGold = 0;
  let fodderBuildGold = 0;

  for (let r = start; r < end; r++) {
    const mat = getAdvanceMaterialRank(r);
    const raw = mat === null ? 0 : rawCardsForRank(mat);
    const stepGold = data.advance7Gold[r] ?? 300_000_000;
    totalRawCards += raw;
    totalGold += stepGold;

    if (mat !== null && mat >= 3) {
      fodderBuildGold += buildGoldFor7StarRank(mat, data.advance7Gold);
    }

    if (mat === 0) directCounts.r0 += 1;
    else if (mat === 3) directCounts.r3 += 1;
    else if (mat === 4) directCounts.r4 += 1;
    else if (mat === 5) directCounts.r5 += 1;

    steps.push({
      fromRank: r,
      toRank: r + 1,
      materialRank: mat,
      rawCards: raw,
      gold: stepGold,
    });
  }

  return {
    cap,
    totalRawCards,
    totalGold,
    fodderBuildGold,
    directCounts,
    steps,
  };
}

export function formatShortNum(value: number): string {
  if (value >= 1_000_000_000) return `${(value / 1_000_000_000).toFixed(2)}B`;
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(2)}M`;
  if (value >= 10_000) return `${(value / 1_000).toFixed(1)}K`;
  return value.toLocaleString();
}
