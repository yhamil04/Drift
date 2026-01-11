import type { AppSettings } from '@/src/types';

export const DEFAULT_SETTINGS: AppSettings = {
  windDown: {
    enabled: true,
    time: '21:30',
    notificationEnabled: true,
  },
  weeklyReview: {
    enabled: true,
    dayOfWeek: 0, // Sunday
    time: '10:00',
    notificationEnabled: true,
  },
  theme: 'system',
  archive: {
    retentionDays: 30,
    autoDeleteEnabled: false,
  },
  autoArchive: {
    enabled: true,
    daysUntilArchive: 7,
  },
  sync: {
    enabled: false,
    lastSyncedAt: null,
  },
};

export const DAY_NAMES = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
] as const;

export const AUTO_ARCHIVE_DAYS = 7;
export const DEFAULT_RETENTION_DAYS = 30;
