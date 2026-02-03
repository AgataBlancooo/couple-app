import React from 'react';
import { View, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function BackgroundDecorations() {
  return (
    <View style={styles.container} pointerEvents="none">
      {/* Top-right flower */}
      <View style={[styles.flower, styles.topRight]}>
        <LinearGradient
          colors={['rgba(255,20,147,0.12)', 'rgba(0,255,255,0.06)', 'transparent']}
          style={styles.flowerGradient}
          start={{ x: 0.5, y: 0 }}
          end={{ x: 0.5, y: 1 }}
        />
      </View>
      {/* Bottom-left flower */}
      <View style={[styles.flower, styles.bottomLeft]}>
        <LinearGradient
          colors={['rgba(0,255,255,0.1)', 'rgba(139,92,246,0.06)', 'transparent']}
          style={styles.flowerGradient}
          start={{ x: 0.5, y: 0 }}
          end={{ x: 0.5, y: 1 }}
        />
      </View>
      {/* Top-left accent */}
      <View style={[styles.flower, styles.topLeft]}>
        <LinearGradient
          colors={['rgba(139,92,246,0.08)', 'transparent']}
          style={styles.smallGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        />
      </View>
      {/* Bottom-right accent */}
      <View style={[styles.flower, styles.bottomRight]}>
        <LinearGradient
          colors={['rgba(255,20,147,0.08)', 'transparent']}
          style={styles.smallGradient}
          start={{ x: 1, y: 1 }}
          end={{ x: 0, y: 0 }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    overflow: 'hidden',
  },
  flower: {
    position: 'absolute',
  },
  flowerGradient: {
    width: 200,
    height: 200,
    borderRadius: 100,
  },
  smallGradient: {
    width: 120,
    height: 120,
    borderRadius: 60,
  },
  topRight: {
    top: -40,
    right: -40,
  },
  bottomLeft: {
    bottom: 60,
    left: -60,
  },
  topLeft: {
    top: 100,
    left: -30,
  },
  bottomRight: {
    bottom: 120,
    right: -30,
  },
});
