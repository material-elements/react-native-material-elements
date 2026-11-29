import {
  font as baseFont,
  fontWeight as baseFontWeight,
  latterSpacing as baseLatterSpacing,
  lineHeight as baseLineHeight,
  spacing as baseSpacing,
} from '../v1/sizes';
import { ThemeDimensions } from '../theme';

export const dimensions: ThemeDimensions = {
  font: {
    ...baseFont,
    'text-xxs': 11,
    'text-xs': 12,
    'text-sm': 14,
    'text-md': 16,
    'text-lg': 18,
    'text-xl': 20,
    'text-2xl': 24,
    'text-3xl': 30,
    'text-4xl': 36,
    'text-5xl': 48,
  },
  // 4px grid, generous whitespace
  spacing: {
    ...baseSpacing,
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
    '2xl': 32,
    '3xl': 48,
    '4xl': 64,
    '5xl': 96,
  },
  // tight headings, relaxed small text
  latterSpacing: {
    ...baseLatterSpacing,
    'tracking-tighter': -0.5,
    'tracking-tight': -0.25,
    'tracking-wide': 0.25,
    'tracking-wider': 0.5,
    'tracking-widest': 1,
  },
  lineHeight: {
    ...baseLineHeight,
    'leading-tight': 1.2,
    'leading-snug': 1.35,
    'leading-normal': 1.5,
    'leading-relaxed': 1.7,
  },
  fontWeight: {
    ...baseFontWeight,
    'font-medium': 500,
    'font-semibold': 600,
  },
};
