# @velitsol/rn-spin-win-wheel

A highly customizable React Native Spin Wheel (fortune wheel) component with 5 winning modes, smooth Reanimated animations, SVG rendering, and full TypeScript support.

Works with React Native CLI and Expo. Fully offline — no backend required.

---

## Installation

```sh
yarn add @velitsol/rn-spin-win-wheel
# Peer dependencies
yarn add react-native-reanimated react-native-svg
```

Follow the setup guides for [react-native-reanimated](https://docs.swmansion.com/react-native-reanimated/docs/fundamentals/getting-started/) and [react-native-svg](https://github.com/software-mansion/react-native-svg).

---

## Quick Start

```tsx
import { SpinWheel } from '@velitsol/rn-spin-win-wheel';

const prizes = [
  { id: 1, label: '10% Off',       color: '#4ECDC4', weight: 25 },
  { id: 2, label: 'Free Shipping', color: '#45B7D1', weight: 15 },
  { id: 3, label: 'Rs. 50 Off',    color: '#FF6B6B', weight: 30 },
  { id: 4, label: 'Try Again',     color: '#95A5A6', weight: 30 },
];

export default function App() {
  return (
    <SpinWheel
      prizes={prizes}
      winning={{ mode: 'random' }}
      onSpinEnd={(prize, index) => console.log('Won:', prize.label)}
    />
  );
}
```

---

## Winning Modes

### Random (client-side weighted)
```tsx
<SpinWheel prizes={prizes} winning={{ mode: 'random' }} />
```
Each prize's `weight` field sets its probability. Default weight is `1`.

### Fixed Index
```tsx
<SpinWheel prizes={prizes} winning={{ mode: 'fixed-index', winnerIndex: 2 }} />
```

### Fixed ID
```tsx
<SpinWheel prizes={prizes} winning={{ mode: 'fixed-id', winnerId: 'prize_gold' }} />
```

### Controlled (server-driven)
```tsx
<SpinWheel
  prizes={prizes}
  winning={{
    mode: 'controlled',
    resolve: async () => {
      const res = await api.post('/spin');
      return res.data.winnerId; // must match a prize.id
    },
  }}
/>
```

### Manual (imperative ref)
```tsx
const ref = useRef<SpinWheelRef>(null);

<SpinWheel
  ref={ref}
  prizes={prizes}
  winning={{ mode: 'manual' }}
/>

// Trigger programmatically:
ref.current?.spin(2); // spin to index 2
```

---

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `prizes` | `SpinWheelPrize[]` | **required** | Array of prize segments |
| `winning` | `WinningMode` | `{ mode: 'random' }` | Winning mode configuration |
| `size` | `number` | `300` | Wheel diameter in dp |
| `duration` | `number` | `4500` | Spin animation duration in ms |
| `minRotations` | `number` | `5` | Minimum full rotations before stopping |
| `easing` | `SpinEasing` | `'decelerate'` | Easing preset or bezier `[x1,y1,x2,y2]` |
| `jitter` | `number` | `0.3` | Random offset within segment (0–1) |
| `outerRingColor` | `string` | `'#FFD700'` | Color of the outer ring |
| `outerRingWidth` | `number` | `6` | Width of the outer ring |
| `separatorColor` | `string` | `'rgba(255,255,255,0.3)'` | Segment separator line color |
| `separatorWidth` | `number` | `1` | Segment separator line width |
| `centerRadius` | `number` | `0.2` | Center circle radius as fraction of wheel radius |
| `dotRadius` | `number` | `3` | Segment boundary dot radius |
| `dotColor` | `string` | `'#FFFFFF'` | Segment boundary dot color |
| `pointerColor` | `string` | `'#FFD700'` | Default pointer color |
| `centerColor` | `string` | `'#FFFFFF'` | Center button background color |
| `centerText` | `string` | `'SPIN'` | Center button label |
| `centerTextColor` | `string` | `'#0D0D1A'` | Center button label color |
| `segmentBrightnessOffset` | `number` | `15` | Brightness offset for alternating segments |
| `renderSegment` | `(props) => ReactNode` | — | Custom segment renderer (SVG) |
| `renderPointer` | `(props) => ReactNode` | — | Custom pointer renderer |
| `renderCenterButton` | `(props) => ReactNode` | — | Custom center button renderer |
| `onSpinStart` | `() => void` | — | Called when spin begins |
| `onSpinEnd` | `(prize, index) => void` | — | Called when animation completes |
| `onStateChange` | `(state) => void` | — | Called on every state transition |
| `hapticOnSpin` | `() => void` | — | Called at spin start (wire to your haptic library) |
| `hapticOnWin` | `() => void` | — | Called when prize is revealed |
| `disabled` | `boolean` | `false` | Prevents spinning |
| `autoReset` | `boolean` | `true` | Auto-reset to idle after `onSpinEnd` |
| `autoResetDelay` | `number` | `0` | Delay before auto-reset in ms |

---

## Prize Shape

```typescript
type SpinWheelPrize<T = {}> = {
  id: string | number;      // unique identifier
  label: string;             // segment text (\n for multi-line)
  color: string;             // segment background color (hex)
  textColor?: string;        // segment text color, default '#FFFFFF'
  weight?: number;           // relative weight for 'random' mode, default 1
  isJackpot?: boolean;       // enables gold shimmer overlay
} & T;                       // attach any custom data via generics
```

### TypeScript Generics

```typescript
type MyPrize = {
  type: 'discount' | 'freebie' | 'none';
  value: number;
};

const prizes: SpinWheelPrize<MyPrize>[] = [
  { id: 1, label: '10% Off', color: '#4ECDC4', type: 'discount', value: 10 },
];

<SpinWheel<MyPrize>
  prizes={prizes}
  onSpinEnd={(prize) => {
    console.log(prize.type, prize.value); // fully typed
  }}
/>
```

---

## Imperative Ref

```typescript
interface SpinWheelRef {
  spin: (prizeIndex?: number) => void;
  stop: () => void;
  reset: () => void;
  getState: () => WheelState;
}
```

---

## State Machine

```
idle → spinning → decelerating → completed → idle (if autoReset)
```

Listen to state changes:
```tsx
<SpinWheel onStateChange={(state) => console.log(state)} />
```

---

## Haptics

Pass your own haptic functions — no haptic library is bundled:

```tsx
import ReactNativeHapticFeedback from 'react-native-haptic-feedback';

<SpinWheel
  hapticOnSpin={() => ReactNativeHapticFeedback.trigger('impactHeavy')}
  hapticOnWin={() => ReactNativeHapticFeedback.trigger('notificationSuccess')}
/>
```

---

## Easing

```typescript
// Named presets
easing="decelerate"   // bezier(0.17, 0.67, 0.12, 0.99) — smooth deceleration (default)
easing="bounce"       // bezier(0.34, 1.56, 0.64, 1.0)  — slight overshoot
easing="elastic"      // bezier(0.5, 1.8, 0.75, 0.9)    — elastic oscillation

// Custom bezier
easing={[0.25, 0.1, 0.25, 1.0]}
```

---

## Custom Render Props

### Custom Pointer

```tsx
<SpinWheel
  renderPointer={({ wheelSize }) => (
    <View style={{ position: 'absolute', top: -20, left: wheelSize / 2 - 15 }}>
      <Text style={{ fontSize: 28 }}>⬇️</Text>
    </View>
  )}
/>
```

### Custom Segment

```tsx
<SpinWheel
  renderSegment={({ path, prize }) => (
    <>
      <Path d={path} fill={prize.color} stroke="white" strokeWidth={3} />
    </>
  )}
/>
```

---

## Expo

No native code beyond peer dependencies. Works with Expo SDK 50+.

```sh
npx expo install react-native-reanimated react-native-svg
```

Add to `babel.config.js`:
```js
plugins: ['react-native-reanimated/plugin']
```

---

## Roadmap

- **v1.5** — `renderSegment` improvements, `bounce`/`elastic` easing, segment-tick haptic, `<PrizeReveal>` component, accessibility
- **v2.0** — Web support, animated segment highlighting, theming system, Storybook

---

## License

MIT
