import { AccessibilityActionEvent, ColorValue } from 'react-native';
import { IOS_DISABLED_OPACITY, IOSColors } from '../../libraries';
import { Theme } from '../../libraries/types';
import { generateElementStyles } from '../../utils';
import { RATING_SIZE, styles } from './Rating.styles';
import { RatingProps } from './Rating.types';

const MATERIAL_DISABLED_OPACITY = 0.38;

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

type RatingColorArgs = {
  isIOS: boolean;
  size?: number;
  color?: ColorValue;
  emptyColor?: ColorValue;
  iosColors: IOSColors;
  themeColors: Theme;
};

export const getRatingAppearance = ({ isIOS, size, color, emptyColor, iosColors, themeColors }: RatingColorArgs) => ({
  iconSize: size ?? (isIOS ? RATING_SIZE.ios : RATING_SIZE.material),
  filledColor: color ?? (isIOS ? iosColors.yellow : themeColors.amber[500]),
  unfilledColor: emptyColor ?? (isIOS ? iosColors.gray3 : themeColors.gray[300]),
});

type RatingContainerStyleArgs = {
  gap: number;
  disabled: boolean;
  isIOS: boolean;
  style: RatingProps['style'];
  sx: RatingProps['sx'];
};

export const getRatingContainerStyle = ({ gap, disabled, isIOS, style, sx }: RatingContainerStyleArgs) => [
  styles.container,
  { gap },
  disabled && { opacity: isIOS ? IOS_DISABLED_OPACITY : MATERIAL_DISABLED_OPACITY },
  style,
  sx && generateElementStyles(sx),
];

type RatingAccessibilityArgs = Pick<RatingProps, 'accessibilityRole' | 'accessibilityValue' | 'accessibilityState'> & {
  isInteractive: boolean;
  disabled: boolean;
  rating: number;
  count: number;
  onAccessibilityAction: (event: AccessibilityActionEvent) => void;
};

export const getRatingAccessibilityProps = ({
  accessibilityRole,
  accessibilityValue,
  accessibilityState,
  isInteractive,
  disabled,
  rating,
  count,
  onAccessibilityAction,
}: RatingAccessibilityArgs) => ({
  accessible: true,
  accessibilityRole: accessibilityRole ?? (isInteractive ? 'adjustable' : 'image'),
  accessibilityValue: accessibilityValue ?? { min: 0, max: count, now: rating, text: `${rating} out of ${count}` },
  accessibilityState: { disabled, ...accessibilityState },
  accessibilityActions: isInteractive ? [{ name: 'increment' }, { name: 'decrement' }] : undefined,
  onAccessibilityAction: isInteractive ? onAccessibilityAction : undefined,
});
