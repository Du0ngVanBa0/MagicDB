import {
  Activity,
  ArrowUpDown,
  ChevronDown,
  ChevronUp,
  Clock,
  Globe2,
  RefreshCw,
  Users,
} from 'lucide-react';
import { useState } from 'react';
import { formatUpdatedTime } from '../../engine/rankingsApi';
import { useI18n } from '../../i18n/useI18n';
import type { RankingSortMode, RankingsPayload } from '../../types/rankings';
import { SelectDropdown } from '../ui/SelectDropdown';

interface ServerTabsBarProps {
  payload: RankingsPayload;
  selectedServer: string;
  onSelectServer: (server: string) => void;
  sortMode: RankingSortMode;
  onSortModeChange: (mode: RankingSortMode) => void;
  refreshing: boolean;
  onRefresh: () => void;
}

export function ServerTabsBar({
  payload,
  selectedServer,
  onSelectServer,
  sortMode,
  onSortModeChange,
  refreshing,
  onRefresh,
}: ServerTabsBarProps) {
  const { locale, t } = useI18n();
  const [expanded, setExpanded] = useState(false);

  const activeServer =
    selectedServer === 'ALL'
      ? null
      : payload.servers.find((s) => s.name === selectedServer) ?? null;

  const totalPlayers = activeServer
    ? activeServer.players
    : payload.servers.reduce((sum, s) => sum + s.players, 0);

  const totalActive24h = activeServer
    ? activeServer.active24h
    : payload.servers.reduce((sum, s) => sum + s.active24h, 0);

  const anyMaintenance = activeServer
    ? activeServer.maintenance
    : payload.servers.some((s) => s.maintenance);

  const updatedLabel = formatUpdatedTime(payload.updated, locale);

  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-border bg-surface/90 p-3.5 shadow-sm sm:p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onSelectServer('ALL')}
            className={`inline-flex h-9 shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border px-3 text-xs font-bold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-accent ${
              selectedServer === 'ALL'
                ? 'border-accent bg-accent text-text-inverse'
                : 'border-border bg-canvas text-text-secondary hover:border-border-hover hover:text-text-primary'
            }`}
          >
            <Globe2 className="h-3.5 w-3.5" />
            <span>{t('rankAllServers')}</span>
          </button>

          {!expanded && activeServer && (
            <span className="inline-flex h-9 shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-accent bg-accent px-3 text-xs font-bold text-text-inverse">
              <span
                className={`h-2 w-2 rounded-full ${
                  activeServer.maintenance ? 'bg-mode-hard' : 'bg-text-inverse'
                }`}
              />
              <span>{activeServer.name}</span>
            </span>
          )}

          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
            className="inline-flex h-9 min-w-[116px] shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-border bg-canvas px-3 text-xs font-semibold text-text-secondary transition-colors duration-150 hover:border-border-hover hover:bg-surface-hover hover:text-text-primary focus-visible:outline-2 focus-visible:outline-accent"
          >
            <span>
              {expanded
                ? t('rankCollapseServers')
                : `${t('rankExpandServers')} (${payload.servers.length})`}
            </span>
            {expanded ? (
              <ChevronUp className="h-3.5 w-3.5 text-accent" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5 text-accent" />
            )}
          </button>
        </div>

        <SelectDropdown<RankingSortMode>
          value={sortMode}
          onChange={onSortModeChange}
          icon={<ArrowUpDown className="h-3.5 w-3.5" />}
          options={[
            { value: 'power', label: t('rankSortPower') },
            { value: 'level', label: t('rankSortLevel') },
            { value: 'vip', label: t('rankSortVip') },
          ]}
        />
      </div>

      {expanded && (
        <div className="flex flex-wrap items-center gap-2 border-t border-border pt-3">
          {payload.servers.map((srv) => {
            const active = selectedServer === srv.name;
            return (
              <button
                key={srv.name}
                type="button"
                onClick={() => onSelectServer(srv.name)}
                className={`inline-flex h-9 shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg border px-3 text-xs font-bold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-accent ${
                  active
                    ? 'border-accent bg-accent text-text-inverse'
                    : 'border-border bg-canvas text-text-secondary hover:border-border-hover hover:text-text-primary'
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    srv.maintenance
                      ? 'bg-mode-hard'
                      : active
                        ? 'bg-text-inverse'
                        : 'bg-mode-normal'
                  }`}
                />
                <span>{srv.name}</span>
              </button>
            );
          })}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-border pt-3 text-xs">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-text-secondary">
          <span className="inline-flex items-center gap-1.5">
            <Users className="h-3.5 w-3.5 text-accent" />
            <span>{t('rankPlayers')}:</span>
            <strong className="text-text-primary">
              {totalPlayers.toLocaleString()}
            </strong>
          </span>

          <span className="inline-flex items-center gap-1.5">
            <Activity className="h-3.5 w-3.5 text-mode-normal" />
            <span>{t('rankActive24h')}:</span>
            <strong className="text-text-primary">
              {totalActive24h.toLocaleString()}
            </strong>
          </span>

          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-bold ${
              anyMaintenance
                ? 'bg-mode-hard-soft text-mode-hard'
                : 'bg-mode-normal-soft text-mode-normal'
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                anyMaintenance ? 'bg-mode-hard' : 'bg-mode-normal'
              }`}
            />
            <span>{anyMaintenance ? t('rankMaintenance') : t('rankOnline')}</span>
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          <span className="inline-flex items-center gap-1 text-text-muted">
            <Clock className="h-3.5 w-3.5" />
            <span>
              {t('rankUpdatedAt')}: {updatedLabel}
            </span>
          </span>

          <button
            type="button"
            disabled={refreshing}
            onClick={onRefresh}
            className="inline-flex h-8 min-w-[100px] cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-border bg-canvas px-2.5 text-xs font-semibold text-text-primary transition-colors duration-150 hover:border-border-hover hover:bg-surface-hover disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-accent"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 text-accent ${refreshing ? 'animate-spin' : ''}`}
            />
            <span>{t('rankRefresh')}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
