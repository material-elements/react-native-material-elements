import { ColorValue, StyleSheet, TextStyle, ViewStyle } from 'react-native';
import { IOSColors, IOS_DISABLED_OPACITY, iosFontFamily, iosRadius } from '../../libraries';
import { VariantTypes, getVariant } from '../../utils';
import {
  BaseButtonStyles,
  ButtonLabelStylesParams,
  ButtonSizeConfig,
  ButtonSizeVariant,
  ButtonVariations,
  ButtonVariationsType,
  GetButtonStylesProps,
} from './Button.types';
import {
  BUTTON_LABEL_LARGE_SIZE,
  BUTTON_LABEL_MEDIUM_SIZE,
  BUTTON_LABEL_SMALL_SIZE,
  BUTTON_LARGE_HEIGHT,
  BUTTON_MEDIUM_SIZE,
  BUTTON_SMALL_HEIGHT,
  IOS_BUTTON_HEIGHT,
  IOS_BUTTON_LABEL_SIZE,
} from './constants';

export const styles = StyleSheet.create({
  buttonStyles: {
    justifyContent: 'center',
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 8,
    overflow: 'hidden',
  },
  buttonLabelContainer: {
    height: '100%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
  leftLabelPadding: {
    paddingStart: 5,
    paddingEnd: 10,
  },
  rightLabelPadding: {
    paddingStart: 10,
    paddingEnd: 5,
  },
  rightAndLeftButtonPadding: {
    paddingStart: 5,
    paddingEnd: 5,
  },
  rightAndLeftButtonPaddingWithoutIcon: {
    paddingStart: 10,
    paddingEnd: 10,
  },
  iosLabelPadding: {
    paddingHorizontal: 16,
  },
  iconContainer: {
    height: '100%',
    display: 'flex',
    justifyContent: 'center',
    flexDirection: 'row',
    alignItems: 'center',
  },
  leftIconContainer: {
    paddingStart: 8,
  },
  rightIconContainer: {
    paddingEnd: 8,
  },
  buttonGroupContainer: {
    display: 'flex',
    flexDirection: 'row',
  },
  iconButton: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    alignSelf: 'auto',
    padding: 5,
    aspectRatio: 1,
    borderRadius: 100,
    overflow: 'hidden',
  },
});

export const baseStyles = (size?: ButtonSizeVariant, sizeConfig?: ButtonSizeConfig): ViewStyle => {
  let height: number;

  switch (size) {
    case 'small':
      height = sizeConfig?.small?.height ?? BUTTON_SMALL_HEIGHT;
      break;
    case 'medium':
      height = sizeConfig?.medium?.height ?? BUTTON_MEDIUM_SIZE;
      break;
    case 'large':
      height = sizeConfig?.large?.height ?? BUTTON_LARGE_HEIGHT;
      break;
    default:
      height = BUTTON_MEDIUM_SIZE;
  }

  return {
    height,
  };
};

export const getButtonStyles = ({
  themeColors,
  buttonColor,
  disabled,
  square,
  backgroundColor,
  variation = 'contained',
  size = 'large',
  sizeConfig,
}: GetButtonStylesProps): ViewStyle => {
  const isContainedVariation = variation === 'contained';
  let buttonBackgroundColor: ColorValue | undefined;

  if (backgroundColor) {
    buttonBackgroundColor = backgroundColor;
  } else if (buttonColor) {
    buttonBackgroundColor = getVariant({ variant: buttonColor, colors: themeColors });
  }

  const variations: Record<ButtonVariationsType, ViewStyle> = {
    outlined: {
      ...baseStyles(size, sizeConfig),
      backgroundColor: 'transparent',
      borderColor: themeColors.gray[400],
      borderWidth: 1,
    },
    contained: baseStyles(size, sizeConfig),
    text: {
      ...baseStyles(size, sizeConfig),
      backgroundColor: 'transparent',
    },
    roundedIconButton: styles.iconButton,
    squareIconButton: {
      ...styles.iconButton,
      borderRadius: 5,
    },
  };

  return {
    ...(buttonBackgroundColor && { backgroundColor: buttonBackgroundColor }),
    ...variations[variation],
    ...(!isContainedVariation && { borderColor: getVariant({ variant: buttonColor, colors: themeColors }) }),
    ...(disabled && { opacity: 0.7 }),
    ...(square && { borderRadius: 0 }),
  };
};

