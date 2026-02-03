import React, { useState, useCallback, useMemo } from 'react';
import { View, FlatList, TouchableOpacity, Text, StyleSheet, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import { generateId } from '../utils/generateId';
import ScreenContainer from '../components/ScreenContainer';
import BackgroundDecorations from '../components/BackgroundDecorations';
import NeonText from '../components/NeonText';
import CountdownDisplay, { DateVisualState } from '../components/CountdownDisplay';
import AddDateModal from '../components/AddDateModal';
import NeonButton from '../components/NeonButton';
import EmptyState from '../components/EmptyState';
import { COLORS, SPACING, BORDER_RADIUS, SHADOWS } from '../constants/theme';
import { CATEGORY_ICONS } from '../constants/theme';
import { DateEntry, DateCategory, StorageKey } from '../types';
import { loadData, saveData, removeItem } from '../services/storage';

let scheduleReminderFn: ((title: string, body: string, date: Date) => Promise<string>) | null = null;
let cancelReminderFn: ((id: string) => Promise<void>) | null = null;

try {
  const notif = require('../services/notifications');
  scheduleReminderFn = notif.scheduleReminder;
  cancelReminderFn = notif.cancelReminder;
} catch {}

// Backward compat: old entries without isRecurring get default based on category
const AUTO_RECURRING: DateCategory[] = ['birthday', 'anniversary'];

function isValidDate(d: Date): boolean {
  return d instanceof Date && !isNaN(d.getTime());
}

function safeToDateString(d: Date): string {
  if (!isValidDate(d)) {
    const today = new Date();
    return today.toISOString().split('T')[0];
  }
  return d.toISOString().split('T')[0];
}

function resolveRecurring(entry: DateEntry): boolean {
  return entry.isRecurring ?? AUTO_RECURRING.includes(entry.category);
}

function getNextOccurrence(dateStr: string): Date {
  const orig = new Date(dateStr);
  if (!isValidDate(orig)) {
    const fallback = new Date();
    fallback.setHours(0, 0, 0, 0);
    return fallback;
  }
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const thisYear = today.getFullYear();
  const thisYearDate = new Date(thisYear, orig.getMonth(), orig.getDate());
  thisYearDate.setHours(0, 0, 0, 0);
  if (thisYearDate.getTime() >= today.getTime()) return thisYearDate;
  return new Date(thisYear + 1, orig.getMonth(), orig.getDate());
}

function getEffectiveDate(entry: DateEntry): Date {
  if (resolveRecurring(entry)) return getNextOccurrence(entry.date);
  const d = new Date(entry.date);
  if (!isValidDate(d)) {
    const fallback = new Date();
    fallback.setHours(0, 0, 0, 0);
    return fallback;
  }
  d.setHours(0, 0, 0, 0);
  return d;
}

function getVisualState(entry: DateEntry): DateVisualState {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const effective = getEffectiveDate(entry);
  const diff = effective.getTime() - today.getTime();
  if (diff === 0) return 'today';
  if (diff > 0) return 'future';
  return 'past';
}

function getDaysUntil(entry: DateEntry): number {
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  const target = getEffectiveDate(entry);
  return Math.ceil((target.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
}

function formatDateShort(entry: DateEntry): string {
  const d = getEffectiveDate(entry);
  const day = d.getDate();
  const months = [
    'stycznia', 'lutego', 'marca', 'kwietnia', 'maja', 'czerwca',
    'lipca', 'sierpnia', 'września', 'października', 'listopada', 'grudnia',
  ];
  return `${day} ${months[d.getMonth()]} ${d.getFullYear()}`;
}

export default function DatyScreen() {
  const [dates, setDates] = useState<DateEntry[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingDate, setEditingDate] = useState<DateEntry | null>(null);

  useFocusEffect(
    useCallback(() => {
      loadData<DateEntry[]>(StorageKey.DATES).then((d) => {
        const valid = (d ?? []).filter((entry) =>
          entry && entry.date && isValidDate(new Date(entry.date))
        );
        setDates(valid);
      });
    }, [])
  );

  const sortedDates = useMemo(() => {
    const todayEntries: DateEntry[] = [];
    const futureEntries: DateEntry[] = [];
    const pastEntries: DateEntry[] = [];

    for (const d of dates) {
      const state = getVisualState(d);
      if (state === 'today') todayEntries.push(d);
      else if (state === 'future') futureEntries.push(d);
      else pastEntries.push(d);
    }

    futureEntries.sort((a, b) => getEffectiveDate(a).getTime() - getEffectiveDate(b).getTime());
    pastEntries.sort((a, b) => getEffectiveDate(b).getTime() - getEffectiveDate(a).getTime());

    return [...todayEntries, ...futureEntries, ...pastEntries];
  }, [dates]);

  const closestDate = sortedDates[0] || null;
  const otherDates = sortedDates.slice(1);

  const handleSave = async (data: {
    name: string;
    date: string;
    category: DateCategory;
    reminderEnabled: boolean;
    isRecurring: boolean;
  }) => {
    try {
      let updatedDates: DateEntry[];

      if (editingDate) {
        try {
          if (editingDate.reminderNotificationId && cancelReminderFn) {
            await cancelReminderFn(editingDate.reminderNotificationId);
          }
        } catch {}

        let notificationId: string | undefined;
        if (data.reminderEnabled && scheduleReminderFn) {
          try {
            const reminderDate = new Date(data.date);
            reminderDate.setDate(reminderDate.getDate() - 1);
            reminderDate.setHours(10, 0, 0, 0);
            if (reminderDate.getTime() > Date.now()) {
              notificationId = await scheduleReminderFn(
                'Przypomnienie!',
                `Jutro: ${data.name}`,
                reminderDate
              );
            }
          } catch {}
        }

        updatedDates = dates.map((d) =>
          d.id === editingDate.id
            ? { ...d, ...data, reminderNotificationId: notificationId }
            : d
        );
      } else {
        let notificationId: string | undefined;
        if (data.reminderEnabled && scheduleReminderFn) {
          try {
            const reminderDate = new Date(data.date);
            reminderDate.setDate(reminderDate.getDate() - 1);
            reminderDate.setHours(10, 0, 0, 0);
            if (reminderDate.getTime() > Date.now()) {
              notificationId = await scheduleReminderFn(
                'Przypomnienie!',
                `Jutro: ${data.name}`,
                reminderDate
              );
            }
          } catch {}
        }

        const newEntry: DateEntry = {
          id: generateId(),
          ...data,
          reminderNotificationId: notificationId,
          createdAt: new Date().toISOString(),
        };
        updatedDates = [...dates, newEntry];
      }

      await saveData(StorageKey.DATES, updatedDates);
      setDates(updatedDates);
      setEditingDate(null);
    } catch (e: any) {
      Alert.alert('Błąd zapisu', e?.message || 'Nie udało się zapisać daty.');
    }
  };

  const handleDelete = (entry: DateEntry) => {
    Alert.alert('Usuń datę', `Czy na pewno chcesz usunąć "${entry.name}"?`, [
      { text: 'Anuluj', style: 'cancel' },
      {
        text: 'Usuń',
        style: 'destructive',
        onPress: async () => {
          try {
            if (entry.reminderNotificationId && cancelReminderFn) {
              await cancelReminderFn(entry.reminderNotificationId);
            }
          } catch {}
          const updated = await removeItem<DateEntry>(StorageKey.DATES, entry.id);
          setDates(updated);
        },
      },
    ]);
  };

  // Find the index where past entries begin (for section header)
  const pastStartIndex = otherDates.findIndex((d) => getVisualState(d) === 'past');

  const renderDateRow = ({ item, index }: { item: DateEntry; index: number }) => {
    const daysLeft = getDaysUntil(item);
    const iconName = CATEGORY_ICONS[item.category] || 'calendar-outline';
    const state = getVisualState(item);

    const accentColor =
      state === 'today' ? COLORS.neonCyan :
      state === 'past' ? COLORS.neonOrange :
      COLORS.neonPink;

    const iconBg =
      state === 'today' ? 'rgba(0,255,255,0.12)' :
      state === 'past' ? 'rgba(255,165,0,0.12)' :
      'rgba(255,20,147,0.12)';

    const borderColor =
      state === 'today' ? 'rgba(0,255,255,0.3)' :
      state === 'past' ? 'rgba(255,165,0,0.2)' :
      'rgba(139,92,246,0.2)';

    const daysText =
      state === 'today' ? 'Dzisiaj!' :
      state === 'past' ? `${Math.abs(daysLeft)} dni temu` :
      `${daysLeft} dni`;

    const showPastHeader = pastStartIndex >= 0 && index === pastStartIndex;

    return (
      <>
        {showPastHeader && (
          <Text style={styles.sectionTitle}>Minione</Text>
        )}
        <TouchableOpacity
          onPress={() => {
            setEditingDate(item);
            setModalVisible(true);
          }}
          activeOpacity={0.7}
          style={[styles.dateRow, { borderColor }, state === 'past' && { opacity: 0.75 }]}
        >
          <View style={[styles.dateRowIcon, { backgroundColor: iconBg }]}>
            <Ionicons name={iconName as any} size={20} color={accentColor} />
          </View>
          <View style={styles.dateRowInfo}>
            <Text style={styles.dateRowName} numberOfLines={1}>{item.name}</Text>
            <Text style={styles.dateRowDate}>{formatDateShort(item)}</Text>
          </View>
          <Text style={[styles.dateRowDays, { color: accentColor }]}>
            {daysText}
          </Text>
          <TouchableOpacity
            onPress={() => handleDelete(item)}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            style={styles.deleteButton}
          >
            <Ionicons name="trash-outline" size={18} color={COLORS.textMuted} />
          </TouchableOpacity>
        </TouchableOpacity>
      </>
    );
  };

  const closestState = closestDate ? getVisualState(closestDate) : 'future';

  return (
    <ScreenContainer>
      <BackgroundDecorations />
      <View style={styles.container}>
        <NeonText style={styles.title} glow glowColor={COLORS.neonPinkGlow}>
          Nasze Daty
        </NeonText>

        {/* Main countdown */}
        {closestDate && (
          <View style={styles.countdownWrapper}>
            <TouchableOpacity
              onPress={() => {
                setEditingDate(closestDate);
                setModalVisible(true);
              }}
              activeOpacity={0.8}
            >
              <CountdownDisplay
                targetDate={safeToDateString(getEffectiveDate(closestDate))}
                eventName={closestDate.name}
                visualState={closestState}
              />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => handleDelete(closestDate)}
              style={styles.countdownDelete}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <Ionicons name="trash-outline" size={18} color={COLORS.textMuted} />
            </TouchableOpacity>
          </View>
        )}

        {/* Other dates list */}
        <FlatList
          data={otherDates}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          renderItem={renderDateRow}
          ListHeaderComponent={
            otherDates.length > 0 && otherDates.some((d) => getVisualState(d) !== 'past') ? (
              <Text style={styles.sectionTitle}>Inne daty</Text>
            ) : null
          }
          ListEmptyComponent={
            !closestDate ? (
              <EmptyState
                icon="calendar-outline"
                message="Brak dat. Dodaj pierwszą!"
              />
            ) : null
          }
          style={styles.flatList}
        />

        {/* Add button */}
        <NeonButton
          title="Dodaj nową datę"
          icon="add"
          onPress={() => {
            setEditingDate(null);
            setModalVisible(true);
          }}
          style={styles.addButton}
        />

        <AddDateModal
          visible={modalVisible}
          onClose={() => {
            setModalVisible(false);
            setEditingDate(null);
          }}
          onSave={handleSave}
          editingDate={editingDate}
        />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: SPACING.md,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    textAlign: 'center',
    marginTop: SPACING.md,
    marginBottom: SPACING.lg,
  },
  countdownWrapper: {
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },
  countdownDelete: {
    position: 'absolute',
    top: 0,
    right: 0,
    padding: SPACING.sm,
  },
  sectionTitle: {
    color: COLORS.textSecondary,
    fontSize: 15,
    fontWeight: '600',
    marginBottom: SPACING.sm,
    marginTop: SPACING.xs,
  },
  flatList: {
    flex: 1,
  },
  list: {
    paddingBottom: 80,
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.cardBackground,
    borderRadius: BORDER_RADIUS.md,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.md,
    marginBottom: SPACING.sm,
    borderWidth: 1,
  },
  dateRowIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  dateRowInfo: {
    flex: 1,
  },
  dateRowName: {
    color: COLORS.textPrimary,
    fontSize: 15,
    fontWeight: '600',
  },
  dateRowDate: {
    color: COLORS.textMuted,
    fontSize: 12,
    marginTop: 2,
  },
  dateRowDays: {
    fontSize: 15,
    fontWeight: '700',
    marginLeft: SPACING.sm,
  },
  deleteButton: {
    marginLeft: SPACING.sm,
    padding: 4,
  },
  addButton: {
    position: 'absolute',
    bottom: 16,
    left: SPACING.lg,
    right: SPACING.lg,
  },
});
