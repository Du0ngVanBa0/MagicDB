export type ItemKind = 0 | 1 | 2 | 4 | 5 | 6 | 7;
export type DifficultyMode = 0 | 1 | 2 | 3;
export type SortMode = 'star_desc' | 'stages_desc' | 'name_asc';
export type ViewMode = 'grid' | 'list';
export type ThemeMode = 'night' | 'light';
export type Locale = 'en' | 'vi';

export interface ModeSummary {
  totalStages: number;
  normalStages: number;
  hardStages: number;
  sssStages: number;
  totalItems: number;
  fragmentItems: number;
  heroItems: number;
  equipItems: number;
  propItems: number;
}

export interface ItemQueryResult {
  key: string;
  kind: ItemKind;
  tid: number;
  name: string;
  star: number;
  icon: string;
  matchedCount: number;
  normalCount: number;
  hardCount: number;
  sssCount: number;
}

export interface ResolvedStageDrop {
  key: string;
  kind: ItemKind;
  name: string;
  star: number;
  icon: string;
  amt: number;
  bonus: boolean;
}

export interface StageHitOutput {
  qid: number;
  diff: 1 | 2 | 3;
  map: number;
  ord: number;
  ch: number;
  chName: string;
  stg: number;
  stgName: string;
  lv: number;
  mlv: string;
  fc: number;
  ap: number;
  exp: number;
  gold: number;
  amt: number;
  bonus: boolean;
  allDrops: ResolvedStageDrop[];
}

export interface QueryResponse {
  items: ItemQueryResult[];
  elapsedMs: number;
}
