export type SkinCollection = 'custom' | 'alternate';
export type SkinCollectionFilter = 'all' | SkinCollection;

export interface SkinRefEntry {
  id: string;
  name: string;
  star: number;
  fileKey: string;
  collection: SkinCollection;
  w: number;
  h: number;
  hasFace: boolean;
  big: string;
  face: string;
  isNew?: boolean;
}

export interface SkinsDataset {
  version: string;
  total: number;
  customCount: number;
  alternateCount: number;
  skins: SkinRefEntry[];
}
