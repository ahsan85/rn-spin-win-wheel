export const DEFAULT_WHEEL_SIZE = 300;
export const DEFAULT_SPIN_DURATION = 4500;
export const DEFAULT_MIN_ROTATIONS = 5;
export const DEFAULT_JITTER = 0.3;

// Styling defaults
export const DEFAULT_OUTER_RING_COLOR = '#FFD700';
export const DEFAULT_OUTER_RING_WIDTH = 6;
export const DEFAULT_SEPARATOR_COLOR = 'rgba(255,255,255,0.3)';
export const DEFAULT_SEPARATOR_WIDTH = 1;
export const DEFAULT_CENTER_RADIUS = 0.2;
export const DEFAULT_DOT_RADIUS = 3;
export const DEFAULT_DOT_COLOR = '#FFFFFF';
export const DEFAULT_POINTER_COLOR = '#FFD700';
export const DEFAULT_CENTER_COLOR = '#FFFFFF';
export const DEFAULT_CENTER_TEXT_COLOR = '#0D0D1A';
export const DEFAULT_CENTER_TEXT = 'SPIN';
export const DEFAULT_SEGMENT_BRIGHTNESS_OFFSET = 15;
export const DEFAULT_TEXT_RADIUS_FRACTION = 0.65;
export const DEFAULT_FONT_SIZE = 11;

// Easing bezier curves
export const EASING_PRESETS = {
  decelerate: [0.17, 0.67, 0.12, 0.99] as [number, number, number, number],
  bounce: [0.34, 1.56, 0.64, 1.0] as [number, number, number, number],
  elastic: [0.5, 1.8, 0.75, 0.9] as [number, number, number, number],
} as const;

// State machine timing
/** Fraction of duration at which state transitions to DECELERATING */
export const DECELERATE_FRACTION = 0.7;
