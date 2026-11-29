import { Platform, ViewStyle } from 'react-native';

/**
 * Visual language used by the components.
 * `material` is the default look, `ios` renders Apple HIG styled components on every platform.
 */
export type Design = 'material' | 'ios';

export const DEFAULT_DESIGN: Design = 'material';

export type IOSColors = {
  blue: string;
  green: string;
  red: string;
  orange: string;
  yellow: string;
  indigo: string;
  purple: string;
  pink: string;
  teal: string;
  gray: string;
  gray2: string;
  gray3: string;
  gray4: string;
  gray5: string;
  gray6: string;
  label: string;
  secondaryLabel: string;
  tertiaryLabel: string;
  placeholder: string;
  separator: string;
  fill: string;
  secondaryFill: string;
  tertiaryFill: string;
  background: string;
  secondaryBackground: string;
  groupedBackground: string;
  elevatedBackground: string;
  overlay: string;
  white: string;
  black: string;
};

const lightColors: IOSColors = {
  blue: '#007AFF',
  green: '#34C759',
  red: '#FF3B30',
  orange: '#FF9500',
  yellow: '#FFCC00',
  indigo: '#5856D6',
  purple: '#AF52DE',
  pink: '#FF2D55',
  teal: '#5AC8FA',
  gray: '#8E8E93',
  gray2: '#AEAEB2',
  gray3: '#C7C7CC',
  gray4: '#D1D1D6',
  gray5: '#E5E5EA',
  gray6: '#F2F2F7',
  label: '#000000',
  secondaryLabel: 'rgba(60,60,67,0.6)',
  tertiaryLabel: 'rgba(60,60,67,0.3)',
  placeholder: 'rgba(60,60,67,0.3)',
  separator: 'rgba(60,60,67,0.29)',
  fill: 'rgba(120,120,128,0.2)',
  secondaryFill: 'rgba(120,120,128,0.16)',
  tertiaryFill: 'rgba(118,118,128,0.12)',
  background: '#FFFFFF',
  secondaryBackground: '#F2F2F7',
  groupedBackground: '#F2F2F7',
  elevatedBackground: '#FFFFFF',
  overlay: 'rgba(0,0,0,0.4)',
  white: '#FFFFFF',
  black: '#000000',
};

const darkColors: IOSColors = {
  blue: '#0A84FF',
  green: '#30D158',
  red: '#FF453A',
  orange: '#FF9F0A',
  yellow: '#FFD60A',
  indigo: '#5E5CE6',
  purple: '#BF5AF2',
  pink: '#FF375F',
  teal: '#64D2FF',
  gray: '#8E8E93',
  gray2: '#636366',
  gray3: '#48484A',
  gray4: '#3A3A3C',
  gray5: '#2C2C2E',
  gray6: '#1C1C1E',
  label: '#FFFFFF',
  secondaryLabel: 'rgba(235,235,245,0.6)',
  tertiaryLabel: 'rgba(235,235,245,0.3)',
  placeholder: 'rgba(235,235,245,0.3)',
  separator: 'rgba(84,84,88,0.6)',
  fill: 'rgba(120,120,128,0.36)',
  secondaryFill: 'rgba(120,120,128,0.32)',
  tertiaryFill: 'rgba(118,118,128,0.24)',
  background: '#000000',
  secondaryBackground: '#1C1C1E',
  groupedBackground: '#000000',
  elevatedBackground: '#1C1C1E',
  overlay: 'rgba(0,0,0,0.6)',
  white: '#FFFFFF',
  black: '#000000',
};

export const getIOSColors = (isDark: boolean): IOSColors => (isDark ? darkColors : lightColors);

export const iosRadius = {
  xs: 4,
  sm: 8,
  md: 10,
  lg: 14,
  xl: 20,
  pill: 999,
};

export const iosFont = {
  largeTitle: 34,
  title1: 28,
  title2: 22,
  title3: 20,
  headline: 17,
  body: 17,
  callout: 16,
  subhead: 15,
  footnote: 13,
  caption1: 12,
  caption2: 11,
};

export const iosFontFamily = Platform.select({ ios: 'System', default: undefined });

/** Opacity applied to a pressed control, replaces the Material ripple. */
export const IOS_PRESSED_OPACITY = 0.3;
/** Opacity applied to a disabled control. */
export const IOS_DISABLED_OPACITY = 0.4;

export type IOSShadowLevel = 'none' | 'sm' | 'md' | 'lg';

const shadows: Record<IOSShadowLevel, { opacity: number; radius: number; y: number }> = {
  none: { opacity: 0, radius: 0, y: 0 },
  sm: { opacity: 0.08, radius: 3, y: 1 },
  md: { opacity: 0.12, radius: 8, y: 3 },
  lg: { opacity: 0.2, radius: 20, y: 10 },
};

/**
 * iOS style soft shadow. Android `elevation` is always reset so that no Material drop shadow is drawn,
 * `boxShadow` is used to reproduce the iOS shadow on Android (New Architecture).
 */
export const getIOSShadow = (level: IOSShadowLevel = 'sm'): ViewStyle => {
  const { opacity, radius, y } = shadows[level];
  const style: ViewStyle = {
    shadowColor: '#000000',
    shadowOpacity: opacity,
    shadowRadius: radius,
    shadowOffset: { width: 0, height: y },
    elevation: 0,
  };

  if (Platform.OS === 'android' && opacity > 0) {
    style.boxShadow = `0 ${y}px ${radius}px rgba(0,0,0,${opacity})`;
  }

  return style;
};
