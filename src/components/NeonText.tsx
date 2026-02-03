import React from 'react';
import { Text, StyleSheet, TextStyle } from 'react-native';
import { COLORS } from '../constants/theme';

interface Props {
  children: React.ReactNode;
  style?: TextStyle;
  glow?: boolean;
  glowColor?: string;
}

export default function NeonText({ children, style, glow, glowColor }: Props) {
  const glowStyle: TextStyle = glow
    ? {
        textShadowColor: glowColor || COLORS.neonPinkGlow,
        textShadowOffset: { width: 0, height: 0 },
        textShadowRadius: 10,
      }
    : {};

  return <Text style={[styles.text, glowStyle, style]}>{children}</Text>;
}

const styles = StyleSheet.create({
  text: {
    color: COLORS.textPrimary,
    fontSize: 16,
  },
});
