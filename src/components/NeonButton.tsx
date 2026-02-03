import React from 'react';
import { TouchableOpacity, View, Text, StyleSheet, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, BORDER_RADIUS, SPACING, SHADOWS } from '../constants/theme';

interface Props {
  title: string;
  onPress: () => void;
  icon?: string;
  variant?: 'primary' | 'text';
  style?: ViewStyle;
}

export default function NeonButton({
  title,
  onPress,
  icon,
  variant = 'primary',
  style,
}: Props) {
  if (variant === 'text') {
    return (
      <TouchableOpacity onPress={onPress} style={style}>
        <Text style={styles.textOnly}>{title}</Text>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.7}
      style={[styles.button, SHADOWS.neonPink, style]}
    >
      {icon && (
        <Ionicons name={icon as any} size={20} color={COLORS.neonCyan} />
      )}
      <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.sm,
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: BORDER_RADIUS.xl,
    borderWidth: 1.5,
    borderColor: COLORS.neonCyan,
    backgroundColor: COLORS.cardBackground,
  },
  buttonText: {
    color: COLORS.neonCyan,
    fontSize: 16,
    fontWeight: '600',
  },
  textOnly: {
    color: COLORS.textSecondary,
    fontSize: 16,
    textAlign: 'center',
  },
});
