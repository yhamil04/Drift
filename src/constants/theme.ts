export const COLORS = {
  light: {
    background: '#FFFFFF',
    surface: '#F8F9FA',
    surfaceElevated: '#FFFFFF',
    primary: '#1A1A1A',
    secondary: '#6B7280',
    muted: '#9CA3AF',
    border: '#E5E7EB',
    accent: '#3B82F6',
    accentMuted: '#93C5FD',
    danger: '#EF4444',
  },
  dark: {
    background: '#0A0A0A',
    surface: '#171717',
    surfaceElevated: '#262626',
    primary: '#FAFAFA',
    secondary: '#A1A1AA',
    muted: '#71717A',
    border: '#27272A',
    accent: '#60A5FA',
    accentMuted: '#1D4ED8',
    danger: '#F87171',
  },
} as const;

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

export const FONT_SIZES = {
  xs: 12,
  sm: 14,
  base: 16,
  lg: 18,
  xl: 20,
  '2xl': 24,
  '3xl': 30,
} as const;

export const BORDER_RADIUS = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  full: 9999,
} as const;
