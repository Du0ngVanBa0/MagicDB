import { Crown, Medal, Swords } from 'lucide-react';
import { useI18n } from '../../i18n/useI18n';
import type { EnrichedRankEntry, RankingSortMode } from '../../types/rankings';
import { LeaderAvatar7 } from './LeaderAvatar7';

interface PodiumCardsProps {
  entries: EnrichedRankEntry[];
  showServerBadge: boolean;
  sortMode: RankingSortMode;
}

interface PodiumStyle {
  card: string;
  badge: string;
  powerText: string;
  orderClass: string;
  avatarSize: 'md' | 'lg';
}

const GOLD_STYLE: PodiumStyle = {
  card: 'border-rarity-5/65 bg-surface-elevated ring-1 ring-rarity-5/25',
  badge: 'bg-rarity-5/15 text-rarity-5 border-rarity-5/50',
  powerText: 'text-rarity-5',
  orderClass: 'order-1 sm:order-2',
  avatarSize: 'lg',
};

const SILVER_STYLE: PodiumStyle = {
  card: 'border-rarity-1/45 bg-surface-elevated/80',
  badge: 'bg-rarity-1/15 text-rarity-1 border-rarity-1/45',
  powerText: 'text-text-primary',
  orderClass: 'order-2 sm:order-1 sm:mt-4',
  avatarSize: 'md',
};

const BRONZE_STYLE: PodiumStyle = {
  card: 'border-mode-hard/45 bg-surface-elevated/80',
  badge: 'bg-mode-hard-soft text-mode-hard border-mode-hard/45',
  powerText: 'text-text-primary',
  orderClass: 'order-3 sm:order-3 sm:mt-4',
  avatarSize: 'md',
};

function getPodiumStyle(place: number): PodiumStyle {
  if (place === 1) return GOLD_STYLE;
  if (place === 2) return SILVER_STYLE;
  return BRONZE_STYLE;
}

export function PodiumCards({
  entries,
  showServerBadge,
  sortMode,
}: PodiumCardsProps) {
  const { t } = useI18n();
  const top3 = entries.slice(0, 3);
  if (top3.length === 0) return null;

  return (
    <div className="grid grid-cols-1 items-start gap-3 sm:grid-cols-3">
      {top3.map((entry, idx) => {
        const place = idx + 1;
        const style = getPodiumStyle(place);

        return (
          <article
            key={entry.id}
            className={`relative flex flex-col items-center rounded-2xl border p-4 text-center transition-colors duration-150 hover:border-border-hover ${style.card} ${style.orderClass}`}
          >
            <div className="mb-3 flex h-6 w-full items-center justify-between gap-2">
              <span
                className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-extrabold ${style.badge}`}
              >
                {place === 1 ? (
                  <Crown className="h-3.5 w-3.5" />
                ) : (
                  <Medal className="h-3.5 w-3.5" />
                )}
                <span>#{entry.rank}</span>
              </span>

              {showServerBadge && (
                <span className="rounded-md border border-border bg-canvas px-2 py-0.5 text-[11px] font-bold text-text-secondary">
                  {entry.serverName}
                </span>
              )}
            </div>

            <LeaderAvatar7
              src={entry.avatar7Src}
              leader={entry.leader}
              size={style.avatarSize}
            />

            <h3
              className="mt-3 max-w-full truncate text-base font-extrabold text-text-primary"
              title={entry.name}
            >
              {entry.name}
            </h3>

            <div className="mt-1.5 flex items-center justify-center gap-2 text-xs text-text-secondary">
              {sortMode === 'level' ? (
                <>
                  <span>{entry.power.toLocaleString()}</span>
                  <span className="text-text-muted">·</span>
                  <span className="rounded-md border border-rarity-5/45 bg-rarity-5/15 px-1.5 py-px text-[11px] font-extrabold text-rarity-5">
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
                  <span className="rounded-md border border-rarity-5/45 bg-rarity-5/15 px-1.5 py-px text-[11px] font-extrabold text-rarity-5">
                    VIP {entry.vip}
                  </span>
                </>
              )}
            </div>

            <div className="mt-3 flex h-10 w-full items-center justify-center gap-1.5 rounded-xl border border-border bg-canvas/85 px-3">
              {sortMode === 'level' ? (
                <span className={`text-sm font-extrabold tracking-tight ${style.powerText}`}>
                  Lv.{entry.level}
                </span>
              ) : sortMode === 'vip' ? (
                <span className="text-sm font-extrabold tracking-tight text-rarity-5">
                  VIP {entry.vip}
                </span>
              ) : (
                <>
                  <Swords className="h-3.5 w-3.5 shrink-0 text-accent" />
                  <span className={`text-sm font-extrabold tracking-tight ${style.powerText}`}>
                    {entry.power.toLocaleString()}
                  </span>
                  <span className="text-[11px] font-medium text-text-muted">
                    {t('rankCombatPower')}
                  </span>
                </>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
}
