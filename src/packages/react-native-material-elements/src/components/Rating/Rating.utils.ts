export const DEFAULT_MAX = 5;

export const resolveMax = (max?: number) =>
  typeof max === 'number' && Number.isFinite(max) ? Math.max(1, Math.floor(max)) : DEFAULT_MAX;

export const resolvePrecision = (precision?: number) => (precision === 0.5 ? 0.5 : 1);

export const normalizeRating = (value: number | undefined, max: number, precision: number) => {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    return 0;
  }
  return Math.min(Math.max(Math.round(value / precision) * precision, 0), max);
};

/** Share (0 to 1) of the icon at `index` that is filled for the given rating. */
export const getFill = (rating: number, index: number) => Math.min(Math.max(rating - index, 0), 1);
