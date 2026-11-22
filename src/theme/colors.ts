import { brandPalette } from './brand';

// Brand colours follow the theme managed in Admin → Theme & Colors (status colours stay fixed).
export const palette = brandPalette({
  // Brand core — Tarazuri Royal Velvet Dark Purple, Jewel Amethyst & 18K Luxury Gold
  primary: '#2E0854',        // Royal Velvet Dark Purple (Main brand color from logo)
  primaryLight: '#4C1D95',   // Jewel Amethyst (Vibrant Velvet Highlight)
  primaryDark: '#1E0836',    // Midnight Velvet Dark Purple (Logo Deep Base)
  accent: '#4C1D95',         // Royal Amethyst Jewel Accent
  rose: '#3B0764',           // Imperial Velvet Purple
  roseDark: '#1E0836',       // Deep Midnight Velvet
  gold: '#D97706',           // 18K Luxury Gold (Tarazuri 3D Lettering)

  // Light mode surfaces — crisp modern luxury with soft crystal lavender undertone
  lightBg: '#FAF5FF',
  lightSurface: '#FFFFFF',
  lightSurfaceElevated: '#F3E8FF',
  lightBorder: '#E9D5FF',
  lightBorderSoft: '#F3E8FF',

  // Light mode text
  lightTextPrimary: '#1E0836',
  lightTextSecondary: '#3B0764',
  lightTextMuted: '#6B21A8',

  // Dark mode surfaces — ultra-premium midnight obsidian with royal velvet glow
  darkBg: '#0B0214',
  darkSurface: '#150527',
  darkSurfaceElevated: '#1E0836',
  darkBorder: '#2E0854',
  darkBorderSoft: '#1E0836',

  // Dark mode text — high-contrast crisp platinum & lavender
  darkTextPrimary: '#FFFFFF',
  darkTextSecondary: '#E9D5FF',
  darkTextMuted: '#C084FC',

  white: '#FFFFFF',
  black: '#08070D',

  // Status — jewel-toned vibrant accents
  success: '#10B981',
  error: '#EF4444',
  warning: '#F59E0B',
  info: '#3B82F6',

  overlay: 'rgba(30, 8, 54, 0.78)',
} as const, ['success', 'error', 'warning', 'info']);