export const buttonLabelStyles = ({ size, sizeConfig }: ButtonLabelStylesParams): TextStyle => {
  let fontSize: number;

  switch (size) {
    case 'small':
      fontSize = sizeConfig?.small?.fontSize ?? BUTTON_LABEL_SMALL_SIZE;
      break;
    case 'medium':
      fontSize = sizeConfig?.medium?.fontSize ?? BUTTON_LABEL_MEDIUM_SIZE;
      break;
    case 'large':
      fontSize = sizeConfig?.large?.fontSize ?? BUTTON_LABEL_LARGE_SIZE;
      break;
    default:
      fontSize = sizeConfig?.large?.fontSize ?? BUTTON_LABEL_MEDIUM_SIZE;
      break;
  }

  return { fontSize };
};

// iOS apps use a single tint, so the primary and secondary variants both map to systemBlue.
export const getIOSVariantColor = (variant: VariantTypes | undefined, colors: IOSColors): string => {
  switch (variant) {
    case 'success':
      return colors.green;
    case 'error':
      return colors.red;
    case 'warning':
      return colors.orange;
    case 'info':
      return colors.teal;
    case 'gray':
      return colors.gray;
    case 'lightGray':
      return colors.gray5;
    default:
      return colors.blue;
  }
};

type IOSButtonStylesParams = Pick<
  GetButtonStylesProps,
  'disabled' | 'buttonColor' | 'square' | 'backgroundColor' | 'size' | 'sizeConfig'
> & {
  colors: IOSColors;
  variation?: ButtonVariationsType;
};

export const getIOSButtonLabelColor = ({
  colors,
  buttonColor,
  variation,
}: Pick<IOSButtonStylesParams, 'colors' | 'buttonColor' | 'variation'>) => {
  if (buttonColor === 'lightGray') {
    return colors.label;
  }
  return variation === 'contained' ? colors.white : getIOSVariantColor(buttonColor, colors);
};

const getIOSButtonRadius = (square: boolean | undefined, size: ButtonSizeVariant) => {
  if (square) {
    return 0;
  }
  return size === 'small' ? iosRadius.pill : iosRadius.lg;
};

export const getIOSButtonStyles = ({
  colors,
  buttonColor,
  disabled,
  square,
  backgroundColor,
  variation = 'contained',
  size = 'medium',
  sizeConfig,
}: IOSButtonStylesParams): ViewStyle => {
  const disabledStyle: ViewStyle = disabled ? { opacity: IOS_DISABLED_OPACITY } : {};

  if (variation === 'roundedIconButton' || variation === 'squareIconButton') {
    return {
      ...styles.iconButton,
      borderRadius: variation === 'squareIconButton' ? iosRadius.md : iosRadius.pill,
      ...disabledStyle,
    };
  }

  const tint = getIOSVariantColor(buttonColor, colors);
  const backgrounds = { contained: backgroundColor ?? tint, outlined: `${tint}26`, text: 'transparent' };

  return {
    height: sizeConfig?.[size]?.height ?? IOS_BUTTON_HEIGHT[size],
    backgroundColor: backgrounds[variation],
    borderRadius: getIOSButtonRadius(square, size),
    ...disabledStyle,
  };
};

export const iosButtonLabelStyles = ({
  size = 'medium',
  sizeConfig,
  variation,
}: ButtonLabelStylesParams & { variation?: ButtonVariations }): TextStyle => ({
  fontSize: sizeConfig?.[size]?.fontSize ?? IOS_BUTTON_LABEL_SIZE[size],
  fontWeight: variation === 'text' ? '400' : '600',
  fontFamily: iosFontFamily,
});

export const baseButtonStyles = ({ fullWidth }: BaseButtonStyles): ViewStyle => {
  const _styles: ViewStyle = {
    alignSelf: 'flex-start',
  };

  if (fullWidth) {
    _styles.width = '100%';
    _styles.alignSelf = 'auto';
  }

  return _styles;
};
