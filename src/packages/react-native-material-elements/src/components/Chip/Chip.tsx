import React, { useCallback, useMemo } from 'react';
import { StyleProp, StyleSheet, TouchableOpacity, View, ViewStyle } from 'react-native';
import { useThemedProps } from '../../hooks';
import { iosRadius, useDesign, useIOSColors, useThemeChipConfigSelector, useThemeColorsSelector } from '../../libraries';
import { Box } from '../Box';
import { BaseButton } from '../Button/BaseButton';
import { Text } from '../Typography';
import { generateChipStyles, generateIOSChipStyles, iosLabelStyles, labelStyles, styles } from './Chip.style';
import { ChipProps } from './Chip.types';
import { DEFAULT_BORDER_RADIUS, SQUARE_BORDER_RADIUS } from './constants';

export const Chip = React.forwardRef<View, ChipProps>(
  (
    {
      label,
      disabled,
      style,
      chipWrapperContainerStyles,
      labelColor,
      startIcon,
      endIcon,
      startIconProps,
      endIconProps,
      children,
      activeLabelColor,
      backgroundColor,
      activeBackgroundColor,
      isActive = false,
      variant = 'filled',
      color = 'primary',
      square,
      syncBorderAndLabelColor = false,
      labelStyles: chipLabelStyles,
      design,
      accessibilityLabel,
      accessibilityState,
      ...props
    },
    ref,
  ) => {
    const themeColors = useThemeColorsSelector();
    const isIOS = useDesign(design) === 'ios';
    const iosColors = useIOSColors();
    const isOutlinedVariant = variant === 'outlined';
    const hasIcon = Boolean(startIcon) || Boolean(endIcon);
    const chipThemeConfig = useThemeChipConfigSelector();

    const { startIcon: startThemedIcon, endIcon: endThemedIcon } = useThemedProps({
      startIcon,
      endIcon,
    });

    const isOutlinedChip = variant === 'outlined';

    const { style: outlinedChipStyles, chipWrapperContainerStyles: outlinedChipChipWrapperContainerStyles } =
      chipThemeConfig?.outlined || {};
    const { style: fieldChipStyles, chipWrapperContainerStyles: fieldChipChipWrapperContainerStyles } =
      chipThemeConfig?.filled || {};
    const { colors: themeColorScheme } = chipThemeConfig || {};

    const chipLabelColor = labelColor ?? chipThemeConfig?.labelColor;

    const computeChipStyles = (): StyleProp<ViewStyle> => {
      return [chipThemeConfig?.style, isOutlinedChip ? outlinedChipStyles : fieldChipStyles, style].filter(Boolean);
    };

    const generateChipWrapperContainerStyles = (): StyleProp<ViewStyle> => {
      return [
        chipThemeConfig?.chipWrapperContainerStyles,
        isOutlinedChip ? outlinedChipChipWrapperContainerStyles : fieldChipChipWrapperContainerStyles,
        chipWrapperContainerStyles,
      ].filter(Boolean);
    };

    const chipSquareHandler = () => {
      return square ?? chipThemeConfig?.square;
    };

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
      [
        variant,
        disabled,
        color,
        themeColors,
        themeColorScheme,
        isActive,
        backgroundColor,
        activeBackgroundColor,
        isIOS,
        iosColors,
      ],
    );

    const renderLabel = useCallback(() => {
      return (
        <Text
          style={[
            isIOS
              ? iosLabelStyles({ color, iosColors, labelColor: chipLabelColor, isActive, activeLabelColor })
              : labelStyles({
                  isOutlinedVariant,
                  colors: themeColors,
                  labelColor: chipLabelColor,
                  color,
                  syncBorderAndLabelColor,
                  colorSchemeConfig: themeColorScheme,
                  isActive,
                  activeLabelColor,
                }),
            chipLabelStyles,
          ]}
          variation="h4"
          testID="chip-label-test-id">
          {label}
        </Text>
      );
    }, [
      themeColors,
      label,
      isOutlinedVariant,
      chipLabelColor,
      color,
      themeColorScheme,
      syncBorderAndLabelColor,
      isActive,
      activeLabelColor,
      chipLabelStyles,
      isIOS,
      iosColors,
    ]);

    const chipAccessibilityProps = {
      accessibilityLabel: accessibilityLabel ?? label,
      accessibilityState: { selected: isActive, disabled: !!disabled, ...accessibilityState },
    };

    const getChipBorderRadius = () => {
      if (isIOS) {
        return chipSquareHandler() ? iosRadius.sm : iosRadius.pill;
      }
      return chipSquareHandler() ? SQUARE_BORDER_RADIUS : DEFAULT_BORDER_RADIUS;
    };

    const getChipBaseButtonStyles = () =>
      StyleSheet.flatten([
        isIOS ? styles.iosChip : styles.chip,
        chipStyles,
        style,
        { borderRadius: getChipBorderRadius() },
        computeChipStyles(),
      ]);

    if (hasIcon && !children) {
      return (
        <BaseButton
          disabled={disabled}
          disableRipple={true}
          design={design}
          scaleAnimationValue={0.98}
          style={getChipBaseButtonStyles()}
          ref={ref}
          componentWrapperProps={{
            pointerEvents: 'auto',
          }}
          {...chipAccessibilityProps}
          {...props}>
          <Box style={StyleSheet.flatten([styles.chipWrapper, generateChipWrapperContainerStyles()])}>
            {startThemedIcon && (
              <TouchableOpacity activeOpacity={1} {...startIconProps}>
                {startThemedIcon}
              </TouchableOpacity>
            )}
            {label && renderLabel()}
            {endThemedIcon && (
              <TouchableOpacity activeOpacity={1} {...endIconProps}>
                {endThemedIcon}
              </TouchableOpacity>
            )}
          </Box>
        </BaseButton>
      );
    }

    return (
      <BaseButton
        disabled={disabled}
        disableRipple={true}
        design={design}
        scaleAnimationValue={0.98}
        style={getChipBaseButtonStyles()}
        ref={ref}
        {...chipAccessibilityProps}
        {...props}>
        <Box style={StyleSheet.flatten([styles.chipWrapper, generateChipWrapperContainerStyles()])}>
          {children ?? renderLabel()}
        </Box>
      </BaseButton>
    );
  },
);

Chip.displayName = 'Chip';
