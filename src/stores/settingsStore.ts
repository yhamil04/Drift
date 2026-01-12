import { create } from 'zustand';
import type { AppSettings, ThemeMode, DayOfWeek } from '@/src/types';
import { DEFAULT_SETTINGS } from '@/src/constants';
import * as db from '@/src/lib/db';

const SETTINGS_KEY = 'app_settings';

interface SettingsState {
  settings: AppSettings;
  isLoading: boolean;

  loadSettings: () => Promise<void>;
  updateSettings: (partial: Partial<AppSettings>) => Promise<void>;
  setTheme: (theme: ThemeMode) => Promise<void>;
  setWindDownTime: (time: string) => Promise<void>;
  setWindDownEnabled: (enabled: boolean) => Promise<void>;
  setWindDownNotification: (enabled: boolean) => Promise<void>;
  setWeeklyReviewDay: (day: DayOfWeek) => Promise<void>;
  setWeeklyReviewTime: (time: string) => Promise<void>;
  setWeeklyReviewEnabled: (enabled: boolean) => Promise<void>;
  setArchiveRetention: (days: number) => Promise<void>;
  resetSettings: () => Promise<void>;
}

export const useSettingsStore = create<SettingsState>((set, get) => ({
  settings: DEFAULT_SETTINGS,
  isLoading: true,

  loadSettings: async () => {
    set({ isLoading: true });
    try {
      const saved = await db.getSetting<AppSettings>(SETTINGS_KEY);
      if (saved) {
        set({ settings: { ...DEFAULT_SETTINGS, ...saved }, isLoading: false });
      } else {
        await db.setSetting(SETTINGS_KEY, DEFAULT_SETTINGS);
        set({ isLoading: false });
      }
    } catch (error) {
      console.error('Failed to load settings:', error);
      set({ isLoading: false });
    }
  },

  updateSettings: async (partial: Partial<AppSettings>) => {
    const newSettings = { ...get().settings, ...partial };
    set({ settings: newSettings });
    await db.setSetting(SETTINGS_KEY, newSettings);
  },

  setTheme: async (theme: ThemeMode) => {
    await get().updateSettings({ theme });
  },

  setWindDownTime: async (time: string) => {
    const windDown = { ...get().settings.windDown, time };
    await get().updateSettings({ windDown });
  },

  setWindDownEnabled: async (enabled: boolean) => {
    const windDown = { ...get().settings.windDown, enabled };
    await get().updateSettings({ windDown });
  },

  setWindDownNotification: async (enabled: boolean) => {
    const windDown = { ...get().settings.windDown, notificationEnabled: enabled };
    await get().updateSettings({ windDown });
  },

  setWeeklyReviewDay: async (day: DayOfWeek) => {
    const weeklyReview = { ...get().settings.weeklyReview, dayOfWeek: day };
    await get().updateSettings({ weeklyReview });
  },

  setWeeklyReviewTime: async (time: string) => {
    const weeklyReview = { ...get().settings.weeklyReview, time };
    await get().updateSettings({ weeklyReview });
  },

  setWeeklyReviewEnabled: async (enabled: boolean) => {
    const weeklyReview = { ...get().settings.weeklyReview, enabled };
    await get().updateSettings({ weeklyReview });
  },

  setArchiveRetention: async (days: number) => {
    const archive = { ...get().settings.archive, retentionDays: days };
    await get().updateSettings({ archive });
  },

  resetSettings: async () => {
    set({ settings: DEFAULT_SETTINGS });
    await db.setSetting(SETTINGS_KEY, DEFAULT_SETTINGS);
  },
}));
