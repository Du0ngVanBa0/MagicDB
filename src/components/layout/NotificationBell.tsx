import { Bell, CheckCheck, ChevronRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import {
  loadNotifications,
  loadReadIds,
  saveReadIds,
} from '../../engine/notificationsData';
import { useI18n } from '../../i18n/useI18n';
import type { AppNotification } from '../../types/notifications';
import type { AppRoute } from './Sidebar';

interface NotificationBellProps {
  onNavigate: (route: AppRoute) => void;
}

export function NotificationBell({ onNavigate }: NotificationBellProps) {
  const { locale, t } = useI18n();
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState<AppNotification[]>([]);
  const [readIds, setReadIds] = useState<Set<string>>(() => loadReadIds());
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let alive = true;
    loadNotifications().then((list) => {
      if (alive) setItems(list);
    });
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onDocDown = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDocDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDocDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const unreadCount = items.reduce(
    (acc, it) => (readIds.has(it.id) ? acc : acc + 1),
    0,
  );

  const updateRead = (next: Set<string>) => {
    setReadIds(next);
    saveReadIds(next);
  };

  const handleMarkAllRead = () => {
    const next = new Set(readIds);
    for (const it of items) next.add(it.id);
    updateRead(next);
  };

  const handleToggleItemRead = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    const next = new Set(readIds);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    updateRead(next);
  };

  const handleClickItem = (item: AppNotification) => {
    if (!readIds.has(item.id)) {
      const next = new Set(readIds);
      next.add(item.id);
      updateRead(next);
    }
    setOpen(false);
    onNavigate(item.targetRoute);
  };

  return (
    <div ref={wrapRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={t('notifTitle')}
        aria-expanded={open}
        title={t('notifTitle')}
        className="relative flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-border bg-surface text-text-secondary transition-colors hover:border-border-hover hover:bg-surface-hover hover:text-text-primary focus-visible:outline-2 focus-visible:outline-accent sm:h-9 sm:w-9"
      >
        <Bell className="h-4 w-4" />
        {unreadCount > 0 && (
          <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-mode-sss px-1 font-mono text-[10px] font-extrabold leading-none text-text-inverse shadow-xs">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div
          role="region"
          aria-label={t('notifTitle')}
          className="fixed right-3 top-[68px] z-50 w-[min(360px,calc(100vw-24px))] overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl sm:absolute sm:right-0 sm:top-11"
        >
          <div className="flex items-center justify-between gap-2 border-b border-border bg-canvas/70 px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="text-sm font-extrabold text-text-primary">
                {t('notifTitle')}
              </span>
              {unreadCount > 0 && (
                <span className="rounded-full bg-accent-soft px-2 py-0.5 font-mono text-[10px] font-extrabold text-accent">
                  {unreadCount} {t('notifUnread')}
                </span>
              )}
            </div>
            {unreadCount > 0 && (
              <button
                type="button"
                onClick={handleMarkAllRead}
                className="inline-flex cursor-pointer items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-bold text-accent transition-colors hover:bg-accent-soft"
              >
                <CheckCheck className="h-3.5 w-3.5" />
                <span>{t('notifMarkAllRead')}</span>
              </button>
            )}
          </div>

          <div className="max-h-[360px] divide-y divide-border/70 overflow-y-auto overscroll-contain">
            {items.length === 0 ? (
              <div className="px-4 py-8 text-center text-xs text-text-muted">
                {t('notifEmpty')}
              </div>
            ) : (
              items.map((item) => {
                const isRead = readIds.has(item.id);
                const title = locale === 'vi' ? item.titleVi : item.titleEn;
                const body = locale === 'vi' ? item.bodyVi : item.bodyEn;
                return (
                  <div
                    key={item.id}
                    role="button"
                    tabIndex={0}
                    onClick={() => handleClickItem(item)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleClickItem(item);
                      }
                    }}
                    className={`flex cursor-pointer items-start gap-2.5 px-4 py-3 text-left transition-colors duration-150 hover:bg-surface-hover/70 ${
                      isRead ? 'bg-surface' : 'bg-accent-soft/35'
                    }`}
                  >
                    <span
                      className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${
                        isRead ? 'bg-border-hover' : 'bg-accent'
                      }`}
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <span
                          className={`text-xs leading-snug ${
                            isRead
                              ? 'font-semibold text-text-secondary'
                              : 'font-extrabold text-text-primary'
                          }`}
                        >
                          {title}
                        </span>
                        <ChevronRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-text-muted" />
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-text-secondary">
                        {body}
                      </p>
                      <div className="mt-2 flex items-center justify-between gap-2 text-[10px]">
                        <span className="font-mono text-text-muted">
                          {item.date} ·{' '}
                          {isRead ? t('notifRead') : t('notifUnread')}
                        </span>
                        <button
                          type="button"
                          onClick={(e) => handleToggleItemRead(e, item.id)}
                          className="cursor-pointer font-bold text-accent hover:underline"
                        >
                          {isRead ? t('notifMarkUnread') : t('notifMarkRead')}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}
