import React from 'react';
import { View, Image, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import ScreenContainer from '../components/ScreenContainer';
import BackgroundDecorations from '../components/BackgroundDecorations';
import NeonText from '../components/NeonText';
import NeonButton from '../components/NeonButton';
import { COLORS, SPACING, SHADOWS } from '../constants/theme';

export default function StartScreen() {
  const navigation = useNavigation<any>();

  return (
    <ScreenContainer>
      <BackgroundDecorations />
      <View style={styles.content}>
        <View style={[styles.heartsContainer, SHADOWS.neonPink]}>
          <Image
            source={require('../../assets/images/serca.png')}
            style={styles.hearts}
            resizeMode="contain"
          />
        </View>

        <NeonText
          style={styles.title}
          glow
          glowColor={COLORS.neonPinkGlow}
        >
          Witaj kochanie!
        </NeonText>

        <View style={styles.buttons}>
          <NeonButton
            title="Zaczynamy"
            onPress={() => navigation.navigate('Daty')}
            style={styles.startButton}
          />
        </View>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: SPACING.xl,
  },
  heartsContainer: {
    marginBottom: SPACING.xl,
  },
  hearts: {
    width: 180,
    height: 180,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: SPACING.sm,
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: SPACING.xxl,
  },
  buttons: {
    width: '100%',
    alignItems: 'center',
    gap: SPACING.md,
  },
  startButton: {
    width: '80%',
  },
});
