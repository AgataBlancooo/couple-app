export const COLORS = {
  background: '#0a0a1a',
  cardBackground: '#12122a',
  cardBackgroundAlt: '#1a1a3a',

  neonPink: '#FF1493',
  neonPinkLight: '#FF69B4',
  neonPinkGlow: 'rgba(255, 20, 147, 0.4)',
  neonCyan: '#00FFFF',
  neonCyanLight: '#00CED1',
  neonCyanGlow: 'rgba(0, 255, 255, 0.3)',
  neonPurple: '#8B5CF6',
  neonPurpleGlow: 'rgba(139, 92, 246, 0.3)',
  neonOrange: '#FFA500',
  neonOrangeGlow: 'rgba(255, 165, 0, 0.3)',

  textPrimary: '#FFFFFF',
  textSecondary: '#B0B0C0',
  textMuted: '#6B6B80',

  gradientPink: ['#FF1493', '#FF69B4'] as const,
  gradientCyan: ['#00FFFF', '#00CED1'] as const,
  gradientPinkCyan: ['#FF1493', '#8B5CF6', '#00FFFF'] as const,
  gradientCard: ['rgba(255,20,147,0.15)', 'rgba(0,255,255,0.08)'] as const,
  gradientOrange: ['#FF8C00', '#FFA500'] as const,
};

export const SHADOWS = {
  neonPink: {
    shadowColor: '#FF1493',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 12,
    elevation: 8,
  },
  neonCyan: {
    shadowColor: '#00FFFF',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 6,
  },
  neonPurple: {
    shadowColor: '#8B5CF6',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 6,
  },
  neonOrange: {
    shadowColor: '#FFA500',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 6,
  },
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const BORDER_RADIUS = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
};

export const CATEGORY_ICONS: Record<string, string> = {
  birthday: 'gift-outline',
  anniversary: 'heart',
  travel: 'airplane-outline',
  holiday: 'star-outline',
  other: 'calendar-outline',
};
