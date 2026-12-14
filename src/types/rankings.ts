export interface RankingPlayer {
  name: string;
  level: number;
  vip: number;
  power: number;
  leader: string;
  face: string;
}

export interface ServerRanking {
  name: string;
  players: number;
  active24h: number;
  maintenance: boolean;
  top: RankingPlayer[];
}

export interface RankingsPayload {
  updated: number;
  servers: ServerRanking[];
}

export interface Leader7StarMap {
  byFace: Record<string, string>;
  byName: Record<string, string>;
}

export type RankingSortMode = 'power' | 'level' | 'vip';

export interface EnrichedRankEntry extends RankingPlayer {
  id: string;
  rank: number;
  serverName: string;
  avatar7Src: string;
}
