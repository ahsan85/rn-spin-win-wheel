import {
  getSegmentCenterAngle,
  centerAngleToStopAngle,
  calculateTargetRotation,
  getSegmentUnderPointer,
} from '../utils/wheelMath';

describe('getSegmentCenterAngle', () => {
  it('returns correct center angle for first segment of 6', () => {
    // segmentDeg = 60, center of segment 0 = 30°
    expect(getSegmentCenterAngle(0, 6)).toBe(30);
  });

  it('returns correct center angle for middle segment of 6', () => {
    // segmentDeg = 60, center of segment 3 = 210°
    expect(getSegmentCenterAngle(3, 6)).toBe(210);
  });

  it('handles 1 prize', () => {
    // segmentDeg = 360, center = 180°
    expect(getSegmentCenterAngle(0, 1)).toBe(180);
  });

  it('handles 4 prizes', () => {
    // segmentDeg = 90, segment 2 center = 225°
    expect(getSegmentCenterAngle(2, 4)).toBe(225);
  });

  it('handles 12 prizes', () => {
    // segmentDeg = 30, segment 5 center = 165°
    expect(getSegmentCenterAngle(5, 12)).toBe(165);
  });
});

describe('centerAngleToStopAngle', () => {
  it('converts 30° to 330°', () => {
    expect(centerAngleToStopAngle(30)).toBe(330);
  });

  it('converts 180° to 180°', () => {
    expect(centerAngleToStopAngle(180)).toBe(180);
  });

  it('converts 0° to 0°', () => {
    expect(centerAngleToStopAngle(0)).toBe(0);
  });

  it('converts 360° to 0°', () => {
    expect(centerAngleToStopAngle(360)).toBe(0);
  });
});

describe('calculateTargetRotation', () => {
  it('returns at least minRotations * 360 degrees', () => {
    const result = calculateTargetRotation(0, 6, 5, 0);
    expect(result).toBeGreaterThanOrEqual(5 * 360);
  });

  it('result is deterministic when jitter is 0', () => {
    const a = calculateTargetRotation(2, 6, 5, 0);
    const b = calculateTargetRotation(2, 6, 5, 0);
    expect(a).toBe(b);
  });

  it('jitter adds randomness', () => {
    const results = new Set<number>();
    for (let i = 0; i < 20; i++) {
      results.add(calculateTargetRotation(2, 6, 5, 0.3));
    }
    // With jitter, we should get at least 2 distinct values
    expect(results.size).toBeGreaterThan(1);
  });

  it('uses minRotations correctly', () => {
    const result3 = calculateTargetRotation(0, 6, 3, 0);
    const result8 = calculateTargetRotation(0, 6, 8, 0);
    expect(result8 - result3).toBeCloseTo(5 * 360);
  });

  it('handles single prize', () => {
    // 1 prize, segment = 360°, center = 180°, stop = 180°
    const result = calculateTargetRotation(0, 1, 5, 0);
    expect(result).toBeCloseTo(5 * 360 + 180);
  });
});

describe('getSegmentUnderPointer', () => {
  it('returns 0 when rotation is 0', () => {
    // No rotation: segment 0 is at the top
    expect(getSegmentUnderPointer(0, 6)).toBe(0);
  });

  it('returns correct segment after partial rotation', () => {
    // 60° rotation with 6 segments (60° per segment)
    // Pointer angle = (360 - 60) = 300°, which is segment floor(300/60) = 5
    expect(getSegmentUnderPointer(60, 6)).toBe(5);
  });

  it('handles full rotation', () => {
    expect(getSegmentUnderPointer(360, 6)).toBe(0);
  });

  it('handles multiple full rotations', () => {
    expect(getSegmentUnderPointer(720, 6)).toBe(0);
    expect(getSegmentUnderPointer(721, 6)).toBe(5);
  });
});
