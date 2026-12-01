import React from 'react';
import { StyleSheet, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native';
import { useRestyle } from '../../hooks';
import {
  IOS_DISABLED_OPACITY,
  IOS_PRESSED_OPACITY,
  useDesign,
  useIOSColors,
  useThemeCheckBoxConfigSelector,
  useThemeColorsSelector,
} from '../../libraries';
import { getMinTouchTargetHitSlop } from '../Button/touchTarget';
import { CheckBoxProps } from './CheckBox.types';
import { getCheckBoxSize } from './CheckBox.constants';
import { CheckBoxAdornment } from './CheckBoxAdornment';
import { createCheckBoxIndicator } from './CheckBoxIndicator';

export * from './CheckBox.constants';

const getDisabledOpacity = (disabled: boolean, isIOS: boolean) => {
  if (!disabled) {
    return 1;
  }
  return isIOS ? IOS_DISABLED_OPACITY : 0.5;
};

export const CheckBox = React.forwardRef<View, CheckBoxProps>(
  (
    {
      style,
      checkBoxWrapperStyles,
      adornment,
      adornmentContainerStyles,
      variant,
      checkBoxColor,
      containerProps,
      label,
      labelContainerStyles,
      onPress,
      subLabel,
      labelStyles,
      subLabelStyles,
      checkBoxImageTestId,
      adornmentTestId,
      design,
      actionType,
      adornmentType,
      size,
      isChecked = false,
      disabled = false,
      accessibilityLabel,
      accessibilityState,
      hitSlop,
      ...props
    },
    ref,
  ) => {
    const isIOS = useDesign(design) === 'ios';
    const config = useThemeCheckBoxConfigSelector();
    const themeColors = useThemeColorsSelector();
    const iosColors = useIOSColors();
    const { getStyleFromProps } = useRestyle(props);
    const checkBoxSize = getCheckBoxSize(size, isIOS);

    const accessibilityProps = {
      accessibilityRole: 'checkbox' as const,
      accessibilityLabel: accessibilityLabel ?? label ?? subLabel,
      accessibilityState: { checked: isChecked, disabled, ...accessibilityState },
      hitSlop: hitSlop ?? getMinTouchTargetHitSlop(checkBoxSize, checkBoxSize),
    };

    const adornmentProps = {
      adornment,
      adornmentContainerStyles,
      labelContainerStyles,
      label,
      subLabel,
      labelStyles,
      subLabelStyles,
      actionType,
      adornmentType,
      onPress,
      disabled,
      design,
      testID: adornmentTestId,
    };

    const indicator = createCheckBoxIndicator({
      isIOS,
      themeColors,
      iosColors,
      isChecked,
      size,
      variant,
      color: checkBoxColor ?? config?.checkBoxColor,
      themeVariantColors: config?.colors,
      testID: checkBoxImageTestId,
    });

    return (
      <View
        ref={ref}
        style={[styles.container, getStyleFromProps(), style, { opacity: getDisabledOpacity(disabled, isIOS) }]}
        {...containerProps}>
        <CheckBoxAdornment position="start" {...adornmentProps} />
        <View style={[styles.checkboxContainer, config?.checkBoxWrapperStyles, checkBoxWrapperStyles]}>
          {isIOS ? (
            <TouchableOpacity
              activeOpacity={IOS_PRESSED_OPACITY}
              disabled={disabled}
              onPress={onPress}
              {...accessibilityProps}
              {...props}>
              {indicator}
            </TouchableOpacity>
          ) : (
            <TouchableWithoutFeedback disabled={disabled} onPress={onPress} {...accessibilityProps} {...props}>
              {indicator}
            </TouchableWithoutFeedback>
          )}
        </View>
        <CheckBoxAdornment position="end" {...adornmentProps} />
      </View>
    );
  },
);

const styles = StyleSheet.create({
  container: {
    alignSelf: 'auto',
    display: 'flex',
    flexDirection: 'row',
  },
  checkboxContainer: {
    display: 'flex',
    alignContent: 'center',
    justifyContent: 'center',
  },
});
