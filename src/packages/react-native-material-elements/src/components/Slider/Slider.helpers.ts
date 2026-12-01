import { StyleSheet, ViewStyle } from 'react-native';
import { getIOSShadow, IOS_DISABLED_OPACITY, IOSColors } from '../../libraries';
import { Theme } from '../../libraries/types';
import { generateElementStyles } from '../../utils';
import { RANGE_THUMB_LABELS, SLIDER_METRICS } from './Slider.styles';
import { SliderProps } from './Slider.types';
import { formatSliderValue, getRatio } from './Slider.utils';

const MATERIAL_DISABLED_OPACITY = 0.38;

export type SliderMetrics = (typeof SLIDER_METRICS)['material'];
export type SliderBounds = { min: number; max: number };

type SliderColorsArgs = Pick<SliderProps, 'color' | 'trackColor' | 'thumbColor'> & {
  isIOS: boolean;
  iosColors: IOSColors;
  themeColors: Theme;
};

export const getSliderColors = ({ color, trackColor, thumbColor, isIOS, iosColors, themeColors }: SliderColorsArgs) => {
  const activeColor = color ?? (isIOS ? iosColors.blue : themeColors.primary[500]);
  return {
    activeColor,
    inactiveColor: trackColor ?? (isIOS ? iosColors.fill : themeColors.gray[300]),
    handleColor: thumbColor ?? (isIOS ? iosColors.white : activeColor),
  };
};

export const getPosition = (value: number, bounds: SliderBounds, usableWidth: number, metrics: SliderMetrics) =>
  getRatio(value, bounds.min, bounds.max) * usableWidth + metrics.thumb / 2;

type GeometryArgs = { values: number[]; bounds: SliderBounds; metrics: SliderMetrics; width: number };

export const getSliderGeometry = ({ values, bounds, metrics, width }: GeometryArgs) => {
  const usableWidth = Math.max(width - metrics.thumb, 0);
  const centers = values.map(item => getPosition(item, bounds, usableWidth, metrics));
  const fillStart = values.length === 2 ? centers[0] : 0;

  return { usableWidth, centers, fillStart, fillEnd: centers[centers.length - 1] };
};

type ContainerStyleArgs = Pick<SliderProps, 'style' | 'sx'> & { height: number; disabled: boolean; isIOS: boolean };

export const getSliderContainerStyle = ({ height, disabled, isIOS, style, sx }: ContainerStyleArgs) => [
  { height },
  disabled && { opacity: isIOS ? IOS_DISABLED_OPACITY : MATERIAL_DISABLED_OPACITY },
  style,
  sx && generateElementStyles(sx),
];

type SliderAccessibilityArgs = Pick<SliderProps, 'accessibilityRole' | 'accessibilityState' | 'accessibilityValue'> & {
  isRange: boolean;
  disabled: boolean;
  bounds: SliderBounds;
  value: number;
  formatValue?: SliderProps['formatValue'];
  onAction: NonNullable<SliderProps['onAccessibilityAction']>;
};

export const getSliderAccessibilityProps = ({
  isRange,
  disabled,
  bounds,
  value,
  formatValue,
  accessibilityRole,
  accessibilityState,
  accessibilityValue,
  onAction,
}: SliderAccessibilityArgs) => ({
  accessible: !isRange,
  accessibilityRole: accessibilityRole ?? (isRange ? undefined : 'adjustable'),
  accessibilityState: { disabled, ...accessibilityState },
  accessibilityValue:
    accessibilityValue ??
    (isRange ? undefined : { min: bounds.min, max: bounds.max, now: value, text: formatSliderValue(value, formatValue) }),
  accessibilityActions: isRange ? undefined : [{ name: 'increment' }, { name: 'decrement' }],
  onAccessibilityAction: isRange ? undefined : onAction,
});

type ThumbStyleArgs = {
  center: number;
  metrics: SliderMetrics;
  handleColor: SliderProps['thumbColor'];
  isActive: boolean;
  isIOS: boolean;
};

export const getThumbStyle = ({ center, metrics, handleColor, isActive, isIOS }: ThumbStyleArgs): ViewStyle => ({
  start: center - metrics.thumb / 2,
  top: (metrics.height - metrics.thumb) / 2,
  width: metrics.thumb,
  height: metrics.thumb,
  borderRadius: metrics.thumb / 2,
  backgroundColor: handleColor,
  zIndex: isActive ? 2 : 1,
  ...(isIOS && { ...getIOSShadow('md'), borderWidth: StyleSheet.hairlineWidth, borderColor: 'rgba(0,0,0,0.08)' }),
});

type ThumbAccessibilityArgs = {
  isRange: boolean;
  index: number;
  disabled: boolean;
  bounds: SliderBounds;
  value: number;
  formatValue?: SliderProps['formatValue'];
  onAction: NonNullable<SliderProps['onAccessibilityAction']>;
};

export const getThumbAccessibilityProps = ({
  isRange,
  index,
  disabled,
  bounds,
  value,
  formatValue,
  onAction,
}: ThumbAccessibilityArgs) =>
  isRange
    ? {
        accessible: true,
        accessibilityRole: 'adjustable' as const,
        accessibilityLabel: RANGE_THUMB_LABELS[index],
        accessibilityValue: { min: bounds.min, max: bounds.max, now: value, text: formatSliderValue(value, formatValue) },
        accessibilityActions: [{ name: 'increment' }, { name: 'decrement' }],
        accessibilityState: { disabled },
        onAccessibilityAction: onAction,
      }
    : { accessible: false };
