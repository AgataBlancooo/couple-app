import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import NeonText from './NeonText';
import SparkleOverlay from './SparkleOverlay';
import { COLORS, SPACING, BORDER_RADIUS, SHADOWS } from '../constants/theme';
import { useCountdown } from '../hooks/useCountdown';
import { formatPolishDateShort } from '../utils/polishDate';

export type DateVisualState = 'future' | 'today' | 'past';

interface Props {
  targetDate: string;
  eventName: string;
  visualState?: DateVisualState;
}

const GRADIENTS: Record<DateVisualState, readonly string[]> = {
  future: ['#FF1493', '#c026d3', '#7c3aed'],
  today: ['#00CED1', '#00FFFF', '#0891b2'],
  past: ['#FF8C00', '#FFA500'],
};

const ACCENT: Record<DateVisualState, string> = {
  future: COLORS.neonPink,
  today: COLORS.neonCyan,
  past: COLORS.neonOrange,
};

const SHADOW_STYLE: Record<DateVisualState, typeof SHADOWS.neonPink> = {
  future: SHADOWS.neonPink,
  today: SHADOWS.neonCyan,
  past: SHADOWS.neonOrange,
};

export default function CountdownDisplay({ targetDate, eventName, visualState }: Props) {
  const { days, hours, minutes, isExpired } = useCountdown(targetDate);
  const state = visualState ?? (isExpired ? 'today' : 'future');
  const accent = ACCENT[state];
  const shadow = SHADOW_STYLE[state];
  const gradient = GRADIENTS[state];

  return (
    <View style={styles.container}>
      {/* Heart calendar icon */}
      <View style={[styles.iconCircle, shadow, { borderColor: accent }]}>
        <Ionicons name="calendar-outline" size={28} color={accent} />
        <Ionicons name="heart" size={12} color={accent} style={styles.heartOverlay} />
      </View>

      {/* Event name and date */}
      <NeonText style={styles.eventName}>{eventName}</NeonText>
      <Text style={styles.eventDate}>{formatPolishDateShort(targetDate)}</Text>

      {/* Countdown card */}
      {state === 'today' ? (
        <View style={{ position: 'relative' }}>
          <SparkleOverlay />
          <View style={[styles.countdownCard, shadow]}>
            <LinearGradient
              colors={gradient as unknown as [string, string, ...string[]]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.countdownGradient}
            >
              <NeonText style={styles.expiredText}>Dzisiaj!</NeonText>
            </LinearGradient>
          </View>
        </View>
      ) : state === 'past' ? (
        <View style={[styles.countdownCard, shadow]}>
          <LinearGradient
            colors={gradient as unknown as [string, string, ...string[]]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.countdownGradient}
          >
            <NeonText style={styles.expiredText}>Minione</NeonText>
          </LinearGradient>
        </View>
      ) : (
        <View style={[styles.countdownCard, shadow]}>
          <LinearGradient
            colors={gradient as unknown as [string, string, ...string[]]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.countdownGradient}
          >
            <View style={styles.countdownRow}>
              <Text style={styles.countdownNumber}>{days}</Text>
              <Text style={styles.countdownLabel}>dni</Text>
              <Text style={styles.countdownNumber}>{String(hours).padStart(2, '0')}</Text>
              <Text style={styles.countdownLabel}>godz.</Text>
              <Text style={styles.countdownNumber}>{String(minutes).padStart(2, '0')}</Text>
              <Text style={styles.countdownLabel}>min.</Text>
            </View>
          </LinearGradient>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  iconCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.cardBackground,
    marginBottom: SPACING.sm,
  },
  heartOverlay: {
    position: 'absolute',
    bottom: 10,
  },
  eventName: {
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
  },
  eventDate: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginTop: 2,
    marginBottom: SPACING.md,
  },
  countdownCard: {
    borderRadius: BORDER_RADIUS.xl,
    overflow: 'hidden',
  },
  countdownGradient: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: BORDER_RADIUS.xl,
  },
  countdownRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 4,
  },
  countdownNumber: {
    color: COLORS.textPrimary,
    fontSize: 28,
    fontWeight: '800',
  },
  countdownLabel: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 13,
    fontWeight: '500',
    marginRight: 6,
  },
  expiredText: {
    fontSize: 28,
    fontWeight: '800',
    textAlign: 'center',
  },
});
