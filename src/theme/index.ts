import { DarkTheme, type Theme } from 'expo-router';

export const colors = {
  /** Deep, slightly green-tinted black — calmer than pure black on OLED. */
  bg: '#050807',
  surface: '#0C1210',
  elevated: '#131B18',
  /** Refined emerald: premium, readable, not neon. */
  primary: '#3DDC97',
  secondary: '#1E9E6A',
  muted: '#7F958A',
  text: '#EEF4F0',
  textSecondary: '#9CAAA2',
  divider: '#1C2823',
  warning: '#E8B45A',
  error: '#EF6B6B',
  /** Pro / premium accent. */
  gold: '#D9B870',
  goldTint: 'rgba(217, 184, 112, 0.12)',
  /** Water tracking accent (distinct from training green). */
  water: '#5BC0EB',
  /** Text/icons placed on top of the primary. */
  onPrimary: '#03140C',
  /** Subtle tint for selected states. */
  primaryTint: 'rgba(61, 220, 151, 0.10)',
} as const;

export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 } as const;

export const radius = { sm: 8, md: 12, lg: 16, xl: 20, pill: 999 } as const;

/** Minimum comfortable touch target (Apple HIG 44pt, Material 48dp). */
export const TOUCH_TARGET = 48;

export const type = {
  display: { fontSize: 32, lineHeight: 38, fontWeight: '800' as const, letterSpacing: -0.5 },
  title: { fontSize: 24, lineHeight: 30, fontWeight: '700' as const, letterSpacing: -0.3 },
  heading: { fontSize: 18, lineHeight: 24, fontWeight: '700' as const },
  body: { fontSize: 16, lineHeight: 22, fontWeight: '400' as const },
  bodyStrong: { fontSize: 16, lineHeight: 22, fontWeight: '600' as const },
  label: { fontSize: 14, lineHeight: 18, fontWeight: '600' as const },
  caption: { fontSize: 13, lineHeight: 18, fontWeight: '400' as const },
  metric: { fontSize: 28, lineHeight: 32, fontWeight: '800' as const, fontVariant: ['tabular-nums' as const] },
} as const;

export const navigationTheme: Theme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    primary: colors.primary,
    background: colors.bg,
    card: colors.surface,
    text: colors.text,
    border: colors.divider,
    notification: colors.primary,
  },
};
