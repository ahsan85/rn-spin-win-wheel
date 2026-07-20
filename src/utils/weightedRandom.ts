import type { SpinWheelPrize } from '../types';

export function weightedRandom<T extends Record<string, unknown>>(
  prizes: SpinWheelPrize<T>[],
): number {
  if (prizes.length === 0) {
    throw new Error('prizes array must not be empty');
  }

  const totalWeight = prizes.reduce((sum, p) => sum + (p.weight ?? 1), 0);

  if (totalWeight <= 0) {
    return Math.floor(Math.random() * prizes.length);
  }

  let random = Math.random() * totalWeight;
  for (let i = 0; i < prizes.length; i++) {
    random -= prizes[i].weight ?? 1;
    if (random <= 0) return i;
  }

  // Handles floating-point edge cases where random barely exceeds totalWeight
  return prizes.length - 1;
}
