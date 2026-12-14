import type {
  EnrichedRankEntry,
  Leader7StarMap,
  RankingSortMode,
  RankingsPayload,
} from '../types/rankings';

let cachedLeaderMap: Leader7StarMap | null = null;

export async function loadLeader7StarMap(): Promise<Leader7StarMap> {
  if (cachedLeaderMap) return cachedLeaderMap;
  const res = await fetch('./data/leader_7star_map.json');
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }
  const parsed = (await res.json()) as Leader7StarMap;
  cachedLeaderMap = parsed;
  return parsed;
}

export function resolveLeader7Star(
  face: string,
  leader: string,
  map: Leader7StarMap,
): string {
  const cleanFace = face.trim().toLowerCase().replace(/\.(png|webp|jpg)$/i, '');
  const stem = cleanFace.replace(/\d+$/, '');
  const cleanName = leader.trim().toLowerCase();

  const file =
    map.byFace[cleanFace] ??
    map.byFace[stem] ??
    map.byName[cleanName] ??
    null;

  return file ? `./assets/leaders/${file}` : './assets/app-icon.webp';
}

function isValidPayload(data: unknown): data is RankingsPayload {
  if (!data || typeof data !== 'object') return false;
  const candidate = data as Partial<RankingsPayload>;
  return Array.isArray(candidate.servers) && typeof candidate.updated === 'number';
}

export async function fetchRankingsData(forceRefresh = false): Promise<{
  payload: RankingsPayload;
  leaderMap: Leader7StarMap;
}> {
  const leaderMap = await loadLeader7StarMap();
  const stamp = forceRefresh ? `?t=${Date.now()}` : '';

  if (import.meta.env.DEV) {
    try {
      const liveRes = await fetch(`/live-proxy.json${stamp}`, {
        cache: forceRefresh ? 'no-store' : 'default',
      });
      if (liveRes.ok) {
        const json: unknown = await liveRes.json();
        if (isValidPayload(json)) {
          return { payload: json, leaderMap };
        }
      }
    } catch {
      // Fall back quietly to bundled snapshot
    }
  }

  const staticRes = await fetch(`./data/rankings.json?t=${Date.now()}`, {
    cache: forceRefresh ? 'no-store' : 'default',
  });
  if (!staticRes.ok) {
    throw new Error(`HTTP ${staticRes.status}`);
  }
  const staticJson: unknown = await staticRes.json();
  if (!isValidPayload(staticJson)) {
    throw new Error('Invalid leaderboard data');
  }
  return { payload: staticJson, leaderMap };
}

export function buildRankingEntries(
  payload: RankingsPayload,
  selectedServer: string,
  sortMode: RankingSortMode,
  leaderMap: Leader7StarMap,
): EnrichedRankEntry[] {
  const scopeServers =
    selectedServer === 'ALL'
      ? payload.servers
      : payload.servers.filter((s) => s.name === selectedServer);

  const flat = scopeServers.flatMap((srv) =>
    srv.top.map((player, idx) => ({
      ...player,
      id: `${srv.name}-${player.name}-${idx}`,
      serverName: srv.name,
      avatar7Src: resolveLeader7Star(player.face, player.leader, leaderMap),
    })),
  );

  flat.sort((a, b) => {
    if (sortMode === 'level') {
      return b.level - a.level || b.power - a.power || b.vip - a.vip;
    }
    if (sortMode === 'vip') {
      return b.vip - a.vip || b.power - a.power || b.level - a.level;
    }
    return b.power - a.power || b.level - a.level || b.vip - a.vip;
  });

  return flat.map((item, idx) => ({
    ...item,
    rank: idx + 1,
  }));
}

export function formatUpdatedTime(unixSeconds: number, locale: 'en' | 'vi'): string {
  if (!Number.isFinite(unixSeconds) || unixSeconds <= 0) return '—';
  const date = new Date(unixSeconds * 1000);
  const diffSec = Math.round((Date.now() - date.getTime()) / 1000);

  if (diffSec >= 0 && diffSec < 60) {
    return locale === 'vi' ? 'Vừa xong' : 'Just now';
  }
  if (diffSec >= 60 && diffSec < 3600) {
    const mins = Math.floor(diffSec / 60);
    return locale === 'vi' ? `${mins} phút trước` : `${mins}m ago`;
  }
  if (diffSec >= 3600 && diffSec < 86400) {
    const hrs = Math.floor(diffSec / 3600);
    return locale === 'vi' ? `${hrs} giờ trước` : `${hrs}h ago`;
  }

  return new Intl.DateTimeFormat(locale === 'vi' ? 'vi-VN' : 'en-US', {
    month: 'short',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}
