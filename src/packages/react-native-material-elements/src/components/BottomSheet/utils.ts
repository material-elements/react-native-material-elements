export const DEFAULT_SNAP_FRACTION = 0.5;

/** Converts the `snapPoints` prop to a list of unique, ascending heights in pixels. */
export const resolveSnapHeights = (snapPoints: number[] | undefined, windowHeight: number): number[] => {
  const heights = (snapPoints ?? [])
    .filter(point => Number.isFinite(point) && point > 0)
    .map(point => Math.min(point <= 1 ? point * windowHeight : point, windowHeight));
  const sorted = Array.from(new Set(heights)).sort((a, b) => a - b);

  return sorted.length ? sorted : [windowHeight * DEFAULT_SNAP_FRACTION];
};

export const clampIndex = (index: number | undefined, length: number): number => {
  const value = Number.isFinite(index) ? Math.round(index as number) : 0;
  return Math.min(Math.max(value, 0), length - 1);
};

/** Index of the position closest to `value`. */
export const getNearestIndex = (positions: number[], value: number): number =>
  positions.reduce(
    (nearest, position, index) => (Math.abs(position - value) < Math.abs(positions[nearest] - value) ? index : nearest),
    0,
  );
