import { useMemo } from 'react';
import { resolveSnapHeights } from './utils';

export const useSnapHeights = (snapPoints: number[] | undefined, windowHeight: number) => {
  const snapKey = snapPoints?.join(',');

  const heights = useMemo(
    () => resolveSnapHeights(snapKey ? snapKey.split(',').map(Number) : undefined, windowHeight),
    [snapKey, windowHeight],
  );
  const sheetHeight = heights[heights.length - 1];
  const positions = useMemo(() => heights.map(height => sheetHeight - height), [heights, sheetHeight]);

  return { sheetHeight, positions };
};
