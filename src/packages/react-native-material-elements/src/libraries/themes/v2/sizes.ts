import {
  font as baseFont,
  fontWeight as baseFontWeight,
  latterSpacing as baseLatterSpacing,
  lineHeight as baseLineHeight,
  spacing as baseSpacing,
} from '../v1/sizes';
import { ThemeDimensions } from '../theme';

export const dimensions: ThemeDimensions = {
  // Material 3 type scale
  font: {
    ...baseFont,
    'text-xxs': 11,
    'text-xs': 12,
    'text-sm': 14,
    'text-md': 16,
    'text-lg': 22,
    'text-xl': 24,
    'text-2xl': 28,
    'text-3xl': 32,
    'text-4xl': 36,
    'text-5xl': 45,
    'text-6xl': 57,
  },
  // 4dp grid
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
    '5xl': 80,
    '6xl': 96,
  },
  latterSpacing: {
    ...baseLatterSpacing,
    'tracking-tight': 0,
    'tracking-normal': 0.1,
    'tracking-wide': 0.25,
    'tracking-wider': 0.4,
    'tracking-widest': 0.5,
  },
  lineHeight: baseLineHeight,
  fontWeight: baseFontWeight,
};
