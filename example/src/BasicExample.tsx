import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import { SpinWheel } from '@velitsol/rn-spin-win-wheel';
import type { SpinWheelPrize } from '@velitsol/rn-spin-win-wheel';

const prizes: SpinWheelPrize[] = [
  { id: 1, label: 'Rs. 50\nOff', color: '#FF6B6B', weight: 30 },
  { id: 2, label: '10% Off', color: '#4ECDC4', weight: 25 },
  { id: 3, label: 'Free\nDelivery', color: '#45B7D1', weight: 15 },
  { id: 4, label: 'Better\nLuck!', color: '#95A5A6', weight: 15 },
  { id: 5, label: '20% Off', color: '#F7DC6F', textColor: '#333333', weight: 10, isJackpot: true },
  { id: 6, label: 'Rs. 100\nOff', color: '#BB8FCE', weight: 5, isJackpot: true },
];

export default function BasicExample() {
  const [lastWinner, setLastWinner] = useState<string | null>(null);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Random Mode</Text>
      <Text style={styles.subtitle}>Tap the wheel to spin</Text>

      <SpinWheel
        prizes={prizes}
        winning={{ mode: 'random' }}
        size={300}
        onSpinEnd={(prize) => {
          setLastWinner(prize.label.replace('\n', ' '));
        }}
      />

      {lastWinner && (
        <View style={styles.result}>
          <Text style={styles.resultText}>Last win: {lastWinner}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', gap: 16 },
  title: { color: '#FFD700', fontSize: 22, fontWeight: 'bold' },
  subtitle: { color: '#A0A0C0', fontSize: 14 },
  result: {
    marginTop: 16,
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: '#1A1A2E',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#FFD700',
  },
  resultText: { color: '#FFFFFF', fontSize: 16 },
});
