/**
 * SmokeReset — Design System Color Tokens
 * All colors derived from the official SmokeReset brand palette.
 */

export const Colors = {
  // ─── Brand Colors ───────────────────────────────
  accentGreen: '#72A982',      // Soft Mint / Sage Green (Growth & Reset)
  slateBlue: '#6A8EAE',        // Muted Slate Blue (Smoke & Calm)
  brandGreen: '#72A982',       // Alias for compatibility
  brandBlue: '#6A8EAE',        // Alias for compatibility
  brandGreenDark: '#5B8F6B',   // Darker sage for pressed states
  brandBlueDark: '#537493',    // Darker slate blue for pressed states
  brandGreenLight: '#E8F3EC',  // Soft sage background container
  brandBlueLight: '#E6EFF5',   // Soft blue background container
  inactiveDot: '#CBD5E1',      // Muted dot indicator color

  // ─── Light Theme ───────────────────────────────
  light: {
    background: '#F7F9F8',       // Soft, clean neutral off-white
    card: '#FFFFFF',             // Pure White with subtle drop shadows
    cardBorder: '#E2E8F0',       // Soft subtle border
    textPrimary: '#1E293B',      // Dark Slate for crisp readability
    textSecondary: '#64748B',    // Muted Gray-Blue for subheadings
    textTertiary: '#94A3B8',     // Dim helper text
    surface: '#FFFFFF',          // Surface layer
    divider: '#E2E8F0',          // Divider lines
    tabBar: '#FFFFFF',           // Tab bar bg
    tabBarBorder: '#E2E8F0',
    statusBar: 'dark' as const,
  },

  // ─── Dark Theme ────────────────────────────────
  dark: {
    background: '#0F172A',       // Deep Slate Charcoal
    card: '#1E293B',             // Dark slate card
    cardBorder: '#334155',       // Dark border
    textPrimary: '#F8FAFC',      // Crisp light text
    textSecondary: '#94A3B8',    // Muted text
    textTertiary: '#64748B',     // Dim text
    surface: '#1E293B',          // Surface layer
    divider: '#334155',          // Dark divider
    tabBar: '#1E293B',           // Tab bar bg
    tabBarBorder: '#334155',
    statusBar: 'light' as const,
  },

  // ─── Semantic Colors ───────────────────────────
  accent: {
    red: '#EF4444',              // Warning / Limit Exceeded
    redLight: '#FEE2E2',         // Soft red bg
    redDark: '#450A0A',          // Soft red bg (dark mode)
    green: '#72A982',            // Success / Reset
    greenLight: '#E8F3EC',       // Soft green bg
    greenDark: '#143821',        // Soft green bg (dark mode)
    yellow: '#F59E0B',           // Caution
    yellowLight: '#FEF3C7',      // Soft yellow bg
    yellowDark: '#451A03',       // Soft yellow bg (dark)
  },

  // ─── Gradient Presets ──────────────────────────
  gradients: {
    primary: ['#72A982', '#6A8EAE'],         // Brand gradient (Green to Blue)
    primarySoft: ['#6A8EAE26', '#72A98226'], // 15% opacity gradient
    primaryDark: ['#5B8F6B', '#537493'],     // Darker brand gradient
    cardLight: ['#FFFFFF', '#F8FAFC'],       // Card glow (light)
    cardDark: ['#1E293B', '#0F172A'],        // Card glow (dark)
  },
} as const;

export type ThemeMode = 'light' | 'dark';

export function getThemeColors(mode: ThemeMode) {
  return mode === 'dark' ? Colors.dark : Colors.light;
}
