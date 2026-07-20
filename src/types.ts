import type React from 'react';

// ---------------------------------------------------------------------------
// Prize
// ---------------------------------------------------------------------------

export type SpinWheelPrize<T extends Record<string, unknown> = Record<string, never>> = {
  id: string | number;
  label: string;
  color: string;
  textColor?: string;
  weight?: number;
  isJackpot?: boolean;
} & T;

// ---------------------------------------------------------------------------
// Winning modes
// ---------------------------------------------------------------------------

export type WinningMode =
  | { mode: 'random' }
  | { mode: 'fixed-index'; winnerIndex: number }
  | { mode: 'fixed-id'; winnerId: string | number }
  | { mode: 'controlled'; resolve: () => Promise<string | number> }
  | { mode: 'manual' };

// ---------------------------------------------------------------------------
// State machine
// ---------------------------------------------------------------------------

export type WheelState = 'idle' | 'spinning' | 'decelerating' | 'completed';

// ---------------------------------------------------------------------------
// Easing
// ---------------------------------------------------------------------------

export type EasingPreset = 'decelerate' | 'bounce' | 'elastic';

/** Either a named preset or a custom cubic-bezier [x1, y1, x2, y2] */
export type SpinEasing = EasingPreset | [number, number, number, number];

// ---------------------------------------------------------------------------
// Render prop interfaces
// ---------------------------------------------------------------------------

export interface SegmentRenderProps<T extends Record<string, unknown> = Record<string, never>> {
  prize: SpinWheelPrize<T>;
  index: number;
  /** Start angle in radians */
  startAngle: number;
  /** End angle in radians */
  endAngle: number;
  /** Pre-computed SVG path d attribute string */
  path: string;
  /** Center point of the segment (for text / icon placement) */
  center: { x: number; y: number };
  /** Rotation in degrees to orient text outward from center */
  textRotation: number;
}

export interface PointerRenderProps {
  wheelSize: number;
}

export interface CenterButtonRenderProps {
  state: WheelState;
  onPress: () => void;
  cx: number;
  cy: number;
  radius: number;
}

// ---------------------------------------------------------------------------
// Imperative ref
// ---------------------------------------------------------------------------

export interface SpinWheelRef {
  /**
   * Trigger a spin. For `manual` winning mode, pass the target prize index.
   * For other modes the index is resolved automatically.
   */
  spin: (prizeIndex?: number) => void;
  /** Immediately complete the animation and jump to COMPLETED state. */
  stop: () => void;
  /** Reset state machine back to IDLE. */
  reset: () => void;
  /** Read the current wheel state. */
  getState: () => WheelState;
}

// ---------------------------------------------------------------------------
// Component props
// ---------------------------------------------------------------------------

export interface SpinWheelProps<T extends Record<string, unknown> = Record<string, never>> {
  // ---- Data ----------------------------------------------------------------
  prizes: SpinWheelPrize<T>[];

  // ---- Winning mode --------------------------------------------------------
  winning?: WinningMode;

  // ---- Sizing --------------------------------------------------------------
  size?: number;

  // ---- Animation -----------------------------------------------------------
  duration?: number;
  minRotations?: number;
  easing?: SpinEasing;
  /** 0–1: random angular offset within the winning segment. Default 0.3 */
  jitter?: number;

  // ---- Styling -------------------------------------------------------------
  outerRingColor?: string;
  outerRingWidth?: number;
  separatorColor?: string;
  separatorWidth?: number;
  /** Center circle radius as a fraction of wheel radius. Default 0.2 */
  centerRadius?: number;
  dotRadius?: number;
  dotColor?: string;
  pointerColor?: string;
  centerColor?: string;
  centerTextColor?: string;
  centerText?: string;
  /** Brightness offset applied to every other segment. Default 15 */
  segmentBrightnessOffset?: number;

  // ---- Render props --------------------------------------------------------
  renderSegment?: (props: SegmentRenderProps<T>) => React.ReactNode;
  renderPointer?: (props: PointerRenderProps) => React.ReactNode;
  renderCenterButton?: (props: CenterButtonRenderProps) => React.ReactNode;

  // ---- Callbacks -----------------------------------------------------------
  onSpinStart?: () => void;
  onSpinEnd?: (prize: SpinWheelPrize<T>, index: number) => void;
  onStateChange?: (state: WheelState) => void;

  // ---- Haptic callbacks (consumer wires to their library) ------------------
  hapticOnSpin?: () => void;
  hapticOnWin?: () => void;

  // ---- Behaviour -----------------------------------------------------------
  disabled?: boolean;
  /** Automatically reset to IDLE after onSpinEnd fires. Default true */
  autoReset?: boolean;
  /** Delay in ms before auto-reset. Default 0 */
  autoResetDelay?: number;
}
