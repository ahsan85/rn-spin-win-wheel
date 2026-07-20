// Main component
export { default as SpinWheel } from './SpinWheel';

// Types (all public)
export type {
  SpinWheelPrize,
  WinningMode,
  WheelState,
  EasingPreset,
  SpinEasing,
  SpinWheelProps,
  SpinWheelRef,
  SegmentRenderProps,
  PointerRenderProps,
  CenterButtonRenderProps,
} from './types';

// Utilities (useful for server-driven integrations)
export { calculateTargetRotation, getSegmentCenterAngle, getSegmentUnderPointer } from './utils/wheelMath';
export { weightedRandom } from './utils/weightedRandom';
export { adjustBrightness } from './utils/color';

// Constants (useful for consumers building custom animations)
export {
  DEFAULT_WHEEL_SIZE,
  DEFAULT_SPIN_DURATION,
  DEFAULT_MIN_ROTATIONS,
  DEFAULT_JITTER,
  EASING_PRESETS,
} from './constants';
