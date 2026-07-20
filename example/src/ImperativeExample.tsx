import React, { useRef, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { SpinWheel } from '@velitsol/rn-spin-win-wheel';
import type { SpinWheelPrize, SpinWheelRef, WheelState } from '@velitsol/rn-spin-win-wheel';

const prizes: SpinWheelPrize[] = [
  { id: 1, label: 'Gold', color: '#FFD700', textColor: '#333' },
  { id: 2, label: 'Silver', color: '#C0C0C0', textColor: '#333' },
  { id: 3, label: 'Bronze', color: '#CD7F32' },
  { id: 4, label: 'None', color: '#95A5A6' },
];

export default function ImperativeExample() {
  const wheelRef = useRef<SpinWheelRef>(null);
  const [state, setState] = useState<WheelState>('idle');

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Imperative Ref API</Text>
      <Text style={styles.state}>State: {state}</Text>

      <SpinWheel
        ref={wheelRef}
        prizes={prizes}
        winning={{ mode: 'manual' }}
        size={280}
        autoReset={false}
        onStateChange={setState}
      />

      <View style={styles.buttons}>
        {prizes.map((prize, index) => (
          <TouchableOpacity
            key={prize.id}
            style={[styles.btn, { backgroundColor: prize.color }]}
            onPress={() => wheelRef.current?.spin(index)}>
            <Text style={styles.btnText}>{prize.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.row}>
        <TouchableOpacity
          style={styles.actionBtn}
          onPress={() => wheelRef.current?.stop()}>
          <Text style={styles.actionBtnText}>Stop</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.actionBtn}
          onPress={() => wheelRef.current?.reset()}>
          <Text style={styles.actionBtnText}>Reset</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', gap: 16 },
  title: { color: '#FFD700', fontSize: 22, fontWeight: 'bold' },
  state: { color: '#A0A0C0', fontSize: 14, fontFamily: 'monospace' },
  buttons: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, justifyContent: 'center' },
  btn: { paddingHorizontal: 16, paddingVertical: 10, borderRadius: 8 },
  btnText: { color: '#1A1A2E', fontWeight: 'bold', fontSize: 13 },
  row: { flexDirection: 'row', gap: 12 },
  actionBtn: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: '#1A1A2E',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#A0A0C0',
  },
  actionBtnText: { color: '#A0A0C0', fontWeight: 'bold' },
});
