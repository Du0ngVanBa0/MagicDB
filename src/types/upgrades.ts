export interface EvolveStarRow {
  star: number;
  topLevel: number;
  updateGrowLevel: number;
  updateTopCount: number;
  updateTopLevelGold: number;
  updateStarGold: number;
  starCharacterCount: number;
  combineFragmentCount: number;
  combineGold: number;
  decomposeShards: number;
}

export interface EquipStarRow {
  star: number;
  expRatios: [number, number, number];
  updateGold: number;
  combineGold: number;
  decompose: number;
}

export interface GuildSkillRow {
  level: number;
  gold: number;
  contribution: number;
  fund: number;
  hp: number;
  att: number;
  def: number;
  mp: number;
  expPct: number;
  goldPct: number;
  crit: number;
  block: number;
  dodge: number;
}

export interface MagicTalentLevel {
  level: number;
  gold: number;
  stones: number;
  reqLv: number;
  val: number;
}

export interface MagicTalentRow {
  id: number;
  name: string;
  stat: string;
  isTenthPct: boolean;
  levels: MagicTalentLevel[];
}

export interface RefineRankRow {
  rank: number;
  stones: number;
  gold: number;
}

export interface RefineDataset {
  '5': RefineRankRow[];
  '6': RefineRankRow[];
  '7': RefineRankRow[];
  magicPerUnlock: {
    stones: number;
    gold: number;
    count: number;
  };
}

export interface Equip7MagicSkill {
  slot: number;
  id: number;
  en: string;
  vi: string;
}

export interface Equip7Item {
  id: number;
  type: number;
  name: string;
  viName: string;
  icon: string;
  statLabel: string;
  baseStat: number;
  growStat: number;
  magics: Equip7MagicSkill[];
}

export interface UpgradesDataset {
  evolveStars: EvolveStarRow[];
  equipStars: EquipStarRow[];
  guildSkills: GuildSkillRow[];
  magicTalents: MagicTalentRow[];
  advance7Gold: number[];
  evolveCrystals: Record<string, [number, number, number, number, number]>;
  evolveCopies: Record<string, [number, number, number, number, number]>;
  refine: RefineDataset;
  equip7Items: Equip7Item[];
}

export type CalcTabId = 'advance' | 'refine' | 'evolve' | 'origin';

export interface EvolveStepItem {
  fromLabel: string;
  toLabel: string;
  isStarUp: boolean;
  gold: number;
  crystals: number | null;
  copyStar: number;
  copies: number;
}

export interface EvolveCalcResult {
  totalGold: number;
  totalCrystals: number;
  starUps: number;
  copiesByStar: Record<number, number>;
  steps: EvolveStepItem[];
}

export interface AdvanceStepItem {
  fromRank: number;
  toRank: number;
  materialRank: number | null;
  rawCards: number;
  gold: number;
}

export interface AdvanceCalcResult {
  cap: number;
  totalRawCards: number;
  totalGold: number;
  fodderBuildGold: number;
  directCounts: { r0: number; r3: number; r4: number; r5: number };
  steps: AdvanceStepItem[];
}
