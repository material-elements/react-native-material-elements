import {
  font as baseFont,
  fontWeight as baseFontWeight,
  latterSpacing as baseLatterSpacing,
  lineHeight as baseLineHeight,
  spacing as baseSpacing,
} from '../v1/sizes';
import { ThemeDimensions } from '../theme';

export const dimensions: ThemeDimensions = {
  // iOS Dynamic Type (caption2 11, footnote 13, subhead 15, body 17, title3 20, title2 22, title1 28, largeTitle 34)
  font: {
    ...baseFont,
    'text-xxs': 11,
    'text-xs': 13,
    'text-sm': 15,
    'text-md': 17,
    'text-lg': 20,
    'text-xl': 22,
    'text-2xl': 28,
    'text-3xl': 34,
    'text-4xl': 40,
  },
  // iOS uses a 4pt grid with 8 / 16 / 20 standard margins
  spacing: {
    ...baseSpacing,
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    '2xl': 32,
    '3xl': 44,
    '4xl': 64,
    '5xl': 88,
  },
  latterSpacing: {
    ...baseLatterSpacing,
    'tracking-tighter': -0.4,
    'tracking-tight': -0.2,
    'tracking-normal': 0,
    'tracking-wide': 0.2,
    'tracking-wider': 0.4,
    'tracking-widest': 0.6,
  },
  lineHeight: {
    ...baseLineHeight,
    'leading-normal': 1.3,
    'leading-snug': 1.2,
    'leading-tight': 1.15,
  },
  fontWeight: baseFontWeight,
};
