import { useColorScheme } from 'react-native';
import { useSettingsStore } from '@/src/stores';
import { COLORS } from '@/src/constants';

export function useTheme() {
  const systemColorScheme = useColorScheme();
  const { settings, setTheme } = useSettingsStore();

  const effectiveTheme =
    settings.theme === 'system' ? systemColorScheme ?? 'light' : settings.theme;

  const isDark = effectiveTheme === 'dark';
  const colors = isDark ? COLORS.dark : COLORS.light;

  return {
    theme: settings.theme,
    effectiveTheme,
    isDark,
    colors,
    setTheme,
  };
}
