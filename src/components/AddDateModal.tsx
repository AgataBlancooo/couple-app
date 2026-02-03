import React, { useState, useEffect } from 'react';
import {
  View,
  Modal,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import DateTimePicker, { DateTimePickerEvent } from '@react-native-community/datetimepicker';
import { COLORS, BORDER_RADIUS, SPACING } from '../constants/theme';
import { CATEGORY_ICONS } from '../constants/theme';
import NeonButton from './NeonButton';
import { DateEntry, DateCategory } from '../types';

interface Props {
  visible: boolean;
  onClose: () => void;
  onSave: (data: {
    name: string;
    date: string;
    category: DateCategory;
    reminderEnabled: boolean;
    isRecurring: boolean;
  }) => Promise<void>;
  editingDate?: DateEntry | null;
}

const CATEGORIES: { key: DateCategory; label: string }[] = [
  { key: 'birthday', label: 'Urodziny' },
  { key: 'anniversary', label: 'Rocznica' },
  { key: 'travel', label: 'Podróż' },
  { key: 'holiday', label: 'Święto' },
  { key: 'other', label: 'Inne' },
];

const AUTO_RECURRING: DateCategory[] = ['birthday', 'anniversary'];

const MONTHS_PL = [
  'stycznia', 'lutego', 'marca', 'kwietnia', 'maja', 'czerwca',
  'lipca', 'sierpnia', 'września', 'października', 'listopada', 'grudnia',
];

function formatPolish(date: Date): string {
  return `${date.getDate()} ${MONTHS_PL[date.getMonth()]} ${date.getFullYear()}`;
}

function toDateString(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function parseDate(dateStr: string): Date {
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return new Date();
  return d;
}

export default function AddDateModal({ visible, onClose, onSave, editingDate }: Props) {
  const [name, setName] = useState('');
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [category, setCategory] = useState<DateCategory>('other');
  const [reminderEnabled, setReminderEnabled] = useState(false);
  const [isRecurring, setIsRecurring] = useState(false);
  const [showAndroidPicker, setShowAndroidPicker] = useState(false);

  useEffect(() => {
    if (editingDate) {
      setName(editingDate.name);
      setSelectedDate(parseDate(editingDate.date));
      setCategory(editingDate.category);
      setReminderEnabled(editingDate.reminderEnabled);
      setIsRecurring(editingDate.isRecurring ?? AUTO_RECURRING.includes(editingDate.category));
    } else {
      setName('');
      setSelectedDate(new Date());
      setCategory('other');
      setReminderEnabled(false);
      setIsRecurring(false);
    }
    setShowAndroidPicker(false);
  }, [editingDate, visible]);

  // Auto-toggle recurring when category changes (new entries only)
  useEffect(() => {
    if (!editingDate) {
      setIsRecurring(AUTO_RECURRING.includes(category));
    }
  }, [category]);

  const onDateChange = (_event: DateTimePickerEvent, date?: Date) => {
    if (Platform.OS === 'android') {
      setShowAndroidPicker(false);
    }
    if (date) {
      setSelectedDate(date);
    }
  };

  const handleSave = async () => {
    if (!name.trim()) return;
    try {
      await onSave({
        name: name.trim(),
        date: toDateString(selectedDate),
        category,
        reminderEnabled,
        isRecurring,
      });
    } catch {}
    onClose();
  };

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.overlay}>
        <View style={styles.container}>
          <View style={styles.header}>
            <Text style={styles.title}>
              {editingDate ? 'Edytuj datę' : 'Dodaj datę'}
            </Text>
            <TouchableOpacity onPress={onClose}>
              <Ionicons name="close" size={24} color={COLORS.textSecondary} />
            </TouchableOpacity>
          </View>

          <ScrollView showsVerticalScrollIndicator={false}>
            <Text style={styles.label}>Nazwa</Text>
            <TextInput
              style={styles.input}
              value={name}
              onChangeText={setName}
              placeholder="np. Urodziny Krzysia"
              placeholderTextColor={COLORS.textMuted}
            />

            <Text style={styles.label}>Data</Text>

            {Platform.OS === 'ios' && (
              <View style={styles.pickerContainer}>
                <DateTimePicker
                  value={selectedDate}
                  mode="date"
                  display="spinner"
                  onChange={onDateChange}
                  textColor={COLORS.textPrimary}
                  style={styles.iosPicker}
                  locale="pl"
                />
              </View>
            )}

            {Platform.OS === 'android' && (
              <>
                <TouchableOpacity
                  style={styles.dateButton}
                  onPress={() => setShowAndroidPicker(true)}
                  activeOpacity={0.7}
                >
                  <Ionicons name="calendar-outline" size={20} color={COLORS.neonPink} />
                  <Text style={styles.dateButtonText}>
                    {formatPolish(selectedDate)}
                  </Text>
                  <Ionicons name="chevron-down" size={18} color={COLORS.textMuted} />
                </TouchableOpacity>
                {showAndroidPicker && (
                  <DateTimePicker
                    value={selectedDate}
                    mode="date"
                    display="spinner"
                    onChange={onDateChange}
                  />
                )}
              </>
            )}

            <Text style={styles.label}>Kategoria</Text>
            <View style={styles.categories}>
              {CATEGORIES.map((cat) => (
                <TouchableOpacity
                  key={cat.key}
                  onPress={() => setCategory(cat.key)}
                  style={[
                    styles.categoryChip,
                    category === cat.key && styles.categoryChipActive,
                  ]}
                >
                  <Ionicons
                    name={(CATEGORY_ICONS[cat.key] || 'calendar-outline') as any}
                    size={18}
                    color={category === cat.key ? COLORS.neonPink : COLORS.textSecondary}
                  />
                  <Text
                    style={[
                      styles.categoryText,
                      category === cat.key && styles.categoryTextActive,
                    ]}
                  >
                    {cat.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Recurring toggle */}
            <TouchableOpacity
              onPress={() => setIsRecurring(!isRecurring)}
              style={styles.toggleRow}
            >
              <Ionicons
                name={isRecurring ? 'repeat' : 'repeat-outline'}
                size={22}
                color={isRecurring ? COLORS.neonCyan : COLORS.textMuted}
              />
              <Text
                style={[
                  styles.toggleText,
                  isRecurring && { color: COLORS.neonCyan },
                ]}
              >
                Powtarza się co rok
              </Text>
            </TouchableOpacity>

            {/* Reminder toggle */}
            <TouchableOpacity
              onPress={() => setReminderEnabled(!reminderEnabled)}
              style={styles.toggleRow}
            >
              <Ionicons
                name={reminderEnabled ? 'notifications' : 'notifications-outline'}
                size={22}
                color={reminderEnabled ? COLORS.neonCyan : COLORS.textMuted}
              />
              <Text
                style={[
                  styles.toggleText,
                  reminderEnabled && { color: COLORS.neonCyan },
                ]}
              >
                Przypomnienie
              </Text>
            </TouchableOpacity>

            <NeonButton
              title="Zapisz"
              onPress={handleSave}
              style={styles.saveButton}
            />
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'flex-end',
  },
  container: {
    backgroundColor: COLORS.cardBackground,
    borderTopLeftRadius: BORDER_RADIUS.xl,
    borderTopRightRadius: BORDER_RADIUS.xl,
    padding: SPACING.lg,
    maxHeight: '90%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },
  title: {
    color: COLORS.textPrimary,
    fontSize: 20,
    fontWeight: '700',
  },
  label: {
    color: COLORS.textSecondary,
    fontSize: 14,
    marginBottom: SPACING.xs,
    marginTop: SPACING.md,
  },
  input: {
    backgroundColor: COLORS.background,
    color: COLORS.textPrimary,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md,
    fontSize: 16,
    borderWidth: 1,
    borderColor: COLORS.textMuted,
  },
  pickerContainer: {
    backgroundColor: COLORS.background,
    borderRadius: BORDER_RADIUS.md,
    borderWidth: 1,
    borderColor: 'rgba(255,20,147,0.3)',
    overflow: 'hidden',
  },
  iosPicker: {
    height: 160,
  },
  dateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    backgroundColor: COLORS.background,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: 'rgba(255,20,147,0.3)',
  },
  dateButtonText: {
    color: COLORS.textPrimary,
    fontSize: 16,
    flex: 1,
  },
  categories: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    marginTop: SPACING.xs,
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    borderRadius: BORDER_RADIUS.full,
    borderWidth: 1,
    borderColor: COLORS.textMuted,
    gap: SPACING.xs,
  },
  categoryChipActive: {
    borderColor: COLORS.neonPink,
    backgroundColor: 'rgba(255,20,147,0.1)',
  },
  categoryText: {
    color: COLORS.textSecondary,
    fontSize: 13,
  },
  categoryTextActive: {
    color: COLORS.neonPink,
  },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    marginTop: SPACING.md,
    paddingVertical: SPACING.sm,
  },
  toggleText: {
    color: COLORS.textMuted,
    fontSize: 15,
  },
  saveButton: {
    marginTop: SPACING.lg,
    marginBottom: SPACING.md,
  },
});
