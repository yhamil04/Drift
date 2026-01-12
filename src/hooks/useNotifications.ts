import { useEffect } from 'react';
import { useRouter } from 'expo-router';
import { useSettingsStore } from '@/src/stores';
import {
  scheduleWindDownNotification,
  scheduleWeeklyReviewNotification,
  cancelWindDownNotification,
  cancelWeeklyReviewNotification,
  addNotificationResponseListener,
} from '@/src/lib/notifications';

export function useNotifications() {
  const router = useRouter();
  const { settings } = useSettingsStore();

  useEffect(() => {
    if (settings.windDown.enabled && settings.windDown.notificationEnabled) {
      scheduleWindDownNotification(settings.windDown.time);
    } else {
      cancelWindDownNotification();
    }
  }, [
    settings.windDown.enabled,
    settings.windDown.notificationEnabled,
    settings.windDown.time,
  ]);

  useEffect(() => {
    if (settings.weeklyReview.enabled && settings.weeklyReview.notificationEnabled) {
      scheduleWeeklyReviewNotification(
        settings.weeklyReview.dayOfWeek,
        settings.weeklyReview.time
      );
    } else {
      cancelWeeklyReviewNotification();
    }
  }, [
    settings.weeklyReview.enabled,
    settings.weeklyReview.notificationEnabled,
    settings.weeklyReview.dayOfWeek,
    settings.weeklyReview.time,
  ]);

  useEffect(() => {
    const subscription = addNotificationResponseListener((response) => {
      const data = response.notification.request.content.data;

      if (data?.type === 'wind-down') {
        router.push('/(tabs)/wind-down');
      } else if (data?.type === 'weekly-review') {
        router.push('/(tabs)/review');
      }
    });

    return () => subscription.remove();
  }, [router]);
}
