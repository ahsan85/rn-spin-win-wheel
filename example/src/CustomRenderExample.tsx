import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Path } from 'react-native-svg';
import { SpinWheel } from '@velitsol/rn-spin-win-wheel';
import type { SpinWheelPrize, SegmentRenderProps, PointerRenderProps } from '@velitsol/rn-spin-win-wheel';

const prizes: SpinWheelPrize[] = [
  { id: 1, label: '🎉 Win', color: '#FF6B6B' },
  { id: 2, label: '💎 Gem', color: '#4ECDC4' },
  { id: 3, label: '🌟 Star', color: '#F7DC6F', textColor: '#333' },
  { id: 4, label: '🎁 Gift', color: '#BB8FCE' },
];

function CustomSegment({ path, prize, center, textRotation }: SegmentRenderProps) {
  return (
    <>
      <Path d={path} fill={prize.color} stroke="white" strokeWidth={2} />
      {/* Custom: no built-in text — consumer renders emoji label */}
    </>
  );
}

function CustomPointer({ wheelSize }: PointerRenderProps) {
  return (
    <View style={[styles.pointer, { left: wheelSize / 2 - 20, top: -20 }]}>
      <Text style={styles.pointerEmoji}>⬇️</Text>
    </View>
  );
}

export default function CustomRenderExample() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Custom Render Props</Text>
      <Text style={styles.subtitle}>Custom segment + pointer</Text>

      <SpinWheel
        prizes={prizes}
        winning={{ mode: 'random' }}
        size={280}
        renderSegment={CustomSegment}
        renderPointer={CustomPointer}
        outerRingColor="#4ECDC4"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', gap: 16 },
  title: { color: '#FFD700', fontSize: 22, fontWeight: 'bold' },
  subtitle: { color: '#A0A0C0', fontSize: 14 },
  pointer: { position: 'absolute', zIndex: 10 },
  pointerEmoji: { fontSize: 28 },
});
