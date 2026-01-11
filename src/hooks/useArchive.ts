import { useCallback, useEffect } from 'react';
import { AppState, AppStateStatus } from 'react-native';
import { useSettingsStore, usePointerStore } from '@/src/stores';
import {
  getStalePointers,
  archivePointer,
  deleteOldArchivedPointers,
} from '@/src/lib/db';

export function useAutoArchive() {
  const { settings } = useSettingsStore();
  const { loadPointers } = usePointerStore();

  const runAutoArchive = useCallback(async () => {
    if (!settings.autoArchive.enabled) return;

    const stalePointers = await getStalePointers(settings.autoArchive.daysUntilArchive);

    for (const pointer of stalePointers) {
      await archivePointer(pointer.id);
    }

    if (stalePointers.length > 0) {
      await loadPointers();
    }

    return stalePointers.length;
  }, [settings.autoArchive.enabled, settings.autoArchive.daysUntilArchive, loadPointers]);

  const runRetentionCleanup = useCallback(async () => {
    if (!settings.archive.autoDeleteEnabled) return 0;

    const deletedCount = await deleteOldArchivedPointers(settings.archive.retentionDays);
    return deletedCount;
  }, [settings.archive.autoDeleteEnabled, settings.archive.retentionDays]);

  useEffect(() => {
    runAutoArchive();
    runRetentionCleanup();

    const handleAppStateChange = (state: AppStateStatus) => {
      if (state === 'active') {
        runAutoArchive();
        runRetentionCleanup();
      }
    };

    const subscription = AppState.addEventListener('change', handleAppStateChange);

    return () => {
      subscription.remove();
    };
  }, [runAutoArchive, runRetentionCleanup]);

  return {
    runAutoArchive,
    runRetentionCleanup,
  };
}
