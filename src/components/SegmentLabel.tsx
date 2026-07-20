import React from 'react';
import { Text as SvgText, TSpan } from 'react-native-svg';
import { DEFAULT_FONT_SIZE } from '../constants';

interface SegmentLabelProps {
  label: string;
  textColor: string;
  textX: number;
  textY: number;
  textRotation: number;
  fontSize?: number;
}

function SegmentLabel({
  label,
  textColor,
  textX,
  textY,
  textRotation,
  fontSize = DEFAULT_FONT_SIZE,
}: SegmentLabelProps) {
  const lines = label.split('\n');
  const lineHeight = fontSize * 1.3;

  return (
    <SvgText
      x={textX}
      y={textY}
      fill={textColor}
      fontSize={fontSize}
      fontWeight="bold"
      textAnchor="middle"
      transform={`rotate(${textRotation}, ${textX}, ${textY})`}>
      {lines.map((line, i) => (
        <TSpan
          key={i}
          x={textX}
          dy={i === 0 ? -(((lines.length - 1) * lineHeight) / 2) : lineHeight}>
          {line}
        </TSpan>
      ))}
    </SvgText>
  );
}

export default React.memo(SegmentLabel);
