/**
 * Design tokens: the single source of truth for colours, spacing,
 * radii and typography. Screens never hard-code these values.
 */

export type ColorPalette = {
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  textMuted: string;
  primary: string;
  primaryText: string;
  accent: string;
  danger: string;
  success: string;
  border: string;
  overlay: string;
};

export const palettes: Record<'light' | 'dark', ColorPalette> = {
  light: {
    background: '#F4F6FA',
    surface: '#FFFFFF',
    surfaceAlt: '#E9EDF5',
    text: '#0B1F3A',
    textMuted: '#5B6B82',
    primary: '#1452CC',
    primaryText: '#FFFFFF',
    accent: '#E5484D',
    danger: '#C62828',
    success: '#2E7D32',
    border: '#D5DCE8',
    overlay: 'rgba(11, 31, 58, 0.55)',
  },
  dark: {
    background: '#0A111C',
    surface: '#131D2B',
    surfaceAlt: '#1C2939',
    text: '#EEF2F8',
    textMuted: '#9AA8BC',
    primary: '#5B8DEF',
    primaryText: '#0A111C',
    accent: '#FF6B6F',
    danger: '#FF7A7A',
    success: '#6BCB77',
    border: '#26354A',
    overlay: 'rgba(0, 0, 0, 0.6)',
  },
};

export const spacing = {
  xxs: 2,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
} as const;

export const radius = {
  sm: 6,
  md: 12,
  lg: 18,
  pill: 999,
} as const;

export const typography = {
  display: { fontSize: 28, fontWeight: '800', lineHeight: 34 },
  title: { fontSize: 22, fontWeight: '700', lineHeight: 28 },
  subtitle: { fontSize: 17, fontWeight: '600', lineHeight: 22 },
  body: { fontSize: 15, fontWeight: '400', lineHeight: 21 },
  caption: { fontSize: 13, fontWeight: '500', lineHeight: 18 },
  label: { fontSize: 14, fontWeight: '600', lineHeight: 18 },
} as const;

export const layout = {
  /** Apple HIG / Material minimum touch target. */
  minTouchTarget: 44,
  maxContentWidth: 1100,
  /** Breakpoints (dp) used to pick the number of grid columns. */
  breakpoints: { tablet: 700, desktop: 1024 },
} as const;

export type ThemeMode = 'system' | 'light' | 'dark';

export type AppTheme = {
  dark: boolean;
  colors: ColorPalette;
  spacing: typeof spacing;
  radius: typeof radius;
  typography: typeof typography;
  layout: typeof layout;
};

export const buildTheme = (scheme: 'light' | 'dark'): AppTheme => ({
  dark: scheme === 'dark',
  colors: palettes[scheme],
  spacing,
  radius,
  typography,
  layout,
});
