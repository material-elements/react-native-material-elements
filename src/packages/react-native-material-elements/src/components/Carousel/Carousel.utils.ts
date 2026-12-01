export const DEFAULT_AUTOPLAY_INTERVAL = 4000;

export const clampIndex = (index: number, count: number): number => {
  if (count <= 0 || !Number.isFinite(index)) {
    return 0;
  }
  return Math.min(Math.max(Math.round(index), 0), count - 1);
};

export const getPageWidth = (width: number, peek: number): number => Math.max(width - Math.max(peek, 0) * 2, 0);

export const getIndexFromOffset = (offset: number, pageWidth: number, count: number): number =>
  pageWidth > 0 ? clampIndex(offset / pageWidth, count) : 0;

export const getNextIndex = (current: number, count: number, loop: boolean): number | null => {
  if (current < count - 1) {
    return current + 1;
  }
  return loop && count > 1 ? 0 : null;
};

export const getIndicatorLabel = (current: number, count: number): string => `Page ${current + 1} of ${count}`;
