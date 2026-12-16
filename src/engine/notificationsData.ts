import type {
  AppNotification,
  NotificationsDataset,
} from '../types/notifications';

const STORAGE_KEY = 'magicdb_read_notifications_v1';

let cachedPromise: Promise<AppNotification[]> | null = null;

export function loadNotifications(): Promise<AppNotification[]> {
  if (!cachedPromise) {
    cachedPromise = fetch('./data/notifications.json')
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<NotificationsDataset>;
      })
      .then((d) => (Array.isArray(d.notifications) ? d.notifications : []))
      .catch(() => []);
  }
  return cachedPromise;
}

export function loadReadIds(): Set<string> {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return new Set<string>();
    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return new Set(parsed.filter((x): x is string => typeof x === 'string'));
    }
  } catch {
    // ignore storage errors
  }
  return new Set<string>();
}

export function saveReadIds(ids: Set<string>): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(ids)));
  } catch {
    // ignore storage errors
  }
}
