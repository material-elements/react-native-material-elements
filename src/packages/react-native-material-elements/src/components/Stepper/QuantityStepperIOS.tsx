import React from 'react';
import { TouchableOpacity, View, ViewStyle } from 'react-native';
import { useRestyle } from '../../hooks';
import { IOS_DISABLED_OPACITY, IOS_PRESSED_OPACITY, iosFont, iosFontFamily, useIOSColors } from '../../libraries';
import { getMinTouchTargetHitSlop } from '../Button/touchTarget';
import { Text } from '../Typography';
import { getButtonAccessibilityProps, QuantityStepperViewProps } from './Stepper.utils';
import { styles } from './styles';

const IOS_BUTTON_SIZE = { width: 47, height: 32 };

const getButtonStyle = (disabled: boolean, custom?: ViewStyle) => [
  styles.iosStepperButton,
  disabled && { opacity: IOS_DISABLED_OPACITY },
  custom,
];

export const QuantityStepperIOS = React.forwardRef<View, QuantityStepperViewProps>(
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
      incrementAccessibilityLabel = 'Increment',
      decrementAccessibilityLabel = 'Decrement',
      ...props
    },
    ref,
  ) => {
    const iosColors = useIOSColors();
    const { getStyleFromProps } = useRestyle(props);
    const iosHitSlop = getMinTouchTargetHitSlop(IOS_BUTTON_SIZE.width, IOS_BUTTON_SIZE.height);
    const glyphStyle = { backgroundColor: iosColors.blue };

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
            style={getButtonStyle(shouldDisableDecrement, decrementButtonStyle)}>
            {decrementIcon ?? <View style={[styles.iosHorizontalLine, glyphStyle]} />}
          </TouchableOpacity>
          <View style={[styles.iosSeparator, { backgroundColor: iosColors.separator }]} />
          <TouchableOpacity
            activeOpacity={IOS_PRESSED_OPACITY}
            onPress={onIncrement}
            disabled={shouldDisableIncrement}
            testID={onIncrementTestId}
            {...getButtonAccessibilityProps(incrementAccessibilityLabel, shouldDisableIncrement, iosHitSlop)}
            style={getButtonStyle(shouldDisableIncrement, incrementButtonStyle)}>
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
  },
);

QuantityStepperIOS.displayName = 'QuantityStepperIOS';
