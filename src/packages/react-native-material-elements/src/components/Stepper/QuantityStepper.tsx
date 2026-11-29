import React, { useCallback } from 'react';
import { Insets, StyleSheet, TouchableOpacity, TouchableWithoutFeedback, View, ViewStyle } from 'react-native';
import { useRestyle } from '../../hooks';
import {
  IOS_DISABLED_OPACITY,
  IOS_PRESSED_OPACITY,
  iosFont,
  iosFontFamily,
  useDesign,
  useIOSColors,
  useThemeColorsSelector,
} from '../../libraries';
import { getMinTouchTargetHitSlop } from '../Button/touchTarget';
import { Text } from '../Typography';
import { QuantityStepperProps } from './Stepper.types';
import { iconStyle, styles } from './styles';

export const DEFAULT_ROUND_RADIUS = 100;
export const DEFAULT_SQUARE_RADIUS = 5;

const MATERIAL_BUTTON_SIZE = 35;
const IOS_BUTTON_SIZE = { width: 47, height: 32 };

const getButtonAccessibilityProps = (accessibilityLabel: string, disabled: boolean, hitSlop: Insets | undefined) => ({
  accessibilityRole: 'button' as const,
  accessibilityLabel,
  accessibilityState: { disabled },
  hitSlop,
});

export const QuantityStepper = React.forwardRef<View, QuantityStepperProps>(
  (
    {
      style,
      value,
      labelProps,
      labelWrapperProps,
      onIncrement,
      onDecrement,
      onIncrementTestId,
      onDecrementTestId,
      incrementButtonStyle,
      decrementButtonStyle,
      buttonType = 'round',
      disabledIncrement = false,
      disabledDecrement = false,
      maxIncrement = 10,
      minDecrement = 0,
      incrementIcon,
      decrementIcon,
      allowInfiniteIncrement = false,
      allowInfiniteDecrement = false,
      design,
      incrementAccessibilityLabel = 'Increment',
      decrementAccessibilityLabel = 'Decrement',
      ...props
    },
    ref,
  ) => {
    const themeColors = useThemeColorsSelector();
    const isIOS = useDesign(design) === 'ios';
    const iosColors = useIOSColors();
    const { getStyleFromProps } = useRestyle(props);

    const isBelowMinimum = value <= minDecrement;
    const isAboveMaximum = value >= maxIncrement;

    const shouldDisableDecrement = disabledDecrement || (isBelowMinimum && !allowInfiniteDecrement);
    const shouldDisableIncrement = disabledIncrement || (isAboveMaximum && !allowInfiniteIncrement);

    const stepperOptionsStyles = useCallback(
      (type: 'INC' | 'DEC', stepperButtonType: QuantityStepperProps['buttonType']): ViewStyle => {
        let baseStyles: ViewStyle = {
          borderColor: themeColors.gray[800],
          opacity: 1,
          borderRadius: stepperButtonType === 'round' ? DEFAULT_ROUND_RADIUS : DEFAULT_SQUARE_RADIUS,
        };

        if ((type === 'INC' && shouldDisableIncrement) || (type === 'DEC' && shouldDisableDecrement)) {
          baseStyles.opacity = 0.4;
        }

        return baseStyles;
      },
      [themeColors.gray, shouldDisableIncrement, shouldDisableDecrement],
    );

    const valueAccessibilityProps = {
      accessible: true,
      accessibilityRole: 'spinbutton' as const,
      accessibilityValue: {
        min: allowInfiniteDecrement ? undefined : minDecrement,
        max: allowInfiniteIncrement ? undefined : maxIncrement,
        now: value,
      },
    };

    if (isIOS) {
      const iosHitSlop = getMinTouchTargetHitSlop(IOS_BUTTON_SIZE.width, IOS_BUTTON_SIZE.height);
      const glyphStyle = { backgroundColor: iosColors.blue };
      const buttonStyle = (disabled: boolean, custom?: ViewStyle) => [
        styles.iosStepperButton,
        disabled && { opacity: IOS_DISABLED_OPACITY },
        custom,
      ];

      return (
        <View style={[styles.stepperContainer, styles.iosStepperContainer, getStyleFromProps(), style]} ref={ref} {...props}>
          <View style={styles.item} {...valueAccessibilityProps} {...labelWrapperProps}>
            <Text style={{ color: iosColors.label, fontSize: iosFont.body, fontFamily: iosFontFamily }} {...labelProps}>
              {value}
            </Text>
          </View>
          <View style={[styles.iosStepper, { backgroundColor: iosColors.tertiaryFill }]}>
            <TouchableOpacity
              activeOpacity={IOS_PRESSED_OPACITY}
              onPress={onDecrement}
              disabled={shouldDisableDecrement}
              testID={onDecrementTestId}
              {...getButtonAccessibilityProps(decrementAccessibilityLabel, shouldDisableDecrement, iosHitSlop)}
              style={buttonStyle(shouldDisableDecrement, decrementButtonStyle)}>
              {decrementIcon ?? <View style={[styles.iosHorizontalLine, glyphStyle]} />}
            </TouchableOpacity>
            <View style={[styles.iosSeparator, { backgroundColor: iosColors.separator }]} />
            <TouchableOpacity
              activeOpacity={IOS_PRESSED_OPACITY}
              onPress={onIncrement}
              disabled={shouldDisableIncrement}
              testID={onIncrementTestId}
              {...getButtonAccessibilityProps(incrementAccessibilityLabel, shouldDisableIncrement, iosHitSlop)}
              style={buttonStyle(shouldDisableIncrement, incrementButtonStyle)}>
              {incrementIcon ?? (
                <React.Fragment>
                  <View style={[styles.iosHorizontalLine, glyphStyle]} />
                  <View style={[styles.iosVerticalLine, glyphStyle]} />
                </React.Fragment>
              )}
            </TouchableOpacity>
          </View>
        </View>
      );
    }

    const hitSlop = getMinTouchTargetHitSlop(MATERIAL_BUTTON_SIZE, MATERIAL_BUTTON_SIZE);

    return (
      <View style={[styles.stepperContainer, getStyleFromProps(), style]} ref={ref} {...props}>
        <TouchableWithoutFeedback
          onPress={onDecrement}
          disabled={shouldDisableDecrement}
          testID={onDecrementTestId}
          {...getButtonAccessibilityProps(decrementAccessibilityLabel, shouldDisableDecrement, hitSlop)}>
          <View style={[styles.item, styles.stepperOptions, stepperOptionsStyles('DEC', buttonType), decrementButtonStyle]}>
            {decrementIcon ?? <View style={[styles.horizontalLine, iconStyle(themeColors)]} />}
          </View>
        </TouchableWithoutFeedback>
        <View style={[styles.item]} {...valueAccessibilityProps} {...labelWrapperProps}>
          <Text variation="h2" {...labelProps}>
            {value}
          </Text>
        </View>
        <TouchableWithoutFeedback
          onPress={onIncrement}
          disabled={shouldDisableIncrement}
          testID={onIncrementTestId}
          {...getButtonAccessibilityProps(incrementAccessibilityLabel, shouldDisableIncrement, hitSlop)}>
          <View
            style={StyleSheet.flatten([
              styles.item,
              styles.stepperOptions,
              stepperOptionsStyles('INC', buttonType),
              incrementButtonStyle,
            ])}>
            {incrementIcon ?? (
              <React.Fragment>
                <View style={[styles.horizontalLine, iconStyle(themeColors)]} />
                <View style={[styles.verticalLine, iconStyle(themeColors)]} />
              </React.Fragment>
            )}
          </View>
        </TouchableWithoutFeedback>
      </View>
    );
  },
);
