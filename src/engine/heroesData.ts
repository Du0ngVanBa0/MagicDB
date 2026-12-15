import type {
  HeroAwaken,
  HeroFullEntry,
  HeroRelation,
  HeroesRawDataset,
  HeroSortMode,
  ResolvedHeroesDb,
} from '../types/heroes';

let cachedPromise: Promise<ResolvedHeroesDb> | null = null;

function buildResolvedDb(raw: HeroesRawDataset): ResolvedHeroesDb {
  const allForms: HeroFullEntry[] = [];
  const byCharId = new Map<number, HeroFullEntry>();
  const formsByRoleId = new Map<number, HeroFullEntry[]>();
  const starSet = new Set<number>();

  for (const ch of raw.heroes) {
    const role = raw.roles[String(ch.roleId)];
    const awakens = role?.awakens ?? [];
    const relations = role?.relations ?? [];
    const parts: string[] = [
      ch.name,
      String(ch.id),
      String(ch.roleId),
      role?.quality ?? '',
      role?.race ?? '',
      ch.ultimate?.name ?? '',
      ch.talent?.name ?? '',
    ];
    for (const a of awakens) parts.push(a.name);
    for (const r of relations) parts.push(r.name);

    const entry: HeroFullEntry = {
      ...ch,
      quality: role?.quality ?? '',
      career: role?.career ?? 0,
      race: role?.race ?? '',
      minStar: role?.minStar || ch.star,
      maxStar: role?.maxStar || ch.star,
      desc: role?.desc ?? '',
      normal: role?.normal ?? null,
      awakens,
      relations,
      searchBlob: parts.join(' ').toLowerCase(),
    };

    allForms.push(entry);
    byCharId.set(entry.id, entry);
    starSet.add(entry.star);

    const key = entry.roleId > 0 ? entry.roleId : -entry.id;
    const list = formsByRoleId.get(key);
    if (list) list.push(entry);
    else formsByRoleId.set(key, [entry]);
  }

  const uniqueLatest: HeroFullEntry[] = [];
  for (const list of formsByRoleId.values()) {
    list.sort((a, b) => a.star - b.star || a.id - b.id);
    uniqueLatest.push(list[list.length - 1]!);
  }
  uniqueLatest.sort(
    (a, b) => b.star - a.star || a.name.localeCompare(b.name) || a.id - b.id,
  );

  const starsAvailable = Array.from(starSet).sort((a, b) => b - a);

  return {
    allForms,
    uniqueLatest,
    byCharId,
    formsByRoleId,
    starsAvailable,
  };
}

export function loadHeroesDb(): Promise<ResolvedHeroesDb> {
  if (!cachedPromise) {
    cachedPromise = fetch('./data/heroes.json')
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<HeroesRawDataset>;
      })
      .then(buildResolvedDb);
  }
  return cachedPromise;
}

export function formatPermille(permille: number): string {
  if (permille % 10 === 0) return `${permille / 10}%`;
  return `${(permille / 10).toFixed(1)}%`;
}

export function formatAwakenUnlock(a: HeroAwaken): string {
  if (a.rawLv <= 0) return '-';
  return a.plus > 0 ? `${a.star}★ +${a.plus}` : `${a.star}★`;
}

export function formatRelationBonus(r: HeroRelation): string {
  const parts: string[] = [];
  if (r.hp > 0) parts.push(`HP +${formatPermille(r.hp)}`);
  if (r.atk > 0) parts.push(`ATK +${formatPermille(r.atk)}`);
  if (r.def > 0) parts.push(`DEF +${formatPermille(r.def)}`);
  if (r.mp > 0) parts.push(`Magic +${formatPermille(r.mp)}`);
  return parts.length > 0 ? parts.join(', ') : '-';
}

export function filterAndSortHeroes(
  db: ResolvedHeroesDb,
  opts: {
    star: number;
    career: number;
    query: string;
    sort: HeroSortMode;
  },
): HeroFullEntry[] {
  const source = opts.star > 0 ? db.allForms : db.uniqueLatest;
  const q = opts.query.trim().toLowerCase();

  const list = source.filter((h) => {
    if (opts.star > 0 && h.star !== opts.star) return false;
    if (opts.career > 0 && h.career !== opts.career) return false;
    if (q && !h.searchBlob.includes(q)) return false;
    return true;
  });

  const sorted = [...list];
  sorted.sort((a, b) => {
    switch (opts.sort) {
      case 'name_asc':
        return a.name.localeCompare(b.name) || b.star - a.star;
      case 'hp_desc':
        return b.hp - a.hp || b.hpGrow - a.hpGrow || b.star - a.star;
      case 'atk_desc':
        return b.atk - a.atk || b.atkGrow - a.atkGrow || b.star - a.star;
      case 'def_desc':
        return b.def - a.def || b.defGrow - a.defGrow || b.star - a.star;
      case 'mp_desc':
        return b.mp - a.mp || b.mpGrow - a.mpGrow || b.star - a.star;
      case 'star_desc':
      default:
        return (
          b.star - a.star ||
          b.maxStar - a.maxStar ||
          a.name.localeCompare(b.name) ||
          a.id - b.id
        );
    }
  });
  return sorted;
}

