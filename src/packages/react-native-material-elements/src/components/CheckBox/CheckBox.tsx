import React, { useCallback, useMemo } from 'react';
import {
  ColorValue,
  GestureResponderEvent,
  Image,
  ImageSourcePropType,
  ImageStyle,
  Pressable,
  StyleSheet,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import { useRestyle, useThemedProps } from '../../hooks';
import {
  IOS_DISABLED_OPACITY,
  IOS_PRESSED_OPACITY,
  useDesign,
  useIOSColors,
  useThemeCheckBoxConfigSelector,
  useThemeColorsSelector,
} from '../../libraries';
import { getVariant, merge } from '../../utils';
import { getMinTouchTargetHitSlop } from '../Button/touchTarget';
import { Text } from '../Typography';
import { CheckBoxProps } from './CheckBox.types';

const checkBoxSmall = require('./images/check-box-small.png');
const checkBoxOutlineSmall = require('./images/check-box-outline-small.png');
const checkBoxMedium = require('./images/check-box-medium.png');
const checkBoxOutlineMedium = require('./images/check-box-outline-medium.png');

export const CHECKBOX_SMALL_SIZE = 20;
export const CHECKBOX_MEDIUM_SIZE = 30;
export const CHECKBOX_IOS_SMALL_SIZE = 20;
export const CHECKBOX_IOS_MEDIUM_SIZE = 24;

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
      actionType = 'root',
      adornmentType = 'end',
      size = 'medium',
      isChecked = false,
      disabled = false,
      accessibilityLabel,
      accessibilityState,
      hitSlop,
      ...props
    },
    ref,
  ) => {
    const resolvedDesign = useDesign(design);
    const isIOS = resolvedDesign === 'ios';
    const iosColors = useIOSColors();
    const themeColors = useThemeColorsSelector();
    const checkBoxThemeConfig = useThemeCheckBoxConfigSelector();
    const { getStyleFromProps } = useRestyle(props);

    const { adornment: themedAdornment } = useThemedProps({
      adornment,
    });

    const checkBoxColorValue = checkBoxColor ?? checkBoxThemeConfig?.checkBoxColor;

    const mergeCheckBoxAdornmentContainerStyles = useMemo(() => {
      return merge(checkBoxThemeConfig?.adornmentContainerStyles, adornmentContainerStyles);
    }, [checkBoxThemeConfig?.adornmentContainerStyles, adornmentContainerStyles]);

    const mergeCheckBoxLabelContainerStyles = useMemo(() => {
      return merge(checkBoxThemeConfig?.labelContainerStyles, labelContainerStyles);
    }, [checkBoxThemeConfig?.labelContainerStyles, labelContainerStyles]);

    const { colors: themeVariantColors } = checkBoxThemeConfig || {};

    const hasAdornment = Boolean(themedAdornment);
    const shouldRenderAdornment = adornmentType === 'start' && (hasAdornment || label || subLabel);
    const shouldRenderEndAdornment = adornmentType === 'end' && (hasAdornment || label || subLabel);

    const checkBoxSize =
      size === 'small'
        ? isIOS
          ? CHECKBOX_IOS_SMALL_SIZE
          : CHECKBOX_SMALL_SIZE
        : isIOS
        ? CHECKBOX_IOS_MEDIUM_SIZE
        : CHECKBOX_MEDIUM_SIZE;

    const accessibilityProps = {
      accessibilityRole: 'checkbox' as const,
      accessibilityLabel: accessibilityLabel ?? label ?? subLabel,
      accessibilityState: { checked: isChecked, disabled, ...accessibilityState },
      hitSlop: hitSlop ?? getMinTouchTargetHitSlop(checkBoxSize, checkBoxSize),
    };

    const displayCheckedImage = useCallback(() => {
      const isSmallCheckBox = size === 'small';

      if (isIOS) {
        const iosSize = isSmallCheckBox ? CHECKBOX_IOS_SMALL_SIZE : CHECKBOX_IOS_MEDIUM_SIZE;
        const iosColor =
          checkBoxColorValue ??
          (variant ? getVariant({ variant, colors: themeColors, config: themeVariantColors }) : iosColors.blue);
        const scale = iosSize / CHECKBOX_IOS_MEDIUM_SIZE;

        return (
          <View
            style={StyleSheet.flatten([
              styles.iosCheckBox,
              { width: iosSize, height: iosSize, borderRadius: iosSize / 2 },
              isChecked ? { backgroundColor: iosColor } : { borderWidth: 1.5, borderColor: iosColors.gray3 },
            ])}
            testID={checkBoxImageTestId}>
            {isChecked && (
              <View
                style={[
                  styles.iosCheckMark,
                  { width: 7 * scale, height: 12 * scale, borderColor: iosColors.white, marginTop: -2 * scale },
                ]}
              />
            )}
          </View>
        );
      }
      let source: ImageSourcePropType;

      if (isChecked) {
        source = isSmallCheckBox ? checkBoxSmall : checkBoxMedium;
      } else {
        source = isSmallCheckBox ? checkBoxOutlineSmall : checkBoxOutlineMedium;
      }

      const sizeStyles: ImageStyle = {
        width: isSmallCheckBox ? CHECKBOX_SMALL_SIZE : CHECKBOX_MEDIUM_SIZE,
        height: isSmallCheckBox ? CHECKBOX_SMALL_SIZE : CHECKBOX_MEDIUM_SIZE,
      };

      let tintColor: ColorValue;

      if (checkBoxColorValue && isChecked) {
        tintColor = checkBoxColorValue;
      } else if (isChecked) {
        tintColor = getVariant({ variant, colors: themeColors, config: themeVariantColors });
      } else {
        tintColor = themeColors.gray[600];
      }

      return <Image source={source} style={StyleSheet.flatten([{ tintColor }, sizeStyles])} testID={checkBoxImageTestId} />;
    }, [isChecked, variant, themeVariantColors, themeColors, checkBoxColorValue, size, checkBoxImageTestId, isIOS, iosColors]);

    const elementOnPressHandler = (event: GestureResponderEvent) => {
      if (onPress && typeof onPress === 'function' && actionType === 'root') {
        onPress(event);
      }
    };

    const renderAdornment = useCallback(() => {
      let element: React.ReactNode;
      if (hasAdornment) {
        element = themedAdornment;
      } else {
        element = (
          <React.Fragment>
            <Text
              design={resolvedDesign}
              variation={isIOS ? 'body1' : 'h4'}
              style={StyleSheet.flatten([checkBoxThemeConfig?.labelStyles, labelStyles])}>
              {label}
            </Text>
            {subLabel && (
              <Text
                design={resolvedDesign}
                variation="h5"
                color={isIOS ? iosColors.secondaryLabel : undefined}
                style={StyleSheet.flatten([checkBoxThemeConfig?.subLabelStyles, subLabelStyles])}>
                {subLabel}
              </Text>
            )}
          </React.Fragment>
        );
      }

      const elementContainerStyles = hasAdornment ? mergeCheckBoxAdornmentContainerStyles : mergeCheckBoxLabelContainerStyles;

      return (
        <View
          style={StyleSheet.flatten([styles.adornmentContainer, isIOS && styles.iosAdornmentContainer, elementContainerStyles])}>
          <Pressable
            disabled={disabled}
            onPress={elementOnPressHandler}
            style={isIOS ? ({ pressed }) => ({ opacity: pressed ? IOS_PRESSED_OPACITY : 1 }) : undefined}
            testID={adornmentTestId}>
            {element}
          </Pressable>
        </View>
      );
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [
      adornment,
      mergeCheckBoxAdornmentContainerStyles,
      label,
      mergeCheckBoxLabelContainerStyles,
      actionType,
      disabled,
      onPress,
      isChecked,
      subLabel,
      checkBoxThemeConfig?.labelStyles,
      labelStyles,
      checkBoxThemeConfig?.subLabelStyles,
      subLabelStyles,
      adornmentTestId,
      isIOS,
      iosColors,
      resolvedDesign,
    ]);

    const renderImage = useCallback(() => {
      if (isChecked) {
        return displayCheckedImage();
      }

      return displayCheckedImage();
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isChecked, variant, themeColors, checkBoxColorValue, themeVariantColors, size, isIOS, iosColors]);

    return (
      <View
        ref={ref}
        // eslint-disable-next-line react-native/no-inline-styles
        style={[styles.container, getStyleFromProps(), style, { opacity: disabled ? (isIOS ? IOS_DISABLED_OPACITY : 0.5) : 1 }]}
        {...containerProps}>
        {shouldRenderAdornment && renderAdornment()}
        <View style={[styles.checkboxContainer, checkBoxThemeConfig?.checkBoxWrapperStyles, checkBoxWrapperStyles]}>
          {isIOS ? (
            <TouchableOpacity
              activeOpacity={IOS_PRESSED_OPACITY}
              disabled={disabled}
              onPress={onPress}
              {...accessibilityProps}
              {...props}>
              {renderImage()}
            </TouchableOpacity>
          ) : (
            <TouchableWithoutFeedback disabled={disabled} onPress={onPress} {...accessibilityProps} {...props}>
              {renderImage()}
            </TouchableWithoutFeedback>
          )}
        </View>
        {shouldRenderEndAdornment && renderAdornment()}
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
  adornmentContainer: {
    flex: 1,
    display: 'flex',
    justifyContent: 'center',
    paddingHorizontal: 6,
  },
  iosAdornmentContainer: {
    paddingHorizontal: 10,
  },
  iosCheckBox: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  iosCheckMark: {
    borderRightWidth: 2,
    borderBottomWidth: 2,
    transform: [{ rotate: '45deg' }],
  },
});
