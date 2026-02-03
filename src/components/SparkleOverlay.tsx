import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../constants/theme';

interface SparkleConfig {
  icon: 'sparkles' | 'star' | 'star-outline';
  size: number;
  color: string;
  top: string;
  left: string;
  delay: number;
  duration: number;
}

const SPARKLES: SparkleConfig[] = [
  { icon: 'sparkles', size: 16, color: COLORS.neonCyan, top: '-5%', left: '5%', delay: 0, duration: 1800 },
  { icon: 'star', size: 12, color: '#ffffff', top: '-8%', left: '55%', delay: 400, duration: 2200 },
  { icon: 'sparkles', size: 14, color: COLORS.neonCyanLight, top: '10%', left: '92%', delay: 200, duration: 1600 },
  { icon: 'star-outline', size: 10, color: COLORS.neonCyan, top: '50%', left: '-3%', delay: 600, duration: 2000 },
  { icon: 'sparkles', size: 18, color: '#ffffff', top: '35%', left: '95%', delay: 100, duration: 1900 },
  { icon: 'star', size: 11, color: COLORS.neonCyan, top: '75%', left: '10%', delay: 500, duration: 2100 },
  { icon: 'star-outline', size: 13, color: COLORS.neonCyanLight, top: '80%', left: '85%', delay: 300, duration: 1700 },
  { icon: 'sparkles', size: 15, color: '#ffffff', top: '-3%', left: '80%', delay: 700, duration: 2300 },
];

function Sparkle({ config }: { config: SparkleConfig }) {
  const opacity = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.5)).current;
  const translateY = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.delay(config.delay),
        Animated.parallel([
          Animated.sequence([
            Animated.timing(opacity, { toValue: 1, duration: config.duration * 0.4, useNativeDriver: true }),
            Animated.timing(opacity, { toValue: 0, duration: config.duration * 0.6, useNativeDriver: true }),
          ]),
          Animated.sequence([
            Animated.timing(scale, { toValue: 1.2, duration: config.duration * 0.4, useNativeDriver: true }),
            Animated.timing(scale, { toValue: 0.5, duration: config.duration * 0.6, useNativeDriver: true }),
          ]),
          Animated.sequence([
            Animated.timing(translateY, { toValue: -6, duration: config.duration * 0.5, useNativeDriver: true }),
            Animated.timing(translateY, { toValue: 0, duration: config.duration * 0.5, useNativeDriver: true }),
          ]),
        ]),
      ])
    );
    animation.start();
    return () => animation.stop();
  }, []);

  return (
    <Animated.View
      style={[
        styles.sparkle,
        {
          top: config.top as any,
          left: config.left as any,
          opacity,
          transform: [{ scale }, { translateY }],
        },
      ]}
    >
      <Ionicons name={config.icon} size={config.size} color={config.color} />
    </Animated.View>
  );
}

export default function SparkleOverlay() {
  return (
    <View style={styles.container} pointerEvents="none">
      {SPARKLES.map((config, i) => (
        <Sparkle key={i} config={config} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    overflow: 'visible',
  },
  sparkle: {
    position: 'absolute',
  },
});
