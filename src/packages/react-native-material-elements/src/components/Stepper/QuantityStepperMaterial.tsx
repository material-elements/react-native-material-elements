import React from 'react';
import { StyleSheet, TouchableWithoutFeedback, View } from 'react-native';
import { useRestyle } from '../../hooks';
import { useThemeColorsSelector } from '../../libraries';
import { getMinTouchTargetHitSlop } from '../Button/touchTarget';
import { Text } from '../Typography';
import { getButtonAccessibilityProps, getStepperOptionStyle, QuantityStepperViewProps } from './Stepper.utils';
import { iconStyle, styles } from './styles';

const MATERIAL_BUTTON_SIZE = 35;

export const QuantityStepperMaterial = React.forwardRef<View, QuantityStepperViewProps>(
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
      incrementIcon,
      decrementIcon,
      shouldDisableIncrement,
      shouldDisableDecrement,
      valueAccessibilityProps,
      buttonType = 'round',
      incrementAccessibilityLabel = 'Increment',
      decrementAccessibilityLabel = 'Decrement',
      ...props
    },
    ref,
  ) => {
    const themeColors = useThemeColorsSelector();
    const { getStyleFromProps } = useRestyle(props);
    const hitSlop = getMinTouchTargetHitSlop(MATERIAL_BUTTON_SIZE, MATERIAL_BUTTON_SIZE);
    const glyphStyle = iconStyle(themeColors);

    return (
      <View style={[styles.stepperContainer, getStyleFromProps(), style]} ref={ref} {...props}>
        <TouchableWithoutFeedback
          onPress={onDecrement}
          disabled={shouldDisableDecrement}
          testID={onDecrementTestId}
          {...getButtonAccessibilityProps(decrementAccessibilityLabel, shouldDisableDecrement, hitSlop)}>
          <View
            style={[
              styles.item,
              styles.stepperOptions,
              getStepperOptionStyle({ themeColors, buttonType, disabled: shouldDisableDecrement }),
              decrementButtonStyle,
            ]}>
            {decrementIcon ?? <View style={[styles.horizontalLine, glyphStyle]} />}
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
              getStepperOptionStyle({ themeColors, buttonType, disabled: shouldDisableIncrement }),
              incrementButtonStyle,
            ])}>
            {incrementIcon ?? (
              <React.Fragment>
                <View style={[styles.horizontalLine, glyphStyle]} />
                <View style={[styles.verticalLine, glyphStyle]} />
              </React.Fragment>
            )}
          </View>
        </TouchableWithoutFeedback>
      </View>
    );
  },
);

QuantityStepperMaterial.displayName = 'QuantityStepperMaterial';
