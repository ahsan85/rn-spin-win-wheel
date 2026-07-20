import { useCallback } from 'react';
import {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  Easing,
  runOnJS,
  cancelAnimation,
} from 'react-native-reanimated';
import type { SpinEasing } from '../types';
import { EASING_PRESETS } from '../constants';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function resolveEasing(easing: SpinEasing): any {
  if (Array.isArray(easing)) {
    return Easing.bezier(easing[0], easing[1], easing[2], easing[3]);
  }
  const curve = EASING_PRESETS[easing];
  return Easing.bezier(curve[0], curve[1], curve[2], curve[3]);
}

interface UseWheelAnimationOptions {
  duration: number;
  easing: SpinEasing;
  onComplete: () => void;
}

interface UseWheelAnimationReturn {
  animatedStyle: ReturnType<typeof useAnimatedStyle>;
  spinTo: (targetDelta: number) => void;
  stopNow: () => void;
  resetRotation: () => void;
}

export function useWheelAnimation({
  duration,
  easing,
  onComplete,
}: UseWheelAnimationOptions): UseWheelAnimationReturn {
  // Accumulates across spins so the wheel never visually snaps back
  const rotation = useSharedValue(0);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.value}deg` }],
  }));

  const spinTo = useCallback((targetDelta: number) => {
    if (targetDelta === 0) return;
    rotation.value = withTiming(
      rotation.value + targetDelta,
      { duration, easing: resolveEasing(easing) },
      (finished) => { if (finished) runOnJS(onComplete)(); },
    );
  }, [rotation, duration, easing, onComplete]);

  const stopNow = useCallback(() => {
    cancelAnimation(rotation);
    runOnJS(onComplete)();
  }, [rotation, onComplete]);

  const resetRotation = useCallback(() => {
    cancelAnimation(rotation);
    rotation.value = rotation.value % 360;
  }, [rotation]);

  return { animatedStyle, spinTo, stopNow, resetRotation };
}
