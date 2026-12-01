import { Animated, I18nManager, StyleSheet, ViewStyle } from 'react-native';
import { getIOSShadow, IOS_DISABLED_OPACITY, IOSColors, useThemeSwitchConfigSelector } from '../../libraries';
import { Theme } from '../../libraries/types';
import { generateElementStyles, getVariant } from '../../utils';
import { styles } from './Switch.styles';
import { SwitchProps } from './Switch.types';
import { getIOSSwitchSizes, getSwitchSizes } from './utils';

export type SwitchThemeConfigValue = ReturnType<typeof useThemeSwitchConfigSelector>;

type ThumbRangeArgs = { isAndroidSwitch: boolean; containerWidth: number; thumbWidth: number };

export const getThumbTranslateRange = ({ isAndroidSwitch, containerWidth, thumbWidth }: ThumbRangeArgs): [number, number] => {
  // The thumb rests on the start edge, so the translation is mirrored in RTL.
  const direction = I18nManager.isRTL ? -1 : 1;
  const free = containerWidth - thumbWidth;

  return [(isAndroidSwitch ? -4 : 0) * direction || 0, (isAndroidSwitch ? free : free - 4) * direction];
};

type ThumbAnimationArgs = {
  thumbPosition: Animated.Value;
  thumbStretch: Animated.Value;
  range: [number, number];
};

export const getThumbAnimationStyle = ({ thumbPosition, thumbStretch, range }: ThumbAnimationArgs): ViewStyle => ({
  transform: [
    { translateX: thumbPosition.interpolate({ inputRange: [0, 1], outputRange: range }) },
    { scaleX: thumbStretch.interpolate({ inputRange: [0, 1], outputRange: [1, 1.1] }) },
  ],
});

type TrackColorArgs = {
  isIOS: boolean;
  iosColors: IOSColors;
  themeColors: Theme;
  themeConfig: SwitchThemeConfigValue;
};

export const getInactiveTrackColor = (
  color: string | undefined,
  { isIOS, iosColors, themeColors, themeConfig }: TrackColorArgs,
) => color ?? themeConfig?.wrapperDefaultBgColor ?? (isIOS ? iosColors.fill : themeColors.gray[300]);

export const getActiveTrackColor = (
  color: string | undefined,
  variant: SwitchProps['variant'],
  { isIOS, iosColors, themeColors, themeConfig }: TrackColorArgs,
) =>
  color ??
  themeConfig?.wrapperActiveBgColor ??
  (isIOS ? iosColors.green : (getVariant({ variant, colors: themeColors, config: themeConfig?.colors }) as string));

type ContainerStyleArgs = Pick<SwitchProps, 'size' | 'type' | 'style' | 'sx' | 'disabled'> & {
  isIOS: boolean;
  backgroundColor: Animated.AnimatedInterpolation<string | number>;
  themeConfig: SwitchThemeConfigValue;
};

export const getContainerStyle = ({ size, type, style, sx, disabled, isIOS, backgroundColor, themeConfig }: ContainerStyleArgs) =>
  StyleSheet.flatten([
    styles.switchContainer,
    getSwitchSizes({ size, type }).thumbContainerStyles,
    isIOS ? getIOSSwitchSizes(size).thumbContainerStyles : undefined,
    isIOS && disabled && { opacity: IOS_DISABLED_OPACITY },
    { backgroundColor },
    themeConfig?.style,
    style,
    sx && generateElementStyles(sx),
  ]);

type ThumbStyleArgs = Pick<SwitchProps, 'size' | 'thumbStyles'> & {
  isIOS: boolean;
  animationStyle: ViewStyle;
  themeConfig: SwitchThemeConfigValue;
};

export const getThumbStyle = ({ size, thumbStyles, isIOS, animationStyle, themeConfig }: ThumbStyleArgs) =>
  StyleSheet.flatten([
    styles.thumb,
    getSwitchSizes({ size }).thumbStyles,
    isIOS ? getIOSSwitchSizes(size).thumbStyles : undefined,
    isIOS && getIOSShadow('md'),
    animationStyle,
    themeConfig?.thumbStyles,
    thumbStyles,
  ]);
