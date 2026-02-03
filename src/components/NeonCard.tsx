import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, BORDER_RADIUS, SHADOWS } from '../constants/theme';

interface Props {
  children: React.ReactNode;
  glowColor?: 'pink' | 'cyan' | 'purple' | 'mixed';
  style?: ViewStyle;
  borderWidth?: number;
  innerStyle?: ViewStyle;
}

const GRADIENT_COLORS = {
  pink: [COLORS.neonPink, COLORS.neonPinkLight] as const,
  cyan: [COLORS.neonCyan, COLORS.neonCyanLight] as const,
  purple: [COLORS.neonPurple, COLORS.neonPinkLight] as const,
  mixed: [COLORS.neonPink, COLORS.neonPurple, COLORS.neonCyan] as const,
};

const SHADOW_MAP = {
  pink: SHADOWS.neonPink,
  cyan: SHADOWS.neonCyan,
  purple: SHADOWS.neonPurple,
  mixed: SHADOWS.neonPink,
};

export default function NeonCard({
  children,
  glowColor = 'mixed',
  style,
  borderWidth = 1.5,
  innerStyle,
}: Props) {
  return (
    <View style={[styles.outer, SHADOW_MAP[glowColor], style]}>
      <LinearGradient
        colors={GRADIENT_COLORS[glowColor] as unknown as [string, string, ...string[]]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.gradient, { padding: borderWidth }]}
      >
        <View style={[styles.inner, innerStyle]}>
          {children}
        </View>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  outer: {
    borderRadius: BORDER_RADIUS.lg,
    overflow: 'hidden',
  },
  gradient: {
    borderRadius: BORDER_RADIUS.lg,
  },
  inner: {
    backgroundColor: COLORS.cardBackground,
    borderRadius: BORDER_RADIUS.lg - 1,
    padding: 16,
  },
});
