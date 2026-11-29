import {
  font as baseFont,
  fontWeight as baseFontWeight,
  latterSpacing as baseLatterSpacing,
  lineHeight as baseLineHeight,
  spacing as baseSpacing,
} from '../v1/sizes';
import { ThemeDimensions } from '../theme';

export const dimensions: ThemeDimensions = {
  // Larger text, none below 12
  font: {
    ...baseFont,
    'text-xxs': 12,
    'text-xs': 14,
    'text-sm': 16,
    'text-md': 18,
    'text-lg': 22,
    'text-xl': 24,
    'text-2xl': 28,
    'text-3xl': 34,
    'text-4xl': 40,
    'text-5xl': 52,
  },
  // Roomier layout, 8px steps for comfortable touch targets
  spacing: {
    ...baseSpacing,
    xs: 4,
    sm: 8,
    md: 12,
    lg: 20,
    xl: 32,
    '2xl': 44,
    '3xl': 64,
    '4xl': 88,
    '5xl': 112,
  },
  latterSpacing: {
    ...baseLatterSpacing,
    'tracking-tighter': 0,
    'tracking-tight': 0,
    'tracking-normal': 0.2,
    'tracking-wide': 0.4,
    'tracking-wider': 0.6,
    'tracking-widest': 1,
  },
  lineHeight: {
    ...baseLineHeight,
    'leading-tight': 1.35,
    'leading-snug': 1.5,
    'leading-normal': 1.6,
    'leading-relaxed': 1.8,
  },
  // Heavier weights keep thin strokes legible
  fontWeight: {
    ...baseFontWeight,
    'font-thin': 400,
    'font-extraLight': 400,
    'font-light': 400,
    'font-normal': 500,
    'font-medium': 600,
    'font-semibold': 700,
  },
};
