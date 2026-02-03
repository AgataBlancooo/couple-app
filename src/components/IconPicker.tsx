import React from 'react';
import {
  View,
  TouchableOpacity,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, BORDER_RADIUS } from '../constants/theme';
import { DREAM_ICONS } from '../constants/icons';

interface Props {
  selected: string;
  onSelect: (iconName: string) => void;
  color?: string;
}

export default function IconPicker({ selected, onSelect, color = COLORS.neonPink }: Props) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {DREAM_ICONS.map((icon) => (
        <TouchableOpacity
          key={icon.name}
          onPress={() => onSelect(icon.name)}
          style={[
            styles.item,
            selected === icon.name && { borderColor: color, backgroundColor: `${color}22` },
          ]}
        >
          <Ionicons
            name={icon.name as any}
            size={24}
            color={selected === icon.name ? color : COLORS.textSecondary}
          />
          <Text
            style={[
              styles.label,
              selected === icon.name && { color },
            ]}
            numberOfLines={1}
          >
            {icon.label}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 8,
    gap: 8,
  },
  item: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 64,
    height: 64,
    borderRadius: BORDER_RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.textMuted,
    marginRight: 8,
  },
  label: {
    color: COLORS.textSecondary,
    fontSize: 10,
    marginTop: 4,
  },
});
