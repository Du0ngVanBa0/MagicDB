import { Crown, Swords } from 'lucide-react';
import type { EnrichedRankEntry, RankingSortMode } from '../../types/rankings';
import { LeaderAvatar7 } from './LeaderAvatar7';

interface RankingListProps {
  entries: EnrichedRankEntry[];
  showServerBadge: boolean;
  sortMode: RankingSortMode;
}

function getRankBadgeClass(rank: number): string {
  if (rank === 1) return 'border-rarity-5/60 bg-rarity-5/15 text-rarity-5';
  if (rank === 2) return 'border-rarity-1/50 bg-rarity-1/15 text-rarity-1';
  if (rank === 3) return 'border-mode-hard/55 bg-mode-hard-soft text-mode-hard';
  return 'border-border bg-canvas text-text-secondary';
}

export function RankingList({
  entries,
  showServerBadge,
  sortMode,
}: RankingListProps) {
  if (entries.length === 0) return null;

  return (
    <div className="flex flex-col gap-2">
      {entries.map((entry) => (
        <div
          key={entry.id}
          className={`flex items-center gap-2.5 rounded-xl border px-3 py-2.5 transition-colors duration-150 sm:gap-3.5 sm:px-4 ${
            entry.rank === 1
              ? 'border-rarity-5/50 bg-surface-elevated'
              : 'border-border bg-surface-elevated/60 hover:border-border-hover hover:bg-surface-hover'
          }`}
        >
          <div
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border text-xs font-extrabold ${getRankBadgeClass(entry.rank)}`}
          >
            {entry.rank === 1 ? (
              <Crown className="h-4 w-4" />
            ) : (
              <span>#{entry.rank}</span>
            )}
          </div>

          <LeaderAvatar7
            src={entry.avatar7Src}
            leader={entry.leader}
            size="sm"
          />

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <span
                className="truncate text-sm font-bold text-text-primary sm:text-[15px]"
                title={entry.name}
              >
                {entry.name}
              </span>
              {showServerBadge && (
                <span className="shrink-0 rounded-md border border-border bg-canvas px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-text-secondary">
                  {entry.serverName}
                </span>
              )}
            </div>

            <div className="mt-1 flex items-center gap-2 text-xs text-text-secondary">
              {sortMode === 'level' ? (
                <>
                  <span>{entry.power.toLocaleString()}</span>
                  <span className="text-text-muted">·</span>
                  <span className="inline-flex items-center rounded-md border border-rarity-5/45 bg-rarity-5/15 px-1.5 py-px text-[11px] font-extrabold leading-tight text-rarity-5">
                    VIP {entry.vip}
                  </span>
                </>
              ) : sortMode === 'vip' ? (
                <>
                  <span>Lv.{entry.level}</span>
                  <span className="text-text-muted">·</span>
                  <span>{entry.power.toLocaleString()}</span>
                </>
              ) : (
                <>
                  <span>Lv.{entry.level}</span>
                  <span className="text-text-muted">·</span>
                  <span className="inline-flex items-center rounded-md border border-rarity-5/45 bg-rarity-5/15 px-1.5 py-px text-[11px] font-extrabold leading-tight text-rarity-5">
                    VIP {entry.vip}
                  </span>
                </>
              )}
            </div>
          </div>

          <div className="inline-flex shrink-0 items-center gap-1.5 text-sm font-extrabold text-text-primary sm:text-base">
            {sortMode === 'level' ? (
              <span className={entry.rank === 1 ? 'text-rarity-5' : 'text-accent'}>
                Lv.{entry.level}
              </span>
            ) : sortMode === 'vip' ? (
              <span className="rounded-md border border-rarity-5/45 bg-rarity-5/15 px-2 py-0.5 text-xs font-extrabold text-rarity-5 sm:text-sm">
                VIP {entry.vip}
              </span>
            ) : (
              <>
                <Swords className="hidden h-3.5 w-3.5 text-accent sm:inline-block" />
                <span className={entry.rank === 1 ? 'text-rarity-5' : ''}>
                  {entry.power.toLocaleString()}
                </span>
              </>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
