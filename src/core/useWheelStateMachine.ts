import { useState, useCallback, useRef, useEffect } from 'react';
import type { WheelState } from '../types';
import { DECELERATE_FRACTION } from '../constants';

interface UseWheelStateMachineOptions {
  duration: number;
  autoReset: boolean;
  autoResetDelay: number;
  onStateChange?: (state: WheelState) => void;
}

interface UseWheelStateMachineReturn {
  state: WheelState;
  startSpin: () => void;
  completeSpin: () => void;
  forceComplete: () => void;
  reset: () => void;
}

export function useWheelStateMachine({
  duration,
  autoReset,
  autoResetDelay,
  onStateChange,
}: UseWheelStateMachineOptions): UseWheelStateMachineReturn {
  const [state, setStateRaw] = useState<WheelState>('idle');
  const decelerateTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const resetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const setState = useCallback((next: WheelState) => {
    setStateRaw(next);
    onStateChange?.(next);
  }, [onStateChange]);

  const clearTimers = useCallback(() => {
    if (decelerateTimerRef.current) {
      clearTimeout(decelerateTimerRef.current);
      decelerateTimerRef.current = null;
    }
    if (resetTimerRef.current) {
      clearTimeout(resetTimerRef.current);
      resetTimerRef.current = null;
    }
  }, []);

  useEffect(() => () => clearTimers(), [clearTimers]);

  const startSpin = useCallback(() => {
    clearTimers();
    setState('spinning');
    decelerateTimerRef.current = setTimeout(() => {
      setState('decelerating');
    }, duration * DECELERATE_FRACTION);
  }, [setState, clearTimers, duration]);

  const scheduleAutoReset = useCallback((s: typeof setState) => {
    if (autoReset) {
      resetTimerRef.current = setTimeout(() => s('idle'), autoResetDelay);
    }
  }, [autoReset, autoResetDelay]);

  const completeSpin = useCallback(() => {
    clearTimers();
    setState('completed');
    scheduleAutoReset(setState);
  }, [setState, clearTimers, scheduleAutoReset]);

  const forceComplete = useCallback(() => {
    clearTimers();
    setState('completed');
    scheduleAutoReset(setState);
  }, [setState, clearTimers, scheduleAutoReset]);

  const reset = useCallback(() => {
    clearTimers();
    setState('idle');
  }, [setState, clearTimers]);

  return { state, startSpin, completeSpin, forceComplete, reset };
}
