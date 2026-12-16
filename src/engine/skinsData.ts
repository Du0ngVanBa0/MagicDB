import type { SkinRefEntry, SkinsDataset } from '../types/skins';

let cachedPromise: Promise<SkinsDataset> | null = null;

export function loadSkinsDataset(): Promise<SkinsDataset> {
  if (!cachedPromise) {
    cachedPromise = fetch('./data/skins.json').then((res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json() as Promise<SkinsDataset>;
    });
  }
  return cachedPromise;
}

export type SkinSortMode = 'newest' | 'name_asc' | 'name_desc';

export function filterAndSortSkins(
  skins: SkinRefEntry[],
  opts: {
    query: string;
    sort: SkinSortMode;
  },
): SkinRefEntry[] {
  const q = opts.query.trim().toLowerCase();
  const list = q
    ? skins.filter((s) => `${s.name} ${s.fileKey}`.toLowerCase().includes(q))
    : [...skins];
  list.sort((a, b) => {
    if (opts.sort === 'newest') {
      const na = a.isNew ? 1 : 0;
      const nb = b.isNew ? 1 : 0;
      if (na !== nb) return nb - na;
    }
    const cmp = a.name.localeCompare(b.name, undefined, { sensitivity: 'base' });
    if (cmp !== 0) return opts.sort === 'name_desc' ? -cmp : cmp;
    return a.id.localeCompare(b.id);
  });
  return list;
}

export function buildDownloadFilename(
  skin: SkinRefEntry,
  slot: 'bigFace' | 'face',
): string {
  const safeName = skin.name.replace(/[^a-zA-Z0-9_-]+/g, '_').replace(/^_+|_+$/g, '') || 'hero';
  const stem = skin.fileKey.replace(/\.[^.]+$/, '');
  return `${safeName}_${slot}_${stem}.png`;
}

export async function downloadImageAsPng(
  url: string,
  filename: string,
): Promise<void> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const blob = await res.blob();
  const blobUrl = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = blobUrl;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(blobUrl), 2500);
}
