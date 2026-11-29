import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Animated,
  ColorValue,
  Easing,
  LayoutChangeEvent,
  LayoutRectangle,
  NativeSyntheticEvent,
  Pressable,
  StyleProp,
  StyleSheet,
  TextInput,
  TextInputFocusEventData,
  View,
  ViewStyle,
} from 'react-native';
import { useReducedMotion, useThemedProps } from '../../hooks';
import { IOS_PRESSED_OPACITY, iosRadius, useDesign, useIOSColors, useThemeTextFieldConfigSelector } from '../../libraries';
import { generateElementStyles } from '../../utils';
import { Box } from '../Box';
import { BaseInput } from './BaseInput';
import {
  INPUT_DEFAULT_BORDER_RADIUS,
  LABELED_ANIMATION_DURATION,
  PLACEHOLDER_FILED_INPUT_LEFT_POSITION,
  PLACEHOLDER_OUTLINE_LEFT_POSITION,
  TRANSLATE_Y_ANIMATED_DEFAULT_POSITION,
} from './constants';
import { TextFieldProps } from './Input.types';
import { InputLabel } from './InputLabel';
import { Outline } from './InputOutline';
import { textInputStyles as textInputStylesUtil } from './TextField.style';
import TextFieldEndAdornment from './TextFieldEndAdornment';

