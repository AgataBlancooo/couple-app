import React, { useState, useCallback } from 'react';
import {
  View,
  FlatList,
  Text,
  StyleSheet,
  Modal,
  TextInput,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import { generateId } from '../utils/generateId';
import ScreenContainer from '../components/ScreenContainer';
import BackgroundDecorations from '../components/BackgroundDecorations';
import NeonText from '../components/NeonText';
import NeonButton from '../components/NeonButton';
import IconPicker from '../components/IconPicker';
import EmptyState from '../components/EmptyState';
import { COLORS, SPACING, BORDER_RADIUS, SHADOWS } from '../constants/theme';
import { DreamEntry, StorageKey } from '../types';
import { loadData, saveData, removeItem } from '../services/storage';
import { formatPolishDate } from '../utils/polishDate';

type AddTarget = 'her' | 'him';

export default function ListaScreen() {
  const [dreams, setDreams] = useState<DreamEntry[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [addTarget, setAddTarget] = useState<AddTarget>('her');
  const [dreamText, setDreamText] = useState('');
  const [dreamIcon, setDreamIcon] = useState('heart-outline');

  useFocusEffect(
    useCallback(() => {
      loadData<DreamEntry[]>(StorageKey.DREAMS).then((d) => setDreams(d ?? []));
    }, [])
  );

  const openModal = (target: AddTarget) => {
    setAddTarget(target);
    setDreamText('');
    setDreamIcon(target === 'her' ? 'heart-outline' : 'rocket-outline');
    setModalVisible(true);
  };

  const handleSave = async () => {
    if (!dreamText.trim()) return;

    const newDream: DreamEntry = {
      id: generateId(),
      ...(addTarget === 'her'
        ? { herDream: dreamText.trim(), herIcon: dreamIcon }
        : { hisDream: dreamText.trim(), hisIcon: dreamIcon }),
      createdAt: new Date().toISOString(),
    };

    const updated = [...dreams, newDream];
    await saveData(StorageKey.DREAMS, updated);
    setDreams(updated);
    setModalVisible(false);
  };

  const handleDelete = (id: string) => {
    Alert.alert('Usuń cel', 'Czy na pewno chcesz usunąć ten cel?', [
      { text: 'Anuluj', style: 'cancel' },
      {
        text: 'Usuń',
        style: 'destructive',
        onPress: async () => {
          const updated = await removeItem<DreamEntry>(StorageKey.DREAMS, id);
          setDreams(updated);
        },
      },
    ]);
  };

  const herDreams = dreams.filter((d) => d.herDream);
  const hisDreams = dreams.filter((d) => d.hisDream);
  const maxRows = Math.max(herDreams.length, hisDreams.length);

  const renderTable = () => {
    if (maxRows === 0) {
      return (
        <EmptyState
          icon="sparkles-outline"
          message="Brak marzeń. Dodaj pierwsze!"
        />
      );
    }

    const rows = [];
    for (let i = 0; i < maxRows; i++) {
      const her = herDreams[i];
      const his = hisDreams[i];
      rows.push(
        <View key={`row-${i}`} style={[styles.dreamRow, SHADOWS.neonPurple]}>
          <TouchableOpacity
            style={styles.dreamHalf}
            onLongPress={() => her && handleDelete(her.id)}
            activeOpacity={0.8}
          >
            {her ? (
              <>
                <Ionicons name={(her.herIcon || 'heart-outline') as any} size={20} color={COLORS.neonPink} />
                <Text style={styles.dreamTextHer} numberOfLines={2}>
                  {her.herDream}
                </Text>
              </>
            ) : (
              <Text style={styles.emptyCell}>—</Text>
            )}
          </TouchableOpacity>
          <View style={styles.divider} />
          <TouchableOpacity
            style={styles.dreamHalf}
            onLongPress={() => his && handleDelete(his.id)}
            activeOpacity={0.8}
          >
            {his ? (
              <>
                <Ionicons name={(his.hisIcon || 'rocket-outline') as any} size={20} color={COLORS.neonCyan} />
                <Text style={styles.dreamTextHis} numberOfLines={2}>
                  {his.hisDream}
                </Text>
              </>
            ) : (
              <Text style={styles.emptyCell}>—</Text>
            )}
          </TouchableOpacity>
        </View>
      );
    }
    return rows;
  };

  return (
    <ScreenContainer>
      <BackgroundDecorations />
      <View style={styles.container}>
        <NeonText style={styles.date}>
          {formatPolishDate(new Date())}
        </NeonText>

        <NeonText style={styles.title} glow glowColor={COLORS.neonPinkGlow}>
          Lista celów i marzeń
        </NeonText>

        {/* Column headers with add buttons */}
        <View style={styles.headerRow}>
          <TouchableOpacity
            style={[styles.headerCell, styles.headerHer]}
            onPress={() => openModal('her')}
            activeOpacity={0.7}
          >
            <Text style={styles.headerTextHer}>Agati</Text>
            <Ionicons name="add-circle-outline" size={18} color={COLORS.neonPink} />
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.headerCell, styles.headerHis]}
            onPress={() => openModal('him')}
            activeOpacity={0.7}
          >
            <Text style={styles.headerTextHis}>Krzyś</Text>
            <Ionicons name="add-circle-outline" size={18} color={COLORS.neonCyan} />
          </TouchableOpacity>
        </View>

        <FlatList
          data={[{ key: 'table' }]}
          renderItem={() => <View>{renderTable()}</View>}
          contentContainerStyle={styles.list}
        />

        <NeonButton
          title="Dodaj Nowy Cel"
          icon="add"
          onPress={() => openModal('her')}
          style={styles.addButton}
        />
      </View>

      {/* Add Dream Modal */}
      <Modal visible={modalVisible} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>
                Nowy Cel – {addTarget === 'her' ? 'Agati' : 'Krzyś'}
              </Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Ionicons name="close" size={24} color={COLORS.textSecondary} />
              </TouchableOpacity>
            </View>

            {/* Target selector */}
            <View style={styles.targetSelector}>
              <TouchableOpacity
                style={[
                  styles.targetButton,
                  addTarget === 'her' && styles.targetButtonActiveHer,
                ]}
                onPress={() => {
                  setAddTarget('her');
                  setDreamIcon('heart-outline');
                }}
              >
                <Text style={[
                  styles.targetButtonText,
                  addTarget === 'her' && { color: COLORS.neonPink },
                ]}>Agati</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.targetButton,
                  addTarget === 'him' && styles.targetButtonActiveHim,
                ]}
                onPress={() => {
                  setAddTarget('him');
                  setDreamIcon('rocket-outline');
                }}
              >
                <Text style={[
                  styles.targetButtonText,
                  addTarget === 'him' && { color: COLORS.neonCyan },
                ]}>Krzyś</Text>
              </TouchableOpacity>
            </View>

            <Text style={[
              styles.sectionLabel,
              { color: addTarget === 'her' ? COLORS.neonPink : COLORS.neonCyan },
            ]}>
              Marzenie
            </Text>
            <TextInput
              style={[
                styles.input,
                { borderColor: addTarget === 'her' ? COLORS.neonPink : COLORS.neonCyan },
              ]}
              value={dreamText}
              onChangeText={setDreamText}
              placeholder={addTarget === 'her' ? 'Jej marzenie...' : 'Jego marzenie...'}
              placeholderTextColor={COLORS.textMuted}
            />
            <IconPicker
              selected={dreamIcon}
              onSelect={setDreamIcon}
              color={addTarget === 'her' ? COLORS.neonPink : COLORS.neonCyan}
            />

            <NeonButton
              title="Dodaj"
              onPress={handleSave}
              style={styles.saveButton}
            />
          </View>
        </View>
      </Modal>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: SPACING.md,
  },
  date: {
    fontSize: 13,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: SPACING.md,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    textAlign: 'center',
    marginTop: SPACING.xs,
    marginBottom: SPACING.lg,
  },
  headerRow: {
    flexDirection: 'row',
    marginBottom: SPACING.sm,
  },
  headerCell: {
    flex: 1,
    flexDirection: 'row',
    paddingVertical: SPACING.sm,
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.xs,
    borderTopLeftRadius: BORDER_RADIUS.md,
    borderTopRightRadius: BORDER_RADIUS.md,
  },
  headerHer: {
    borderWidth: 1.5,
    borderColor: COLORS.neonPink,
    marginRight: 2,
    backgroundColor: 'rgba(255,20,147,0.1)',
  },
  headerHis: {
    borderWidth: 1.5,
    borderColor: COLORS.neonCyan,
    marginLeft: 2,
    backgroundColor: 'rgba(0,255,255,0.08)',
  },
  headerTextHer: {
    color: COLORS.neonPink,
    fontSize: 16,
    fontWeight: '700',
  },
  headerTextHis: {
    color: COLORS.neonCyan,
    fontSize: 16,
    fontWeight: '700',
  },
  list: {
    paddingBottom: 100,
  },
  dreamRow: {
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: 'rgba(139,92,246,0.3)',
    borderRadius: BORDER_RADIUS.md,
    marginBottom: SPACING.sm,
    backgroundColor: COLORS.cardBackground,
    overflow: 'hidden',
  },
  dreamHalf: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING.md,
    gap: SPACING.sm,
  },
  divider: {
    width: 1,
    backgroundColor: 'rgba(139,92,246,0.3)',
  },
  dreamTextHer: {
    color: COLORS.textPrimary,
    fontSize: 13,
    flex: 1,
  },
  dreamTextHis: {
    color: COLORS.textPrimary,
    fontSize: 13,
    flex: 1,
  },
  emptyCell: {
    color: COLORS.textMuted,
    fontSize: 13,
    flex: 1,
    textAlign: 'center',
  },
  addButton: {
    position: 'absolute',
    bottom: 16,
    left: SPACING.lg,
    right: SPACING.lg,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'flex-end',
  },
  modalContainer: {
    backgroundColor: COLORS.cardBackground,
    borderTopLeftRadius: BORDER_RADIUS.xl,
    borderTopRightRadius: BORDER_RADIUS.xl,
    padding: SPACING.lg,
    maxHeight: '90%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },
  modalTitle: {
    color: COLORS.textPrimary,
    fontSize: 20,
    fontWeight: '700',
  },
  targetSelector: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginBottom: SPACING.md,
  },
  targetButton: {
    flex: 1,
    paddingVertical: SPACING.sm,
    alignItems: 'center',
    borderRadius: BORDER_RADIUS.md,
    borderWidth: 1.5,
    borderColor: COLORS.textMuted,
  },
  targetButtonActiveHer: {
    borderColor: COLORS.neonPink,
    backgroundColor: 'rgba(255,20,147,0.1)',
  },
  targetButtonActiveHim: {
    borderColor: COLORS.neonCyan,
    backgroundColor: 'rgba(0,255,255,0.08)',
  },
  targetButtonText: {
    color: COLORS.textMuted,
    fontSize: 16,
    fontWeight: '700',
  },
  sectionLabel: {
    fontSize: 16,
    fontWeight: '700',
    marginTop: SPACING.md,
    marginBottom: SPACING.xs,
  },
  input: {
    backgroundColor: COLORS.background,
    color: COLORS.textPrimary,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md,
    fontSize: 16,
    borderWidth: 1,
  },
  saveButton: {
    marginTop: SPACING.lg,
    marginBottom: SPACING.md,
  },
});
