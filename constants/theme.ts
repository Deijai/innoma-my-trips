// constants/theme.ts

export const COLORS = {
  primary: '#D5745A',
  primaryDark: '#B85D43',
  primaryLight: '#E68B71',
};

export const lightTheme = {
  mode: 'light' as const,
  colors: {
    primary: COLORS.primary,
    primaryDark: COLORS.primaryDark,
    primaryLight: COLORS.primaryLight,

    // Cor quase transparente (10% de opacidade)
    overlay: 'rgba(0, 0, 0, 0.1)',
    overlayDark: 'rgba(0, 0, 0, 0.3)',
    overlayLight: 'rgba(0, 0, 0, 0.05)',

    // Sua cor principal com transparência
    primaryOverlay: 'rgba(213, 116, 90, 0.1)', // #D5745A com 10%
    primarySemiTransparent: 'rgba(213, 116, 90, 0.5)', // 50%

    background: '#FFFFFF',
    backgroundSecondary: '#F5F5F5',
    surface: '#FFFFFF',
    surfaceSecondary: '#F8F8F8',

    text: '#000000',
    textSecondary: '#666666',
    textTertiary: '#999999',

    border: '#E0E0E0',
    borderLight: '#F0F0F0',

    error: '#D32F2F',
    success: '#388E3C',
    warning: '#F57C00',
    info: '#1976D2',

    card: '#FFFFFF',
    shadow: 'rgba(0, 0, 0, 0.1)',
  },
};

export const darkTheme = {
  mode: 'dark' as const,
  colors: {
    primary: COLORS.primary,
    primaryDark: COLORS.primaryDark,
    primaryLight: COLORS.primaryLight,

    // Cor quase transparente (10% de opacidade)
    overlay: 'rgba(0, 0, 0, 0.1)',
    overlayDark: 'rgba(0, 0, 0, 0.3)',
    overlayLight: 'rgba(0, 0, 0, 0.05)',

    // Sua cor principal com transparência
    primaryOverlay: 'rgba(213, 116, 90, 0.1)', // #D5745A com 10%
    primarySemiTransparent: 'rgba(213, 116, 90, 0.5)', // 50%

    background: '#121212',
    backgroundSecondary: '#1E1E1E',
    surface: '#1E1E1E',
    surfaceSecondary: '#2C2C2C',

    text: '#FFFFFF',
    textSecondary: '#B0B0B0',
    textTertiary: '#808080',

    border: '#2C2C2C',
    borderLight: '#3A3A3A',

    error: '#EF5350',
    success: '#66BB6A',
    warning: '#FFA726',
    info: '#42A5F5',

    card: '#1E1E1E',
    shadow: 'rgba(0, 0, 0, 0.5)',
  },
};

export type Theme = typeof lightTheme;
export type ThemeMode = 'light' | 'dark';