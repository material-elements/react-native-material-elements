export const DEFAULT_DRAWER_WIDTH = 300;

/** Converts the `width` prop to pixels, the drawer is never wider than the window. */
export const resolveDrawerWidth = (width: number | `${number}%` | undefined, windowWidth: number): number => {
  let resolved = DEFAULT_DRAWER_WIDTH;

  if (typeof width === 'number' && Number.isFinite(width) && width > 0) {
    resolved = width;
  } else if (typeof width === 'string' && Number.isFinite(parseFloat(width)) && parseFloat(width) > 0) {
    resolved = (parseFloat(width) / 100) * windowWidth;
  }

  return Math.min(resolved, windowWidth);
};

export const clamp = (value: number, min: number, max: number): number => Math.min(Math.max(value, min), max);