export function getHeroScopeKey(scope: number, party: number) {
  const isAlly = party === 1;
  switch (scope) {
    case 1: return 'heroScope1' as const;
    case 2: return 'heroScope2' as const;
    case 3: return 'heroScope3' as const;
    case 4: return 'heroScope4' as const;
    case 5: return 'heroScope5' as const;
    case 6: return 'heroScope6' as const;
    case 7: return isAlly ? ('heroScope7Ally' as const) : ('heroScope7' as const);
    case 8: return 'heroScope8' as const;
    case 9: return isAlly ? ('heroScope9Ally' as const) : ('heroScope9' as const);
    case 10: return 'heroScope10' as const;
    case 11: return 'heroScope11' as const;
    case 12:
      return isAlly
        ? ('heroScope12Ally' as const)
        : party === 2
          ? ('heroScope12Enemy' as const)
          : ('heroScope12' as const);
    case 13: return 'heroScope13' as const;
    case 14: return 'heroScope14' as const;
    case 15: return 'heroScope15' as const;
    case 16: return 'heroScope16' as const;
    case 17: return 'heroScope17' as const;
    case 18: return 'heroScope18' as const;
    default: return null;
  }
}

export function formatStatusTag(
  effect: string,
  chance: number,
  round: number,
): string {
  if (!effect) return '';
  const meta: string[] = [];
  if (chance > 0 && chance < 1000) meta.push(formatPermille(chance));
  if (round > 0) meta.push(`${round}R`);
  return meta.length > 0 ? `${effect} (${meta.join(' · ')})` : effect;
}

export function formatGrowPerLv(rawGrow: number, evolvePlus = 0): string {
  const clamped = Math.max(0, Math.min(4, Math.trunc(evolvePlus)));
  const scaled = rawGrow * (6 + clamped);
  const val = scaled / 100;
  const maxFrac = scaled % 100 === 0 ? 0 : scaled % 10 === 0 ? 1 : 2;
  return `${val.toLocaleString(undefined, {
    minimumFractionDigits: 0,
    maximumFractionDigits: maxFrac,
  })}/lv`;
}

export function formatHeroPlainText(
  hero: HeroFullEntry,
  careerLabel: string,
  evolvePlus = 0,
): string {
  const lines: string[] = [];
  const plusTag = evolvePlus > 0 ? ` +${evolvePlus}` : '';
  lines.push(
    `${hero.name} (${hero.star}★${plusTag} | ${hero.quality || '-'} | ${careerLabel})`,
  );
  lines.push(
    `ID: ${hero.id} | RoleID: ${hero.roleId} | ${hero.minStar}★-${hero.maxStar}★${hero.race ? ` | ${hero.race}` : ''}`,
  );
  if (hero.desc && hero.desc.toLowerCase() !== hero.name.toLowerCase()) {
    lines.push(hero.desc);
  }
  lines.push('');
  lines.push(
    `HP: ${hero.hp.toLocaleString()} (+${formatGrowPerLv(hero.hpGrow, evolvePlus)}) | ATK: ${hero.atk.toLocaleString()} (+${formatGrowPerLv(hero.atkGrow, evolvePlus)}) | DEF: ${hero.def.toLocaleString()} (+${formatGrowPerLv(hero.defGrow, evolvePlus)}) | Magic: ${hero.mp.toLocaleString()} (+${formatGrowPerLv(hero.mpGrow, evolvePlus)})`,
  );
  if (hero.ultimate) {
    const u = hero.ultimate;
    const uTags: string[] = [];
    if (hero.sp > 0) uTags.push(`SP ${hero.sp}`);
    if (u.base > 0 && u.skillType !== 3) {
      const prefix = u.skillType === 2 ? 'Heal' : 'DMG';
      uTags.push(`${prefix} ${u.base}%`);
    }
    if (u.statusEffect && u.statusChance > 0) {
      uTags.push(formatStatusTag(u.statusEffect, u.statusChance, u.statusRound));
    }
    lines.push('');
    lines.push(
      `[Ultimate] ${u.name}${uTags.length ? ` (${uTags.join(' | ')})` : ''}`,
    );
    if (u.desc) lines.push(`  ${u.desc}`);
  }
  if (hero.talent) {
    const tl = hero.talent;
    const tTags: string[] = [];
    if (tl.chance > 0) tTags.push(formatPermille(tl.chance));
    if (tl.base > 0) tTags.push(`DMG ${tl.base}%`);
    lines.push(
      `[Talent] ${tl.name}${tTags.length ? ` (${tTags.join(' | ')})` : ''}`,
    );
    if (tl.desc) lines.push(`  ${tl.desc}`);
  }
  if (hero.awakens.length > 0) {
    lines.push('');
    lines.push('=== AWAKEN ===');
    for (const a of hero.awakens) {
      lines.push(`  [${formatAwakenUnlock(a)}] ${a.name} — ${a.desc}`);
    }
  }
  if (hero.relations.length > 0) {
    lines.push('');
    lines.push('=== FATE BONDS ===');
    for (const r of hero.relations) {
      const req =
        r.type === 2
          ? `${r.equipName ?? 'Equipment'}${r.equipStar ? ` (${r.equipStar}★)` : ''}`
          : (r.partners ?? []).map((p) => p.name).join(' + ');
      lines.push(`  • ${r.name}: ${req} => ${formatRelationBonus(r)}`);
    }
  }
  return lines.join('\n');
}
