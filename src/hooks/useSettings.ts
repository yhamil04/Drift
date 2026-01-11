import { useEffect } from 'react';
import { useSettingsStore } from '@/src/stores';

export function useSettings() {
  const store = useSettingsStore();

  useEffect(() => {
    store.loadSettings();
  }, []);

  return store;
}
