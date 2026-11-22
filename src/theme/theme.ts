import { palette } from './colors';
import { fontFamily, fontSize, fontWeight, letterSpacing } from './typography';
import { radius, shadow, spacing } from './spacing';

import { bx } from './brand';
const baseTheme = { spacing, radius, shadow, fontFamily, fontSize, fontWeight, letterSpacing };

export const lightTheme = {
  ...baseTheme,
  dark: false,
  colors: {
    background: palette.lightBg,
    surface: palette.lightSurface,
    surfaceElevated: palette.lightSurfaceElevated,
    card: palette.lightSurface,

    primary: palette.primary,          // #2E0854 (Royal Velvet Purple)
    primaryLight: palette.primaryLight,// #4C1D95 (Jewel Amethyst)
    primaryDark: palette.primaryDark,  // #1E0836 (Midnight Velvet)
    accent: palette.accent,            // #4C1D95 (Royal Amethyst)
    rose: palette.rose,                // #3B0764 (Imperial Velvet)
    gold: palette.gold,                // #D97706 (18K Luxury Gold)
    vanilla: palette.lightSurfaceElevated,
    stone: palette.lightBorder,

    textPrimary: palette.lightTextPrimary,
    textSecondary: palette.lightTextSecondary,
    textMuted: palette.lightTextMuted,
    textOnPrimary: palette.white,
    textInverse: palette.primary,

    border: palette.lightBorder,
    borderLight: palette.lightBorderSoft,

    success: palette.success,
    error: palette.error,
    warning: palette.warning,
    info: palette.info,
    overlay: palette.overlay,
    statusBar: palette.lightBg,
    tabBar: palette.lightSurface,
    inputBg: palette.lightSurface,
    placeholder: palette.lightTextMuted,
  },
} as const;

export const darkTheme = {
  ...baseTheme,
  dark: true,
  colors: {
    background: palette.darkBg,
    surface: palette.darkSurface,
    surfaceElevated: palette.darkSurfaceElevated,
    card: palette.darkSurface,

    primary: bx('#4C1D95'),                // Radiant Velvet Amethyst
    primaryLight: bx('#6B21A8'),           // Bright Crystal Amethyst
    primaryDark: bx('#1E0836'),            // Midnight Deep Purple
    accent: bx('#3B0764'),                 // Imperial Amethyst
    rose: bx('#2E0854'),                   // Royal Velvet
    gold: bx('#F59E0B'),                   // 18K Sparkling Gold
    vanilla: palette.darkSurfaceElevated,
    stone: palette.darkBorder,

    textPrimary: palette.darkTextPrimary,
    textSecondary: palette.darkTextSecondary,
    textMuted: palette.darkTextMuted,
    textOnPrimary: '#FFFFFF',
    textInverse: bx('#C084FC'),

    border: palette.darkBorder,
    borderLight: palette.darkBorderSoft,

    success: '#34D399',
    error: '#F87171',
    warning: bx('#FBBF24'),
    info: '#60A5FA',
    overlay: bx('rgba(11,2,20,0.85)'),
    statusBar: palette.darkBg,
    tabBar: palette.darkSurface,
    inputBg: palette.darkSurfaceElevated,
    placeholder: palette.darkTextMuted,
  },
} as const;

export type AppTheme = typeof lightTheme | typeof darkTheme;
export type ThemeColors = AppTheme['colors'];
