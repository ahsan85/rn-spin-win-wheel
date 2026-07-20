import React from 'react';
import { TouchableOpacity } from 'react-native';
import { Circle, Text as SvgText } from 'react-native-svg';
import type { CenterButtonRenderProps } from '../types';
import {
  DEFAULT_CENTER_COLOR,
  DEFAULT_CENTER_TEXT_COLOR,
  DEFAULT_CENTER_TEXT,
} from '../constants';

interface DefaultCenterButtonProps extends CenterButtonRenderProps {
  centerColor?: string;
  centerTextColor?: string;
  centerText?: string;
}

/**
 * Renders inside the SVG coordinate space — returns SVG elements, not a View.
 * The parent WheelSVG wraps this in a <G> group.
 */
function DefaultCenterButton({
  state,
  onPress,
  cx,
  cy,
  radius,
  centerColor = DEFAULT_CENTER_COLOR,
  centerTextColor = DEFAULT_CENTER_TEXT_COLOR,
  centerText = DEFAULT_CENTER_TEXT,
}: DefaultCenterButtonProps) {
  const isDisabled = state === 'spinning' || state === 'decelerating';

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={isDisabled}
      activeOpacity={0.8}
      style={{ position: 'absolute', width: radius * 2, height: radius * 2, left: cx - radius, top: cy - radius, borderRadius: radius, justifyContent: 'center', alignItems: 'center' }}>
      <Circle cx={cx} cy={cy} r={radius} fill={centerColor} />
      <Circle cx={cx} cy={cy} r={radius} fill="none" stroke="#E0E0E0" strokeWidth={2} />
      <SvgText
        x={cx}
        y={cy + 5}
        fill={centerTextColor}
        fontSize={13}
        fontWeight="bold"
        textAnchor="middle">
        {state === 'spinning' || state === 'decelerating' ? '...' : centerText}
      </SvgText>
    </TouchableOpacity>
  );
}

export default React.memo(DefaultCenterButton);
