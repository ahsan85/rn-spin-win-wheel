import React, { useMemo } from 'react';
import Svg, {
  G,
  Path,
  Circle,
  Defs,
  RadialGradient,
  Stop,
  Line,
} from 'react-native-svg';
import type { SpinWheelPrize, SegmentRenderProps, CenterButtonRenderProps, WheelState } from '../types';
import { adjustBrightness } from '../utils/color';
import SegmentLabel from './SegmentLabel';
import {
  DEFAULT_OUTER_RING_COLOR,
  DEFAULT_OUTER_RING_WIDTH,
  DEFAULT_SEPARATOR_COLOR,
  DEFAULT_SEPARATOR_WIDTH,
  DEFAULT_CENTER_RADIUS,
  DEFAULT_DOT_RADIUS,
  DEFAULT_DOT_COLOR,
  DEFAULT_CENTER_COLOR,
  DEFAULT_CENTER_TEXT_COLOR,
  DEFAULT_CENTER_TEXT,
  DEFAULT_TEXT_RADIUS_FRACTION,
  DEFAULT_SEGMENT_BRIGHTNESS_OFFSET,
} from '../constants';

interface WheelSVGProps<T extends Record<string, unknown>> {
  prizes: SpinWheelPrize<T>[];
  size: number;
  state: WheelState;
  onCenterPress: () => void;
  outerRingColor?: string;
  outerRingWidth?: number;
  separatorColor?: string;
  separatorWidth?: number;
  centerRadius?: number;
  dotRadius?: number;
  dotColor?: string;
  centerColor?: string;
  centerTextColor?: string;
  centerText?: string;
  segmentBrightnessOffset?: number;
  renderSegment?: (props: SegmentRenderProps<T>) => React.ReactNode;
  renderCenterButton?: (props: CenterButtonRenderProps) => React.ReactNode;
}

function WheelSVG<T extends Record<string, unknown>>({
  prizes,
  size,
  state,
  onCenterPress,
  outerRingColor = DEFAULT_OUTER_RING_COLOR,
  outerRingWidth = DEFAULT_OUTER_RING_WIDTH,
  separatorColor = DEFAULT_SEPARATOR_COLOR,
  separatorWidth = DEFAULT_SEPARATOR_WIDTH,
  centerRadius: centerRadiusFraction = DEFAULT_CENTER_RADIUS,
  dotRadius = DEFAULT_DOT_RADIUS,
  dotColor = DEFAULT_DOT_COLOR,
  centerColor = DEFAULT_CENTER_COLOR,
  centerTextColor = DEFAULT_CENTER_TEXT_COLOR,
  centerText = DEFAULT_CENTER_TEXT,
  segmentBrightnessOffset = DEFAULT_SEGMENT_BRIGHTNESS_OFFSET,
  renderSegment,
  renderCenterButton,
}: WheelSVGProps<T>) {
  const n = prizes.length;
  const r = size / 2;
  const cx = r;
  const cy = r;
  const centerR = r * centerRadiusFraction;
  const angle = (2 * Math.PI) / n;

  const segments = useMemo(() => prizes.map((prize, i) => {
    const startAngle = i * angle - Math.PI / 2;
    const endAngle = startAngle + angle;

    const x1 = cx + r * Math.cos(startAngle);
    const y1 = cy + r * Math.sin(startAngle);
    const x2 = cx + r * Math.cos(endAngle);
    const y2 = cy + r * Math.sin(endAngle);
    const largeArc = angle > Math.PI ? 1 : 0;
    const path = `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} Z`;

    const midAngle = startAngle + angle / 2;
    const textR = r * DEFAULT_TEXT_RADIUS_FRACTION;
    const textX = cx + textR * Math.cos(midAngle);
    const textY = cy + textR * Math.sin(midAngle);
    const textRotation = (midAngle * 180) / Math.PI + 90;

    const segColor = i % 2 === 0 ? prize.color : adjustBrightness(prize.color, segmentBrightnessOffset);

    return { prize, index: i, startAngle, endAngle, path, center: { x: textX, y: textY }, textRotation, segColor, x1, y1, textX, textY };
  }), [prizes, angle, r, cx, cy, segmentBrightnessOffset]);

  const isSpinning = state === 'spinning' || state === 'decelerating';
  const centerButtonText = isSpinning ? '...' : centerText;

  return (
    <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <Defs>
        <RadialGradient id="jackpotShimmer" cx="50%" cy="50%" r="50%">
          <Stop offset="0%" stopColor="rgba(255,215,0,0.3)" />
          <Stop offset="100%" stopColor="rgba(255,215,0,0)" />
        </RadialGradient>
      </Defs>

      {segments.map(({ prize, index, startAngle, endAngle, path, center, textRotation, segColor, x1, y1, textX, textY }) => (
        <G key={prize.id}>
          {renderSegment ? (
            renderSegment({ prize, index, startAngle, endAngle, path, center, textRotation })
          ) : (
            <>
              <Path d={path} fill={segColor} />
              {prize.isJackpot && <Path d={path} fill="url(#jackpotShimmer)" />}
              <Line x1={cx} y1={cy} x2={x1} y2={y1} stroke={separatorColor} strokeWidth={separatorWidth} />
              <SegmentLabel
                label={prize.label}
                textColor={prize.textColor ?? '#FFFFFF'}
                textX={textX}
                textY={textY}
                textRotation={textRotation}
              />
            </>
          )}
        </G>
      ))}

      <Circle cx={cx} cy={cy} r={r - 3} fill="none" stroke={outerRingColor} strokeWidth={outerRingWidth} />

      {segments.map(({ index, x1, y1 }) => (
        <Circle key={`dot-${index}`} cx={x1} cy={y1} r={dotRadius} fill={dotColor} />
      ))}

      {renderCenterButton ? (
        renderCenterButton({ state, onPress: onCenterPress, cx, cy, radius: centerR })
      ) : (
        <G onPress={onCenterPress}>
          <Circle cx={cx} cy={cy} r={centerR} fill={centerColor} />
          <Circle cx={cx} cy={cy} r={centerR} fill="none" stroke="#E0E0E0" strokeWidth={2} />
          {/* @ts-expect-error SVG Text has different type than RN Text */}
          <SegmentLabel label={centerButtonText} textColor={centerTextColor} textX={cx} textY={cy + 5} textRotation={0} fontSize={13} />
        </G>
      )}
    </Svg>
  );
}

export default React.memo(WheelSVG) as typeof WheelSVG;
