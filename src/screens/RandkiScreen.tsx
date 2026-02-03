import React, { useState, useRef, useCallback } from 'react';
import {
  View,
  ScrollView,
  TouchableOpacity,
  Text,
  StyleSheet,
  Alert,
  Animated,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import ScreenContainer from '../components/ScreenContainer';
import BackgroundDecorations from '../components/BackgroundDecorations';
import NeonText from '../components/NeonText';
import NeonButton from '../components/NeonButton';
import { COLORS, SPACING, BORDER_RADIUS, SHADOWS } from '../constants/theme';
import { DATE_IDEAS, SEASON_LABELS, BUDGET_LABELS, LOCATION_LABELS } from '../constants/dateIdeas';
import { DateIdea, Season, BudgetLevel, Location as LocationType } from '../types';

function getCurrentSeason(): Season {
  const month = new Date().getMonth(); // 0-11
  if (month >= 2 && month <= 4) return 'spring';
  if (month >= 5 && month <= 7) return 'summer';
  if (month >= 8 && month <= 10) return 'autumn';
  return 'winter';
}

export default function RandkiScreen() {
  // Slot machine state
  const [slots, setSlots] = useState<(DateIdea | null)[]>([null, null, null]);
  const [isSpinning, setIsSpinning] = useState(false);
  const [hasResult, setHasResult] = useState(false);

  // Spinning display texts (shown during animation)
  const [spinTexts, setSpinTexts] = useState<string[]>(['?', '?', '?']);

  // Filters — season auto-detected
  const [selectedSeason, setSelectedSeason] = useState<Season | null>(getCurrentSeason);
  const [selectedBudget, setSelectedBudget] = useState<BudgetLevel | null>(null);
  const [selectedLocation, setSelectedLocation] = useState<LocationType | null>(null);

  // Animations
  const slotAnims = useRef([
    new Animated.Value(1),
    new Animated.Value(1),
    new Animated.Value(1),
  ]).current;
  const glowAnim = useRef(new Animated.Value(0)).current;

  const getFilteredPool = useCallback(() => {
    let pool = DATE_IDEAS;
    if (selectedSeason) {
      pool = pool.filter((idea) => idea.seasons.includes(selectedSeason));
    }
    if (selectedBudget) {
      pool = pool.filter((idea) => idea.budgetLevel === selectedBudget);
    }
    if (selectedLocation) {
      pool = pool.filter((idea) => idea.location.includes(selectedLocation));
    }
    return pool;
  }, [selectedSeason, selectedBudget, selectedLocation]);

  const spin = () => {
    const pool = getFilteredPool();
    if (pool.length === 0) {
      Alert.alert('Brak wyników', 'Zmień filtry, żeby wylosować randkę.');
      return;
    }

    setIsSpinning(true);
    setHasResult(false);

    // Pick 3 random final results (allow repeats if pool is small)
    const finalResults: DateIdea[] = [];
    for (let i = 0; i < 3; i++) {
      finalResults.push(pool[Math.floor(Math.random() * pool.length)]);
    }

    // Animate each slot with staggered timing
    const spinDurations = [1200, 1600, 2000];

    slotAnims.forEach((anim, i) => {
      Animated.loop(
        Animated.sequence([
          Animated.timing(anim, { toValue: 0.6, duration: 80, useNativeDriver: true }),
          Animated.timing(anim, { toValue: 1, duration: 80, useNativeDriver: true }),
        ]),
        { iterations: Math.floor(spinDurations[i] / 160) }
      ).start();
    });

    // Rapidly cycle through random texts for each slot
    const intervals = [0, 1, 2].map((slotIndex) => {
      return setInterval(() => {
        const randomIdea = pool[Math.floor(Math.random() * pool.length)];
        setSpinTexts((prev) => {
          const copy = [...prev];
          copy[slotIndex] = randomIdea.text.split(' ').slice(0, 2).join(' ');
          return copy;
        });
      }, 100 + slotIndex * 30);
    });

    // Stop each slot at different times
    spinDurations.forEach((duration, i) => {
      setTimeout(() => {
        clearInterval(intervals[i]);
        setSpinTexts((prev) => {
          const copy = [...prev];
          copy[i] = finalResults[i].text;
          return copy;
        });

        // Landing bounce animation
        Animated.sequence([
          Animated.timing(slotAnims[i], { toValue: 1.1, duration: 100, useNativeDriver: true }),
          Animated.timing(slotAnims[i], { toValue: 1, duration: 150, useNativeDriver: true }),
        ]).start();
      }, duration);
    });

    // All done
    setTimeout(() => {
      setSlots(finalResults);
      setIsSpinning(false);
      setHasResult(true);

      // Glow pulse on completion
      Animated.sequence([
        Animated.timing(glowAnim, { toValue: 1, duration: 300, useNativeDriver: true }),
        Animated.timing(glowAnim, { toValue: 0, duration: 600, useNativeDriver: true }),
      ]).start();
    }, 2100);
  };

  const renderSlot = (index: number) => {
    const idea = hasResult ? slots[index] : null;
    const displayText = isSpinning || hasResult ? spinTexts[index] : '?';

    return (
      <Animated.View
        key={index}
        style={[styles.slot, { transform: [{ scale: slotAnims[index] }] }]}
      >
        <LinearGradient
          colors={['#FF1493', '#c026d3', '#7c3aed']}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
          style={styles.slotBorder}
        >
          <View style={styles.slotInner}>
            <Ionicons
              name={idea ? (idea.iconName as any) : 'heart'}
              size={28}
              color={COLORS.neonPink}
            />
            <Text
              style={[styles.slotText, isSpinning && styles.slotTextSpinning]}
              numberOfLines={3}
            >
              {displayText}
            </Text>
          </View>
        </LinearGradient>
      </Animated.View>
    );
  };

  const toggleFilter = <T extends string>(
    current: T | null,
    value: T,
    setter: (v: T | null) => void,
  ) => {
    setter(current === value ? null : value);
  };

  return (
    <ScreenContainer>
      <BackgroundDecorations />
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <NeonText style={styles.title} glow glowColor={COLORS.neonPinkGlow}>
          Generator Randek
        </NeonText>

        <Text style={styles.subtitle}>Wylosuj pomysł na randkę!</Text>

        {/* Filter chips by category */}
        <View style={styles.filterSection}>
          <Text style={styles.filterLabel}>Pora roku</Text>
          <View style={styles.chipRow}>
            {Object.entries(SEASON_LABELS).map(([key, label]) => (
              <TouchableOpacity
                key={key}
                onPress={() => toggleFilter(selectedSeason, key as Season, setSelectedSeason)}
                style={[styles.chip, selectedSeason === key && styles.chipActive]}
              >
                <Text style={[styles.chipText, selectedSeason === key && styles.chipTextActive]}>
                  {label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.filterSection}>
          <Text style={styles.filterLabel}>Budżet</Text>
          <View style={styles.chipRow}>
            {Object.entries(BUDGET_LABELS).map(([key, label]) => (
              <TouchableOpacity
                key={key}
                onPress={() => toggleFilter(selectedBudget, key as BudgetLevel, setSelectedBudget)}
                style={[styles.chip, selectedBudget === key && styles.chipActive]}
              >
                <Text style={[styles.chipText, selectedBudget === key && styles.chipTextActive]}>
                  {label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.filterSection}>
          <Text style={styles.filterLabel}>Miejsce</Text>
          <View style={styles.chipRow}>
            {Object.entries(LOCATION_LABELS).map(([key, label]) => (
              <TouchableOpacity
                key={key}
                onPress={() => toggleFilter(selectedLocation, key as LocationType, setSelectedLocation)}
                style={[styles.chip, selectedLocation === key && styles.chipActive]}
              >
                <Text style={[styles.chipText, selectedLocation === key && styles.chipTextActive]}>
                  {label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Casino slot machine */}
        <Animated.View style={[styles.machine, SHADOWS.neonPink, {
          opacity: glowAnim.interpolate({ inputRange: [0, 1], outputRange: [1, 1] }),
        }]}>
          <LinearGradient
            colors={['rgba(255,20,147,0.15)', 'rgba(139,92,246,0.1)', 'rgba(0,0,0,0.3)']}
            style={styles.machineGradient}
          >
            <View style={styles.slotsRow}>
              {renderSlot(0)}
              {renderSlot(1)}
              {renderSlot(2)}
            </View>
          </LinearGradient>
        </Animated.View>

        {/* Spin button */}
        <NeonButton
          title={isSpinning ? '...' : 'Wylosuj'}
          onPress={isSpinning ? () => {} : spin}
          style={styles.spinBtn}
        />

        <View style={{ height: 40 }} />
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: SPACING.md,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    textAlign: 'center',
    marginTop: SPACING.lg,
    marginBottom: SPACING.xs,
  },
  subtitle: {
    color: COLORS.textSecondary,
    fontSize: 14,
    textAlign: 'center',
    marginBottom: SPACING.md,
  },
  filterSection: {
    marginBottom: SPACING.sm,
  },
  filterLabel: {
    color: COLORS.textSecondary,
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 6,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  chip: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: BORDER_RADIUS.full,
    borderWidth: 1,
    borderColor: COLORS.textMuted,
    marginRight: SPACING.sm,
  },
  chipActive: {
    borderColor: COLORS.neonPink,
    backgroundColor: 'rgba(255,20,147,0.2)',
  },
  chipText: {
    color: COLORS.textMuted,
    fontSize: 12,
    fontWeight: '500',
  },
  chipTextActive: {
    color: COLORS.neonPink,
  },
  machine: {
    borderRadius: BORDER_RADIUS.xl,
    overflow: 'hidden',
    marginTop: SPACING.sm,
    marginBottom: SPACING.lg,
  },
  machineGradient: {
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.xl,
    borderWidth: 2,
    borderColor: 'rgba(255,20,147,0.3)',
  },
  slotsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: SPACING.sm,
  },
  slot: {
    flex: 1,
    borderRadius: BORDER_RADIUS.md,
    overflow: 'hidden',
  },
  slotBorder: {
    padding: 2,
    borderRadius: BORDER_RADIUS.md,
  },
  slotInner: {
    backgroundColor: COLORS.cardBackground,
    borderRadius: BORDER_RADIUS.md - 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING.lg,
    paddingHorizontal: SPACING.sm,
    minHeight: 120,
  },
  slotText: {
    color: COLORS.textPrimary,
    fontSize: 12,
    fontWeight: '600',
    textAlign: 'center',
    marginTop: SPACING.sm,
    lineHeight: 16,
  },
  slotTextSpinning: {
    color: COLORS.neonPinkLight,
    opacity: 0.7,
  },
  spinBtn: {
    alignSelf: 'center',
    width: '60%',
    marginBottom: SPACING.md,
  },
});
