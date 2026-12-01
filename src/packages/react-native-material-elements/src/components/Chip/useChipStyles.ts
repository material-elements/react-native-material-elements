import { StyleProp, StyleSheet, ViewStyle } from 'react-native';
import { useMemo } from 'react';
import { iosRadius, useIOSColors, useThemeChipConfigSelector, useThemeColorsSelector } from '../../libraries';
import { generateChipStyles, generateIOSChipStyles, styles } from './Chip.style';
import { ChipProps } from './Chip.types';
import { DEFAULT_BORDER_RADIUS, SQUARE_BORDER_RADIUS } from './constants';

type ChipStylesOptions = Pick<
  ChipProps,
  | 'variant'
  | 'disabled'
  | 'color'
  | 'isActive'
  | 'backgroundColor'
  | 'activeBackgroundColor'
  | 'style'
  | 'chipWrapperContainerStyles'
> & {
  isIOS: boolean;
  square?: boolean;
};

const getChipBorderRadius = (isIOS: boolean, square?: boolean) => {
  if (isIOS) {
    return square ? iosRadius.sm : iosRadius.pill;
  }
  return square ? SQUARE_BORDER_RADIUS : DEFAULT_BORDER_RADIUS;
};

export const useChipStyles = ({
  variant,
  disabled,
  color,
  isActive,
  backgroundColor,
  activeBackgroundColor,
  style,
  chipWrapperContainerStyles,
  isIOS,
  square,
}: ChipStylesOptions) => {
  const themeColors = useThemeColorsSelector();
  const iosColors = useIOSColors();
  const config = useThemeChipConfigSelector();
  const variantConfig = variant === 'outlined' ? config?.outlined : config?.filled;
  const themeColorScheme = config?.colors;

  const chipStyles = useMemo(
    () =>
      isIOS
        ? generateIOSChipStyles({ variant, disabled, color, iosColors, isActive, backgroundColor, activeBackgroundColor })
        : generateChipStyles({
            variant,
            disabled,
            color,
            colors: themeColors,
            colorSchemeConfig: themeColorScheme,
            isActive,
            backgroundColor,
            activeBackgroundColor,
          }),
    [variant, disabled, color, themeColors, themeColorScheme, isActive, backgroundColor, activeBackgroundColor, isIOS, iosColors],
  );

  const themedStyle: StyleProp<ViewStyle> = [config?.style, variantConfig?.style, style].filter(Boolean);

  const baseButtonStyle = StyleSheet.flatten([
    isIOS ? styles.iosChip : styles.chip,
    chipStyles,
    style,
    { borderRadius: getChipBorderRadius(isIOS, square ?? config?.square) },
    themedStyle,
  ]);

  const themedWrapperStyle: StyleProp<ViewStyle> = [
    config?.chipWrapperContainerStyles,
    variantConfig?.chipWrapperContainerStyles,
    chipWrapperContainerStyles,
  ].filter(Boolean);
  const wrapperStyle = StyleSheet.flatten([styles.chipWrapper, themedWrapperStyle]);

  return { baseButtonStyle, wrapperStyle };
};
