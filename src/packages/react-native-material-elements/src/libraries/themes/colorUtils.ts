export type HSL = { h: number; s: number; l: number };

const HEX_PATTERN = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i;

const clamp = (value: number, min: number, max: number): number => Math.min(max, Math.max(min, value));

/**
 * Normalizes `#RGB`, `RGB`, `#RRGGBB` and `RRGGBB` to an upper case `#RRGGBB`, returns `undefined` for anything else.
 */
export const normalizeHex = (value: unknown): string | undefined => {
  if (typeof value !== 'string') {
    return undefined;
  }

  const match = HEX_PATTERN.exec(value.trim());
  if (!match) {
    return undefined;
  }

  const digits = match[1].length === 3 ? match[1].replace(/./g, char => char + char) : match[1];
  return `#${digits.toUpperCase()}`;
};

export const hexToHsl = (hex: string): HSL => {
  const [r, g, b] = [1, 3, 5].map(index => parseInt(hex.slice(index, index + 2), 16) / 255);
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const delta = max - min;
  const l = (max + min) / 2;

  if (delta === 0) {
    return { h: 0, s: 0, l };
  }

  const s = delta / (1 - Math.abs(2 * l - 1));
  let h = (r - g) / delta + 4;
  if (max === r) {
    h = ((g - b) / delta) % 6;
  } else if (max === g) {
    h = (b - r) / delta + 2;
  }

  return { h: (h * 60 + 360) % 360, s, l };
};

export const hslToHex = ({ h, s, l }: HSL): string => {
  const hue = ((h % 360) + 360) % 360;
  const saturation = clamp(s, 0, 1);
  const lightness = clamp(l, 0, 1);
  const chroma = saturation * Math.min(lightness, 1 - lightness);

  const channel = (n: number): string => {
    const k = (n + hue / 30) % 12;
    const value = lightness - chroma * Math.max(-1, Math.min(k - 3, 9 - k, 1));
    return Math.round(value * 255)
      .toString(16)
      .padStart(2, '0');
  };

  return `#${channel(0)}${channel(8)}${channel(4)}`.toUpperCase();
};

const linearChannel = (hex: string, index: number): number => {
  const value = parseInt(hex.slice(index, index + 2), 16) / 255;
  return value <= 0.03928 ? value / 12.92 : Math.pow((value + 0.055) / 1.055, 2.4);
};

export const relativeLuminance = (hex: string): number =>
  0.2126 * linearChannel(hex, 1) + 0.7152 * linearChannel(hex, 3) + 0.0722 * linearChannel(hex, 5);

export const contrastRatio = (first: string, second: string): number => {
  const [lighter, darker] = [relativeLuminance(first), relativeLuminance(second)].sort((a, b) => b - a);
  return (lighter + 0.05) / (darker + 0.05);
};

/**
 * Returns the more readable content color (white or near black) for a background color.
 */
export const getOnColor = (background: string, light = '#FFFFFF', dark = '#1C1B1F'): string =>
  contrastRatio(background, light) >= contrastRatio(background, dark) ? light : dark;

export const clampValue = clamp;
