import { useCallback } from 'react';
import type { SpinWheelPrize, WinningMode } from '../types';
import { weightedRandom } from '../utils/weightedRandom';

interface UsePrizeSelectionReturn {
  resolveWinner: (overrideIndex?: number) => Promise<number>;
}

export function usePrizeSelection<T extends Record<string, unknown>>(
  prizes: SpinWheelPrize<T>[],
  winning: WinningMode,
): UsePrizeSelectionReturn {
  const resolveWinner = useCallback(async (overrideIndex?: number): Promise<number> => {
    if (overrideIndex !== undefined) {
      if (overrideIndex < 0 || overrideIndex >= prizes.length) {
        console.warn(`[rn-spin-win-wheel] overrideIndex ${overrideIndex} is out of bounds (${prizes.length} prizes). Falling back to 0.`);
        return 0;
      }
      return overrideIndex;
    }

    switch (winning.mode) {
      case 'random':
        return weightedRandom(prizes);

      case 'fixed-index': {
        const { winnerIndex } = winning;
        if (winnerIndex < 0 || winnerIndex >= prizes.length) {
          console.warn(`[rn-spin-win-wheel] fixed-index ${winnerIndex} is out of bounds. Falling back to 0.`);
          return 0;
        }
        return winnerIndex;
      }

      case 'fixed-id': {
        const idx = prizes.findIndex(p => p.id === winning.winnerId);
        if (idx === -1) {
          console.warn(`[rn-spin-win-wheel] fixed-id "${winning.winnerId}" not found in prizes. Falling back to 0.`);
          return 0;
        }
        return idx;
      }

      case 'controlled': {
        const winnerId = await winning.resolve();
        const idx = prizes.findIndex(p => p.id === winnerId);
        if (idx === -1) {
          console.warn(`[rn-spin-win-wheel] controlled resolve returned "${winnerId}" which was not found in prizes. Falling back to 0.`);
          return 0;
        }
        return idx;
      }

      case 'manual':
        console.warn('[rn-spin-win-wheel] winning mode is "manual" but no prizeIndex was passed to spin(). Defaulting to 0.');
        return 0;
    }
  }, [prizes, winning]);

  return { resolveWinner };
}
