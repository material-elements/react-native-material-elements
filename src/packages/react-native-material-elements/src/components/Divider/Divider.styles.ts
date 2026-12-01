import { ColorValue, StyleSheet, ViewStyle } from 'react-native';
import { DividerLineStyles, DividerRootContainerStyles } from './Divider';
import { gray } from '../../libraries';
import { getVariant } from '../../utils';

export const styles = StyleSheet.create({
  rootContainer: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
  },
  line: {
    borderWidth: 0.5,
  },
});

const LINE_FLEX = {
  center: { start: 1, end: 1 },
  left: { start: 0.2, end: 0.8 },
  right: { start: 0.8, end: 0.2 },
} as const;

const getLineColor = ({
  colors,
  mode,
  borderColor,
  color,
  themeColorSchemeConfig,
  iosColors,
}: Pick<DividerLineStyles, 'colors' | 'mode' | 'borderColor' | 'color' | 'themeColorSchemeConfig' | 'iosColors'>): ColorValue => {
  if (borderColor) {
    return borderColor;
  }
  if (color) {
    return getVariant({ colors, variant: color, config: themeColorSchemeConfig });
  }
  if (iosColors) {
    return iosColors.separator;
  }
  return mode === 'light' ? gray[400] : gray[700];
};

export const dividerLineStyles = ({ textAlign, lineType, ...colorArgs }: DividerLineStyles) => {
  const baseStyles: ViewStyle = {
    borderColor: getLineColor(colorArgs),
    borderStartWidth: 0,
    borderEndWidth: 0,
  };
  const flex = textAlign && LINE_FLEX[textAlign]?.[lineType === 'start' ? 'start' : 'end'];

  if (flex !== undefined) {
    baseStyles.flex = flex;
  }

  return baseStyles;
};

type SpacingKey = 'paddingVertical' | 'paddingHorizontal' | 'paddingTop' | 'paddingStart' | 'paddingBottom' | 'paddingEnd';

const ROOT_SPACING: Record<string, { vertical: SpacingKey; horizontal: SpacingKey }> = {
  middle: { vertical: 'paddingVertical', horizontal: 'paddingHorizontal' },
  startSpacing: { vertical: 'paddingTop', horizontal: 'paddingStart' },
  endSpacing: { vertical: 'paddingBottom', horizontal: 'paddingEnd' },
};

export const dividerRootContainerStyles = ({
  spacing,
  variant,
  orientation,
  gap,
  hasChild,
  variantSpacing,
}: DividerRootContainerStyles): ViewStyle => {
  const isVertical = orientation === 'vertical';

  const defaultStyles: ViewStyle = isVertical
    ? {
        paddingHorizontal: 2,
        alignSelf: 'auto',
        flexDirection: 'column',
      }
    : { paddingVertical: 2 };

  const baseStyles: ViewStyle = { ...defaultStyles, gap: gap || hasChild ? 10 : 0 };
  const spacingKeys = variant && ROOT_SPACING[variant];

  if (spacingKeys) {
    baseStyles[spacingKeys[isVertical ? 'vertical' : 'horizontal']] = variantSpacing ?? spacing.lg;
  }

  return baseStyles;
};

export const dividerIOSLineStyles = (orientation: 'vertical' | 'horizontal'): ViewStyle =>
  orientation === 'vertical'
    ? { borderWidth: 0, borderStartWidth: StyleSheet.hairlineWidth }
    : { borderWidth: 0, borderTopWidth: StyleSheet.hairlineWidth };
