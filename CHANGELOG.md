# Changelog

All notable changes to this project will be documented in this file.

## [1.0.0] - 2026-07-20

### Added
- Core `<SpinWheel>` component with SVG rendering via `react-native-svg`
- 5 winning modes: `random`, `fixed-index`, `fixed-id`, `controlled`, `manual`
- Smooth animations via `react-native-reanimated` (accumulated rotation pattern)
- Easing presets: `decelerate` (default), `bounce`, `elastic`
- Configurable custom bezier easing
- Imperative ref API: `spin()`, `stop()`, `reset()`, `getState()`
- State machine: `idle → spinning → decelerating → completed`
- Render props: `renderSegment`, `renderPointer`, `renderCenterButton`
- Haptic callback props: `hapticOnSpin`, `hapticOnWin`
- TypeScript generics for custom prize data (`SpinWheelPrize<T>`)
- Jackpot shimmer overlay for `isJackpot` prizes
- Jitter support for natural-feeling stops
- `autoReset` and `autoResetDelay` behavior props
- Full TypeScript declarations
- Example app with 4 scenarios