export const TextField = React.forwardRef<View, TextFieldProps>(
  (
    {
      value,
      style,
      sx,
      error,
      activeColor,
      errorColor,
      inputLabelProps,
      startAdornment,
      startAdornmentContainerProps,
      endAdornment,
      endAdornmentContainerProps,
      inputStyles,
      outlineContainerTestId,
      outlineProps,
      isFocused: inputIsFocused,
      onFocus: onTextInputFocusHandler,
      onBlur: onTextInputBlurHandler,
      onLayout: onTextInputLayoutHandler,
      loadingIndicatorProps,
      placeholder,
      multiline,
      animatedDuration = LABELED_ANIMATION_DURATION,
      overrideRootAnimationDuration = false,
      hideLabel = false,
      overrideRootHideLabel = false,
      square,
      height,
      editable = true,
      variant = 'outlined',
      ignoreOpacityOnNonEditable = false,
      overrideRootIgnoreOpacity = false,
      showLoadingIndicatorWhenFocused = false,
      loading = false,
      borderRadius,
      design,
      clearButtonMode,
      onChangeText,
      ...props
    },
    ref,
  ) => {
    const resolvedDesign = useDesign(design);
    const isIOS = resolvedDesign === 'ios';
    const reducedMotion = useReducedMotion();
    const iosColors = useIOSColors();
    const inputRef = useRef<TextInput>(null);
    const [uncontrolledText, setUncontrolledText] = useState<string>(props.defaultValue ?? '');
    const isOutlined = variant === 'outlined';
    const inputLabelAnimatedValue = useRef(new Animated.Value(0)).current;
    const [textInputLayoutRectangle, setTextInputLayoutRectangle] = useState<LayoutRectangle>();
    const [isFocused, setIsFocused] = useState<boolean>(false);

    const { startAdornment: startThemedAdornment, endAdornment: endThemedAdornment } = useThemedProps({
      startAdornment,
      endAdornment,
    });

    const textFieldThemeConfig = useThemeTextFieldConfigSelector();
    const {
      activeColor: textFieldOutlinedActiveColor,
      errorColor: textFieldOutlinedErrorColor,
      inputStyles: textFieldOutlinedInputStyles,
      style: textFieldOutlinedStyle,
      height: textFieldOutlinedHeight,
    } = textFieldThemeConfig?.outlined || {};
    const {
      activeColor: textFieldFieldActiveColor,
      errorColor: textFieldFieldErrorColor,
      inputStyles: textFieldFieldInputStyles,
      style: textFieldFieldStyle,
      height: textFieldFieldHeight,
    } = textFieldThemeConfig?.filled || {};

    const placeHolderLeftPos = isOutlined ? PLACEHOLDER_OUTLINE_LEFT_POSITION : PLACEHOLDER_FILED_INPUT_LEFT_POSITION;
    const shouldApplySquareShape = square ?? textFieldThemeConfig?.square ?? false;

    const getTextFiledHeight = () => {
      if (height) {
        return height;
      } else if (isOutlined && textFieldOutlinedHeight) {
        return textFieldOutlinedHeight;
      } else if (!isOutlined && textFieldFieldHeight) {
        return textFieldFieldHeight;
      }
      return textFieldThemeConfig?.height;
    };

    const getTextFieldActiveColor = (): ColorValue | undefined => {
      if (activeColor) {
        return activeColor;
      } else if (textFieldThemeConfig?.activeColor) {
        return textFieldThemeConfig.activeColor;
      } else if (isOutlined && textFieldOutlinedActiveColor) {
        return textFieldOutlinedActiveColor;
      } else if (!isOutlined && textFieldFieldActiveColor) {
        return textFieldFieldActiveColor;
      }
      return undefined;
    };

    const getTextFieldErrorColor = (): ColorValue | undefined => {
      if (errorColor) {
        return errorColor;
      } else if (textFieldThemeConfig?.errorColor) {
        return textFieldThemeConfig.errorColor;
      } else if (isOutlined && textFieldOutlinedErrorColor) {
        return textFieldOutlinedErrorColor;
      } else if (!isOutlined && textFieldFieldErrorColor) {
        return textFieldFieldErrorColor;
      }
      return undefined;
    };

    const generateOutlineStyles = (): StyleProp<ViewStyle> => {
      const styles: StyleProp<ViewStyle> = [
        textFieldThemeConfig?.style,
        isOutlined ? textFieldOutlinedStyle : textFieldFieldStyle,
        style,
      ].filter(Boolean);
      return styles;
    };

    const generateInputStyles = (): StyleProp<ViewStyle> => {
      const styles: StyleProp<ViewStyle> = [
        textFieldThemeConfig?.inputStyles,
        isOutlined ? textFieldOutlinedInputStyles : textFieldFieldInputStyles,
        inputStyles,
      ].filter(Boolean);

      return styles;
    };

    const textFieldAnimationDuration = () => {
      if (reducedMotion) {
        return 0;
      }
      if (overrideRootAnimationDuration) {
        return animatedDuration;
      }
      return textFieldThemeConfig?.animatedDuration ?? animatedDuration;
    };

    const shouldHideLabel = () => {
      if (overrideRootHideLabel) {
        return hideLabel;
      }
      return textFieldThemeConfig?.hideLabel ?? hideLabel;
    };

    const shouldIgnoreOpacityOnNonEditable = () => {
      if (overrideRootIgnoreOpacity) {
        return ignoreOpacityOnNonEditable;
      }
      return textFieldThemeConfig?.ignoreOpacityOnNonEditable ?? ignoreOpacityOnNonEditable;
    };

    const iosClearMode = clearButtonMode ?? 'while-editing';
    const currentText = value ?? uncontrolledText;
    const shouldShowClearButton =
      isIOS &&
      editable &&
      !!currentText &&
      (iosClearMode === 'always' ||
        (iosClearMode === 'while-editing' && isFocused) ||
        (iosClearMode === 'unless-editing' && !isFocused));

    const onChangeTextHandler = (text: string) => {
      setUncontrolledText(text);
      onChangeText?.(text);
    };

    const onClearPress = () => {
      inputRef.current?.clear();
      onChangeTextHandler('');
    };

    const onLayout = useCallback(
      (event: LayoutChangeEvent) => {
        const { layout } = event.nativeEvent;

        if (onTextInputLayoutHandler && typeof onTextInputLayoutHandler === 'function') {
          onTextInputLayoutHandler(event);
        }

        setTextInputLayoutRectangle(layout);
      },
      [onTextInputLayoutHandler],
    );

    const onFocus = (event: NativeSyntheticEvent<TextInputFocusEventData>) => {
      if (onTextInputFocusHandler && typeof onTextInputFocusHandler === 'function') {
        onTextInputFocusHandler(event);
      }
      setIsFocused(true);
    };

    const onBlur = (event: NativeSyntheticEvent<TextInputFocusEventData>) => {
      if (onTextInputBlurHandler && typeof onTextInputBlurHandler === 'function') {
        onTextInputBlurHandler(event);
      }
      setIsFocused(false);
    };

    const getLabelTranslatePos = useCallback(() => {
      if (textInputLayoutRectangle?.width && textInputLayoutRectangle?.height) {
        if (variant === 'outlined') {
          return (textInputLayoutRectangle.height / 2) * -1;
        } else if (!isOutlined) {
          return ((textInputLayoutRectangle.height - 19) / 2) * -1;
        }
      }
      return TRANSLATE_Y_ANIMATED_DEFAULT_POSITION;
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [textInputLayoutRectangle]);

    useEffect(() => {
      inputLabelAnimatedValue.stopAnimation();
      if (isFocused || value || !!startAdornment || inputIsFocused) {
        Animated.timing(inputLabelAnimatedValue, {
          toValue: 1,
          duration: textFieldAnimationDuration(),
          easing: Easing.out(Easing.ease),
          useNativeDriver: true,
        }).start();
      } else {
        Animated.timing(inputLabelAnimatedValue, {
          toValue: 0,
          duration: textFieldAnimationDuration(),
          easing: Easing.out(Easing.ease),
          useNativeDriver: true,
        }).start();
      }
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isFocused, inputIsFocused, value, startAdornment, endAdornment]);

    return (
      <Outline
        editable={editable}
        variant={variant}
        activeColor={getTextFieldActiveColor()}
        errorColor={getTextFieldErrorColor()}
        style={StyleSheet.flatten([sx && generateElementStyles(sx), generateOutlineStyles()])}
        isFocused={isFocused}
        error={error}
        ignoreOpacityOnNonEditable={shouldIgnoreOpacityOnNonEditable()}
        square={shouldApplySquareShape}
        ref={ref}
        testID={outlineContainerTestId}
        borderRadius={borderRadius ?? (isIOS ? iosRadius.md : INPUT_DEFAULT_BORDER_RADIUS)}
        design={resolvedDesign}
        {...outlineProps}>
        {!isIOS && !shouldHideLabel() && placeholder && (
          <InputLabel
            accessible={false}
            disabled={!editable}
            variant={variant}
            isActive={isFocused}
            activeColor={getTextFieldActiveColor()}
            errorColor={getTextFieldErrorColor()}
            placeholder={placeholder}
            labelAnimatedValue={inputLabelAnimatedValue}
            translateYAnimatedPosition={getLabelTranslatePos()}
            placeholderLeftPosition={placeHolderLeftPos}
            error={error}
            ignoreOpacityOnNonEditable={shouldIgnoreOpacityOnNonEditable()}
            {...inputLabelProps}
          />
        )}
        {startThemedAdornment && (
          <Box sx={{ me: 8 }} {...startAdornmentContainerProps}>
            {startThemedAdornment}
          </Box>
        )}
        <BaseInput
          ref={inputRef}
          value={value}
          editable={editable}
          onBlur={onBlur}
          onFocus={onFocus}
          onLayout={onLayout}
          style={StyleSheet.flatten([
            textInputStylesUtil({ variant, endAdornment: !!endAdornment, startAdornment: !!startAdornment }),
            generateInputStyles(),
          ])}
          variant={variant}
          placeholder={isIOS || shouldHideLabel() ? placeholder : undefined}
          accessibilityLabel={placeholder}
          accessibilityHint={error ? 'Invalid input' : undefined}
          accessibilityState={{ disabled: !editable, busy: loading }}
          multiline={multiline}
          height={getTextFiledHeight()}
          design={resolvedDesign}
          onChangeText={isIOS ? onChangeTextHandler : onChangeText}
          {...props}
        />
        {shouldShowClearButton && (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Clear text"
            hitSlop={CLEAR_BUTTON_HIT_SLOP}
            onPress={onClearPress}
            style={({ pressed }) => [
              styles.iosClearButton,
              { backgroundColor: iosColors.gray2, opacity: pressed ? IOS_PRESSED_OPACITY : 1 },
            ]}
            testID="text-field-clear-button">
            <View style={[styles.iosClearIcon, { backgroundColor: iosColors.background, transform: [{ rotate: '45deg' }] }]} />
            <View style={[styles.iosClearIcon, { backgroundColor: iosColors.background, transform: [{ rotate: '-45deg' }] }]} />
          </Pressable>
        )}
        <TextFieldEndAdornment
          loading={loading}
          endAdornment={endThemedAdornment}
          showLoadingIndicatorWhenFocused={showLoadingIndicatorWhenFocused}
          loadingIndicatorProps={loadingIndicatorProps}
          isFocused={isFocused}
          endAdornmentContainerProps={endAdornmentContainerProps}
          design={resolvedDesign}
        />
      </Outline>
    );
  },
);

// the clear icon is 17px, 14px on each side reaches the 44x44 minimum touch target
const CLEAR_BUTTON_HIT_SLOP = 14;

const styles = StyleSheet.create({
  iosClearButton: {
    width: 17,
    height: 17,
    marginStart: 8,
    borderRadius: 8.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iosClearIcon: {
    position: 'absolute',
    width: 9,
    height: 1.5,
  },
});

TextField.displayName = 'TextField';
