import { ColorValue, StyleSheet, TextStyle, ViewStyle } from 'react-native';
import { IOSColors, IOS_DISABLED_OPACITY, gray, iosFont, iosFontFamily } from '../../libraries';
import { getVariant } from '../../utils';
import { getIOSVariantColor } from '../Button/Button.styles';
import { GenerateChipStylesProps, LabelStylesInterface } from './Chip.types';

export const styles = StyleSheet.create({
  chip: {
    paddingTop: 3,
    paddingBottom: 3,
    paddingStart: 7,
    paddingEnd: 7,
    alignSelf: 'flex-start',
  },
  iosChip: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    alignSelf: 'flex-start',
  },
  chipWrapper: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 6,
  },
});

export const generateChipStyles = ({
  variant,
  disabled,
  color,
  colors,
  colorSchemeConfig,
  isActive,
  backgroundColor,
  activeBackgroundColor,
}: GenerateChipStylesProps) => {
  let baseStyles: ViewStyle = {};

  if (disabled) {
    baseStyles = { ...baseStyles, opacity: 0.5 };
  }

  let currentColor: ColorValue;

  if (isActive) {
    currentColor = activeBackgroundColor ?? colors.lightBlue[400];
  } else if (backgroundColor) {
    currentColor = backgroundColor;
  } else {
    currentColor = getVariant({ variant: color, colors, config: colorSchemeConfig });
  }

  if (variant === 'outlined') {
    baseStyles = {
      ...baseStyles,
      borderWidth: 1,
      borderColor: currentColor,
    };
  } else {
    baseStyles.backgroundColor = currentColor;
  }

  return baseStyles;
};

const LIGHT_LABEL_COLORS: Array<LabelStylesInterface['color']> = ['secondary', 'error', 'success', 'info', 'primary', 'gray'];
const UNSYNCED_LABEL_COLORS: Array<LabelStylesInterface['color']> = ['warning', 'lightGray', 'gray'];

const getDefaultLabelColor = ({ color, colors }: Pick<LabelStylesInterface, 'color' | 'colors'>): ColorValue => {
  if (LIGHT_LABEL_COLORS.includes(color)) {
    return gray[50];
  }
  if (color === 'lightGray') {
    return colors.gray[800];
  }
  return color === 'warning' ? gray[800] : colors.gray[50];
};

export const labelStyles = ({
  isOutlinedVariant,
  labelColor,
  color,
  colors,
  syncBorderAndLabelColor,
  colorSchemeConfig,
  isActive,
  activeLabelColor,
}: LabelStylesInterface): TextStyle => {
  const textColor = isActive ? activeLabelColor ?? gray[50] : getDefaultLabelColor({ color, colors });
  let resolvedColor: ColorValue;

  if (syncBorderAndLabelColor && !UNSYNCED_LABEL_COLORS.includes(color)) {
    resolvedColor = getVariant({ variant: color, colors, config: colorSchemeConfig, systemColorItem: '900' });
  } else if (labelColor) {
    resolvedColor = labelColor;
  } else {
    resolvedColor = activeLabelColor ?? (isOutlinedVariant ? colors.gray[900] : textColor);
  }

  return {
    color: resolvedColor,
    fontWeight: '500',
    fontSize: 12,
  };
};

type IOSChipParams = Pick<
  GenerateChipStylesProps,
  'variant' | 'disabled' | 'color' | 'isActive' | 'backgroundColor' | 'activeBackgroundColor'
> &
  Pick<LabelStylesInterface, 'labelColor' | 'activeLabelColor'> & { iosColors: IOSColors };

export const generateIOSChipStyles = ({
  variant,
  disabled,
  color,
  iosColors,
  isActive,
  backgroundColor,
  activeBackgroundColor,
}: IOSChipParams): ViewStyle => {
  const tint = getIOSVariantColor(color, iosColors);
  let baseStyles: ViewStyle = { backgroundColor: backgroundColor ?? `${tint}26` };

  if (variant === 'outlined') {
    baseStyles = { backgroundColor: backgroundColor ?? 'transparent', borderWidth: 1, borderColor: tint };
  }

  if (isActive) {
    baseStyles.backgroundColor = activeBackgroundColor ?? tint;
    baseStyles.borderColor = activeBackgroundColor ?? tint;
  }

  return disabled ? { ...baseStyles, opacity: IOS_DISABLED_OPACITY } : baseStyles;
};

export const iosLabelStyles = ({ color, iosColors, labelColor, isActive, activeLabelColor }: IOSChipParams): TextStyle => ({
  color: isActive ? activeLabelColor ?? iosColors.white : labelColor ?? getIOSVariantColor(color, iosColors),
  fontSize: iosFont.subhead,
  fontWeight: '500',
  fontFamily: iosFontFamily,
});
