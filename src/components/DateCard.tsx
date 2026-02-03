import React from 'react';
import { TouchableOpacity, View, Text, StyleSheet, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, BORDER_RADIUS, SHADOWS, SPACING } from '../constants/theme';
import { CATEGORY_ICONS } from '../constants/theme';
import { DateEntry } from '../types';
import { formatPolishDateShort } from '../utils/polishDate';

interface Props {
  date: DateEntry;
  onPress: () => void;
  onDelete: () => void;
}

export default function DateCard({ date, onPress, onDelete }: Props) {
  const iconName = CATEGORY_ICONS[date.category] || 'calendar-outline';

  const handleLongPress = () => {
    Alert.alert(
      'Usuń datę',
      `Czy na pewno chcesz usunąć "${date.name}"?`,
      [
        { text: 'Anuluj', style: 'cancel' },
        { text: 'Usuń', style: 'destructive', onPress: onDelete },
      ]
    );
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      onLongPress={handleLongPress}
      activeOpacity={0.7}
      style={[styles.outer, SHADOWS.neonPurple]}
    >
      <LinearGradient
        colors={[COLORS.neonPink, COLORS.neonCyan]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      >
        <View style={styles.inner}>
          <Ionicons name={iconName as any} size={32} color={COLORS.neonPink} />
          <Text style={styles.dateText} numberOfLines={1}>
            {formatPolishDateShort(date.date)}
          </Text>
          <Text style={styles.nameText} numberOfLines={2}>
            {date.name}
          </Text>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  outer: {
    flex: 1,
    margin: SPACING.xs,
    borderRadius: BORDER_RADIUS.lg,
    overflow: 'hidden',
  },
  gradient: {
    padding: 1.5,
    borderRadius: BORDER_RADIUS.lg,
  },
  inner: {
    backgroundColor: COLORS.cardBackground,
    borderRadius: BORDER_RADIUS.lg - 1,
    padding: SPACING.md,
    alignItems: 'center',
    minHeight: 120,
    justifyContent: 'center',
  },
  dateText: {
    color: COLORS.textSecondary,
    fontSize: 12,
    marginTop: SPACING.sm,
  },
  nameText: {
    color: COLORS.textPrimary,
    fontSize: 13,
    fontWeight: '600',
    marginTop: SPACING.xs,
    textAlign: 'center',
  },
});
