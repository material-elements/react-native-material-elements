import React from 'react';
import { ColorValue, StyleProp, TextStyle, ViewStyle } from 'react-native';
import { gray, IOSColors, useThemeButtonConfigSelector } from '../../libraries';
import { Theme } from '../../libraries/types';
import { getVariant } from '../../utils';
import { buttonLabelStyles, getIOSButtonLabelColor, iosButtonLabelStyles, styles } from './Button.styles';
import { ButtonProps } from './Button.types';

export type ButtonThemeConfigValue = NonNullable<ReturnType<typeof useThemeButtonConfigSelector>>;

export const EMPTY_BUTTON_THEME_CONFIG: ButtonThemeConfigValue = {};

export const BUTTON_DEFAULTS = {
  disableScaleAnimation: false,
  scaleAnimationValue: 0.99,
  loadingIndicatorVariant: 'gray',
  switchSpinnerMode: false,
  loadingIndicatorSize: 'small',
  size: 'medium',
  buttonColor: 'primary',
  variation: 'contained',
  loaderTestId: 'button-loader',
  square: false,
  overrideRootSquareConfig: false,
} as const;

type DefaultedKeys = keyof typeof BUTTON_DEFAULTS;

export type ResolvedButtonProps = Omit<ButtonProps, DefaultedKeys | 'ref'> & Required<Pick<ButtonProps, DefaultedKeys>>;

export const resolveButtonProps = (props: ButtonProps): ResolvedButtonProps => {
  const resolved: Record<string, unknown> = { ...props };
  Object.entries(BUTTON_DEFAULTS).forEach(([key, defaultValue]) => {
    resolved[key] ??= defaultValue;
  });
  return resolved as ResolvedButtonProps;
};

interface IconFlags {
  startIcon: unknown;
  endIcon: unknown;
  isIOS: boolean;
}

export const getButtonSpacing = ({ startIcon, endIcon, isIOS }: IconFlags): StyleProp<ViewStyle> => {
  if (startIcon && endIcon) {
    return styles.rightAndLeftButtonPadding;
  }
  if (startIcon) {
    return styles.leftLabelPadding;
  }
  if (endIcon) {
    return styles.rightLabelPadding;
  }
  return isIOS ? styles.iosLabelPadding : styles.rightAndLeftButtonPaddingWithoutIcon;
};

interface LabelStyleParams extends IconFlags {
  config: ButtonThemeConfigValue;
  variation: ButtonProps['variation'] & string;
  size: ButtonProps['size'];
  sizeConfig: ButtonProps['sizeConfig'];
  labelStyles?: TextStyle;
}

export const getButtonLabelStyle = ({
  config,
  variation,
  size,
  sizeConfig,
  isIOS,
  startIcon,
  endIcon,
  labelStyles,
}: LabelStyleParams): StyleProp<TextStyle> => {
  const resolvedSizeConfig = config.sizeConfig ?? sizeConfig;

  return [
    config.labelStyles,
    config[variation]?.labelStyles,
    isIOS
      ? iosButtonLabelStyles({ size, sizeConfig: resolvedSizeConfig, variation })
      : buttonLabelStyles({ size, sizeConfig: resolvedSizeConfig }),
    getButtonSpacing({ startIcon, endIcon, isIOS }),
    labelStyles,
  ].filter(Boolean);
};

export const getButtonContainerStyle = (
  config: ButtonThemeConfigValue,
  variation: ButtonProps['variation'] & string,
  style: ButtonProps['style'],
): StyleProp<ViewStyle> => [config.style, config[variation]?.style, style].filter(Boolean);

interface ColorParams {
  buttonColor: NonNullable<ButtonProps['buttonColor']>;
  variation: ButtonProps['variation'] & string;
  themeColors: Theme;
  iosColors: IOSColors;
  isIOS: boolean;
}

const getContainedLabelColor = (buttonColor: ColorParams['buttonColor'], themeColors: Theme) => {
  if (buttonColor === 'lightGray') {
    return themeColors.gray[900];
  }
  return buttonColor === 'warning' ? gray[900] : gray[50];
};

const getThemedLabelColor = ({ buttonColor, variation, themeColors }: ColorParams) => {
  if (variation === 'contained') {
    return getContainedLabelColor(buttonColor, themeColors);
  }
  const isGray = buttonColor === 'gray' || buttonColor === 'lightGray';
  return variation === 'outlined' && isGray ? themeColors.gray[900] : getVariant({ variant: buttonColor, colors: themeColors });
};

export const getButtonTextColor = (
  params: ColorParams & { labelColor?: ColorValue; config: ButtonThemeConfigValue },
): ColorValue => {
  const { labelColor, config, isIOS, iosColors, buttonColor, variation } = params;

  if (labelColor) {
    return labelColor;
  }
  if (config.labelColor) {
    return config.labelColor;
  }
  if (isIOS) {
    return getIOSButtonLabelColor({ colors: iosColors, buttonColor, variation });
  }
  return getThemedLabelColor(params);
};

export const getLoadingIndicatorColor = (params: ColorParams & { loadingIndicatorColor?: ColorValue }) => {
  const { loadingIndicatorColor, isIOS, iosColors, buttonColor, variation, themeColors } = params;

  if (isIOS) {
    return loadingIndicatorColor ?? getIOSButtonLabelColor({ colors: iosColors, buttonColor, variation });
  }
  if (variation !== 'contained') {
    return loadingIndicatorColor;
  }
  if (buttonColor === 'lightGray') {
    return themeColors.gray[900];
  }
  return buttonColor === 'warning' ? gray[900] : loadingIndicatorColor;
};

export const getButtonAccessibilityLabel = (
  accessibilityLabel: string | undefined,
  label: string | undefined,
  children: React.ReactNode,
) => {
  if (typeof label === 'string') {
    return accessibilityLabel ?? label;
  }
  return accessibilityLabel ?? (typeof children === 'string' ? children : undefined);
};
