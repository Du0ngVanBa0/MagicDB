export type HeroSortMode =
  | 'star_desc'
  | 'name_asc'
  | 'hp_desc'
  | 'atk_desc'
  | 'def_desc'
  | 'mp_desc';

export interface HeroTalentSkill {
  id: number;
  name: string;
  desc: string;
  base: number;
  grow: number;
  chance: number;
  scope: number;
}

export interface HeroUltimateSkill {
  id: number;
  name: string;
  desc: string;
  base: number;
  grow: number;
  scope: number;
  party: number; // 1=Allies, 2=Enemies
  skillType: number; // 1=Attack, 2=Heal, 3=Buff, 4=Control
  sp: number;
  statusEffect: string;
  statusRound: number;
  statusChance: number;
}

export interface HeroAwaken {
  slot: number;
  rawLv: number;
  star: number;
  plus: number;
  id: number;
  name: string;
  desc: string;
  type: number; // 1=Battle Trigger, 2=Passive Stat, 3=Team Aura
}

export interface HeroRelationPartner {
  roleId: number;
  name: string;
}

export interface HeroRelation {
  id: number;
  name: string;
  type: number; // 1=Hero Partners, 2=Equipment
  hp: number;
  atk: number;
  def: number;
  mp: number;
  equipName?: string;
  equipStar?: number;
  partners?: HeroRelationPartner[];
}

export interface HeroRoleData {
  quality: string;
  career: number; // 1=Attack, 2=Magic, 3=Defense, 4=Power
  race: string;
  minStar: number;
  maxStar: number;
  desc: string;
  normal: HeroTalentSkill | null;
  awakens: HeroAwaken[];
  relations: HeroRelation[];
}

export interface HeroCharRaw {
  id: number;
  roleId: number;
  name: string;
  star: number;
  icon: string;
  source: string;
  hp: number;
  hpGrow: number;
  atk: number;
  atkGrow: number;
  def: number;
  defGrow: number;
  mp: number;
  mpGrow: number;
  crit: number;
  dodge: number;
  block: number;
  hit: number;
  tough: number;
  parry: number;
  sp: number;
  talent: HeroTalentSkill | null;
  ultimate: HeroUltimateSkill | null;
}

export interface HeroesRawDataset {
  roles: Record<string, HeroRoleData>;
  heroes: HeroCharRaw[];
}

export interface HeroFullEntry extends HeroCharRaw {
  quality: string;
  career: number;
  race: string;
  minStar: number;
  maxStar: number;
  desc: string;
  normal: HeroTalentSkill | null;
  awakens: HeroAwaken[];
  relations: HeroRelation[];
  searchBlob: string;
}

export interface ResolvedHeroesDb {
  allForms: HeroFullEntry[];
  uniqueLatest: HeroFullEntry[];
  byCharId: Map<number, HeroFullEntry>;
  formsByRoleId: Map<number, HeroFullEntry[]>;
  starsAvailable: number[];
}
