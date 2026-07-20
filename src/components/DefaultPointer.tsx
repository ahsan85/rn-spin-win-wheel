import React from 'react';
import { View, StyleSheet } from 'react-native';
import type { PointerRenderProps } from '../types';
import { DEFAULT_POINTER_COLOR } from '../constants';

interface DefaultPointerProps extends PointerRenderProps {
  color?: string;
}

function DefaultPointer({ wheelSize, color = DEFAULT_POINTER_COLOR }: DefaultPointerProps) {
  return (
    <View style={[styles.container, { left: wheelSize / 2 - 15 }]}>
      <View style={[styles.triangle, { borderTopColor: color, shadowColor: color }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: -12,
    zIndex: 10,
    width: 30,
    alignItems: 'center',
  },
  triangle: {
    width: 0,
    height: 0,
    borderLeftWidth: 15,
    borderRightWidth: 15,
    borderTopWidth: 25,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderTopColor: DEFAULT_POINTER_COLOR,
    elevation: 8,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.5,
    shadowRadius: 4,
  },
});

export default React.memo(DefaultPointer);
