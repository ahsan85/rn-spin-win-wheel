import { weightedRandom } from '../utils/weightedRandom';

const makePrize = (id: number, weight?: number) => ({
  id,
  label: `Prize ${id}`,
  color: '#FF0000',
  weight,
});

describe('weightedRandom', () => {
  it('throws on empty array', () => {
    expect(() => weightedRandom([])).toThrow();
  });

  it('always returns 0 for single prize', () => {
    for (let i = 0; i < 20; i++) {
      expect(weightedRandom([makePrize(1)])).toBe(0);
    }
  });

  it('returns valid index within bounds', () => {
    const prizes = [makePrize(1, 10), makePrize(2, 5), makePrize(3, 20)];
    for (let i = 0; i < 100; i++) {
      const idx = weightedRandom(prizes);
      expect(idx).toBeGreaterThanOrEqual(0);
      expect(idx).toBeLessThan(prizes.length);
    }
  });

  it('respects weights (high-weight prize selected more often)', () => {
    const prizes = [
      makePrize(1, 1),   // 1% (very unlikely)
      makePrize(2, 99),  // 99% (very likely)
    ];
    const counts = [0, 0];
    const ITERATIONS = 1000;

    for (let i = 0; i < ITERATIONS; i++) {
      counts[weightedRandom(prizes)]++;
    }

    // Prize 2 (index 1) should win at least 90% of the time
    expect(counts[1]).toBeGreaterThan(ITERATIONS * 0.88);
  });

  it('handles default weight of 1 (equal distribution)', () => {
    const prizes = [makePrize(1), makePrize(2), makePrize(3)];
    const counts = [0, 0, 0];
    const ITERATIONS = 3000;

    for (let i = 0; i < ITERATIONS; i++) {
      counts[weightedRandom(prizes)]++;
    }

    // Each prize should get roughly 33% ± 10%
    counts.forEach(count => {
      expect(count).toBeGreaterThan(ITERATIONS * 0.23);
      expect(count).toBeLessThan(ITERATIONS * 0.44);
    });
  });

  it('handles zero-weight prize (never selected when others have weight)', () => {
    const prizes = [makePrize(1, 0), makePrize(2, 10), makePrize(3, 10)];
    for (let i = 0; i < 100; i++) {
      const idx = weightedRandom(prizes);
      expect(idx).not.toBe(0);
    }
  });

  it('falls back to uniform when all weights are 0', () => {
    const prizes = [makePrize(1, 0), makePrize(2, 0)];
    const seen = new Set<number>();
    for (let i = 0; i < 100; i++) {
      seen.add(weightedRandom(prizes));
    }
    // Should see both indices eventually
    expect(seen.size).toBe(2);
  });
});
