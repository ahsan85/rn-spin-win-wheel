export function getSegmentCenterAngle(prizeIndex: number, totalPrizes: number): number {
  const segmentDeg = 360 / totalPrizes;
  return prizeIndex * segmentDeg + segmentDeg / 2;
}

export function centerAngleToStopAngle(centerAngleDeg: number): number {
  return (360 - centerAngleDeg + 360) % 360;
}

export function calculateTargetRotation(
  prizeIndex: number,
  totalPrizes: number,
  minRotations = 5,
  jitter = 0,
): number {
  const segmentDeg = 360 / totalPrizes;
  const stopAngle = centerAngleToStopAngle(getSegmentCenterAngle(prizeIndex, totalPrizes));
  const jitterOffset = (Math.random() - 0.5) * jitter * segmentDeg;
  return minRotations * 360 + stopAngle + jitterOffset;
}

export function getSegmentUnderPointer(rotationDeg: number, totalPrizes: number): number {
  const segmentDeg = 360 / totalPrizes;
  const normalized = ((rotationDeg % 360) + 360) % 360;
  // Pointer sits at the top; invert the rotation to find which segment is there
  const pointerAngle = (360 - normalized + 360) % 360;
  return Math.floor(pointerAngle / segmentDeg) % totalPrizes;
}
