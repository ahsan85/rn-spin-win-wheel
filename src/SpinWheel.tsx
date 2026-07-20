import React, {
  forwardRef,
  useImperativeHandle,
  useCallback,
  useRef,
} from 'react';
import { StyleSheet, View } from 'react-native';
import Animated from 'react-native-reanimated';
import type { SpinWheelProps, SpinWheelRef, WheelState } from './types';
import { useWheelStateMachine } from './core/useWheelStateMachine';
import { useWheelAnimation } from './core/useWheelAnimation';
import { usePrizeSelection } from './core/usePrizeSelection';
import { calculateTargetRotation } from './utils/wheelMath';
import WheelSVG from './components/WheelSVG';
import DefaultPointer from './components/DefaultPointer';
import {
  DEFAULT_WHEEL_SIZE,
  DEFAULT_SPIN_DURATION,
  DEFAULT_MIN_ROTATIONS,
  DEFAULT_JITTER,
} from './constants';

function SpinWheelInner<T extends Record<string, unknown>>(
  props: SpinWheelProps<T>,
  ref: React.Ref<SpinWheelRef>,
) {
  const {
    prizes,
    winning = { mode: 'random' },
    size = DEFAULT_WHEEL_SIZE,
    duration = DEFAULT_SPIN_DURATION,
    minRotations = DEFAULT_MIN_ROTATIONS,
    easing = 'decelerate',
    jitter = DEFAULT_JITTER,
    outerRingColor,
    outerRingWidth,
    separatorColor,
    separatorWidth,
    centerRadius,
    dotRadius,
    dotColor,
    pointerColor,
    centerColor,
    centerTextColor,
    centerText,
    segmentBrightnessOffset,
    renderSegment,
    renderPointer,
    renderCenterButton,
    onSpinStart,
    onSpinEnd,
    onStateChange,
    hapticOnSpin,
    hapticOnWin,
    disabled = false,
    autoReset = true,
    autoResetDelay = 0,
  } = props;

  const pendingPrizeIndexRef = useRef<number | null>(null);
  const isSpinningRef = useRef(false);

  const { state, startSpin, completeSpin, forceComplete, reset: resetState } = useWheelStateMachine({
    duration,
    autoReset,
    autoResetDelay,
    onStateChange,
  });

  const handleAnimationComplete = useCallback(() => {
    const index = pendingPrizeIndexRef.current ?? 0;
    const prize = prizes[index];
    hapticOnWin?.();
    onSpinEnd?.(prize, index);
    pendingPrizeIndexRef.current = null;
    isSpinningRef.current = false;
    completeSpin();
  }, [prizes, hapticOnWin, onSpinEnd, completeSpin]);

  const { animatedStyle, spinTo, stopNow, resetRotation } = useWheelAnimation({
    duration,
    easing,
    onComplete: handleAnimationComplete,
  });

  const { resolveWinner } = usePrizeSelection(prizes, winning);

  const triggerSpin = useCallback(async (overrideIndex?: number) => {
    if (isSpinningRef.current || disabled || prizes.length === 0) return;
    if (state !== 'idle' && state !== 'completed') return;

    isSpinningRef.current = true;
    hapticOnSpin?.();
    onSpinStart?.();
    startSpin();

    try {
      const index = await resolveWinner(overrideIndex);
      pendingPrizeIndexRef.current = index;
      spinTo(calculateTargetRotation(index, prizes.length, minRotations, jitter));
    } catch (err) {
      console.warn('[rn-spin-win-wheel] resolveWinner threw:', err);
      pendingPrizeIndexRef.current = 0;
      spinTo(calculateTargetRotation(0, prizes.length, minRotations, jitter));
    }
  }, [
    disabled,
    prizes,
    state,
    hapticOnSpin,
    onSpinStart,
    startSpin,
    resolveWinner,
    minRotations,
    jitter,
    spinTo,
  ]);

  useImperativeHandle(ref, () => ({
    spin: (prizeIndex?: number) => { triggerSpin(prizeIndex); },
    stop: () => {
      if (state === 'spinning' || state === 'decelerating') {
        stopNow();
        forceComplete();
      }
    },
    reset: () => {
      isSpinningRef.current = false;
      pendingPrizeIndexRef.current = null;
      resetRotation();
      resetState();
    },
    getState: (): WheelState => state,
  }), [state, triggerSpin, stopNow, forceComplete, resetRotation, resetState]);

  return (
    <View style={[styles.container, { width: size, height: size }]}>
      {renderPointer
        ? renderPointer({ wheelSize: size })
        : <DefaultPointer wheelSize={size} color={pointerColor} />}

      <Animated.View style={animatedStyle}>
        <WheelSVG
          prizes={prizes}
          size={size}
          state={state}
          onCenterPress={() => triggerSpin()}
          outerRingColor={outerRingColor}
          outerRingWidth={outerRingWidth}
          separatorColor={separatorColor}
          separatorWidth={separatorWidth}
          centerRadius={centerRadius}
          dotRadius={dotRadius}
          dotColor={dotColor}
          centerColor={centerColor}
          centerTextColor={centerTextColor}
          centerText={centerText}
          segmentBrightnessOffset={segmentBrightnessOffset}
          renderSegment={renderSegment}
          renderCenterButton={renderCenterButton}
        />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});

const SpinWheel = forwardRef(SpinWheelInner) as <T extends Record<string, unknown>>(
  props: SpinWheelProps<T> & { ref?: React.Ref<SpinWheelRef> },
) => React.ReactElement;

export default SpinWheel;
