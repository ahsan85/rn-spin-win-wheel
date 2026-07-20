import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SpinWheel } from '@velitsol/rn-spin-win-wheel';
import type { SpinWheelPrize } from '@velitsol/rn-spin-win-wheel';

const prizes: SpinWheelPrize[] = [
  { id: 'prize_1', label: '10% Off', color: '#4ECDC4', weight: 1 },
  { id: 'prize_2', label: 'Free\nShipping', color: '#45B7D1', weight: 1 },
  { id: 'prize_3', label: 'Rs. 50\nOff', color: '#FF6B6B', weight: 1 },
  { id: 'prize_4', label: 'No\nPrize', color: '#95A5A6', weight: 1 },
];

// Simulates an API call that returns the winning prize ID
async function fetchWinnerFromServer(): Promise<string> {
  await new Promise(resolve => setTimeout(resolve, 1200)); // network delay
  return 'prize_1'; // server always picks prize_1 in this demo
}

export default function ServerDrivenExample() {
  const [result, setResult] = useState<string | null>(null);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Controlled (Server) Mode</Text>
      <Text style={styles.subtitle}>Server picks the winner</Text>

      <SpinWheel
        prizes={prizes}
        winning={{
          mode: 'controlled',
          resolve: fetchWinnerFromServer,
        }}
        size={280}
        duration={5000}
        onSpinEnd={(prize) => {
          setResult(prize.label.replace('\n', ' '));
        }}
      />

      {result && (
        <Text style={styles.result}>Server gave you: {result}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', gap: 16 },
  title: { color: '#FFD700', fontSize: 22, fontWeight: 'bold' },
  subtitle: { color: '#A0A0C0', fontSize: 14 },
  result: { color: '#4ECDC4', fontSize: 18, fontWeight: 'bold', marginTop: 16 },
});
