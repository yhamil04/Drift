export type ThemeMode = 'light' | 'dark' | 'system';
export type DayOfWeek = 0 | 1 | 2 | 3 | 4 | 5 | 6;

export interface WindDownSettings {
  enabled: boolean;
  time: string; // HH:mm format
  notificationEnabled: boolean;
}

export interface WeeklyReviewSettings {
  enabled: boolean;
  dayOfWeek: DayOfWeek;
  time: string; // HH:mm format
  notificationEnabled: boolean;
}

export interface ArchiveSettings {
  retentionDays: number;
  autoDeleteEnabled: boolean;
}

export interface AutoArchiveSettings {
  enabled: boolean;
  daysUntilArchive: number;
}

export interface SyncSettings {
  enabled: boolean;
  lastSyncedAt: string | null;
}

export interface AppSettings {
  windDown: WindDownSettings;
  weeklyReview: WeeklyReviewSettings;
  theme: ThemeMode;
  archive: ArchiveSettings;
  autoArchive: AutoArchiveSettings;
  sync: SyncSettings;
}
