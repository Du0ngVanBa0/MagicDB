import type { AppRoute } from '../components/layout/Sidebar';

export interface AppNotification {
  id: string;
  date: string;
  titleVi: string;
  titleEn: string;
  bodyVi: string;
  bodyEn: string;
  targetRoute: AppRoute;
  targetAppAction?: string;
}

export interface NotificationsDataset {
  notifications: AppNotification[];
}
