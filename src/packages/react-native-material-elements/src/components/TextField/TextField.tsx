import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useThemedProps } from '../../hooks';
import { useDesign, useIOSColors } from '../../libraries';
import { generateElementStyles } from '../../utils';
import { applyDefaults } from '../../utils/applyDefaults';
import { Box } from '../Box';
import { BaseInput } from './BaseInput';
import { LABELED_ANIMATION_DURATION } from './constants';
import { TextFieldProps } from './Input.types';
import { InputLabel } from './InputLabel';
import { Outline } from './InputOutline';
import {
  getInputPlaceholder,
  getPlaceholderLeftPosition,
  isLabelFloating,
  resolveBorderRadius,
  shouldShowLabel,
} from './TextField.helpers';
import { textInputStyles as textInputStylesUtil } from './TextField.style';
import { shouldShowClearButton, TextFieldClearButton } from './TextFieldClearButton';
import TextFieldEndAdornment from './TextFieldEndAdornment';
import { getLabelTranslatePos, useLabelAnimation } from './useLabelAnimation';
import { useTextFieldConfig } from './useTextFieldConfig';
import { useTextFieldInteraction } from './useTextFieldInteraction';

const TEXT_FIELD_DEFAULTS = {
  animatedDuration: LABELED_ANIMATION_DURATION,
  overrideRootAnimationDuration: false,
  hideLabel: false,
  overrideRootHideLabel: false,
  editable: true,
  variant: 'outlined',
  ignoreOpacityOnNonEditable: false,
  overrideRootIgnoreOpacity: false,
  showLoadingIndicatorWhenFocused: false,
  loading: false,
} as const;

export const TextField = React.forwardRef<View, TextFieldProps>((textFieldProps, ref) => {
  const {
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
    onFocus,
    onBlur,
    onLayout,
    loadingIndicatorProps,
    placeholder,
    multiline,
    animatedDuration,
    overrideRootAnimationDuration,
    hideLabel,
    overrideRootHideLabel,
    square,
    height,
    editable,
    variant,
    ignoreOpacityOnNonEditable,
    overrideRootIgnoreOpacity,
    showLoadingIndicatorWhenFocused,
    loading,
    borderRadius,
    design,
    clearButtonMode,
    onChangeText,
    ...props
  } = applyDefaults(textFieldProps, TEXT_FIELD_DEFAULTS);

  const resolvedDesign = useDesign(design);
  const isIOS = resolvedDesign === 'ios';
  const iosColors = useIOSColors();
  const isOutlined = variant === 'outlined';

  const { startAdornment: startThemedAdornment, endAdornment: endThemedAdornment } = useThemedProps({
    startAdornment,
    endAdornment,
  });

  const config = useTextFieldConfig({
    variant,
    height,
    activeColor,
    errorColor,
    style,
    inputStyles,
    square,
    animatedDuration,
    overrideRootAnimationDuration,
    hideLabel,
    overrideRootHideLabel,
    ignoreOpacityOnNonEditable,
    overrideRootIgnoreOpacity,
  });

  const { inputRef, layout, isFocused, currentText, handleChangeText, handleClear, handleLayout, handleFocus, handleBlur } =
    useTextFieldInteraction({ value, defaultValue: props.defaultValue, onChangeText, onFocus, onBlur, onLayout });

  const labelAnimatedValue = useLabelAnimation({
    floating: isLabelFloating({ isFocused, inputIsFocused, value, startAdornment }),
    duration: config.animationDuration,
  });

  const showClearButton = shouldShowClearButton({ isIOS, editable, text: currentText, isFocused, mode: clearButtonMode });

  return (
    <Outline
      editable={editable}
      variant={variant}
      activeColor={config.activeColor}
      errorColor={config.errorColor}
      style={StyleSheet.flatten([sx && generateElementStyles(sx), config.outlineStyle])}
      isFocused={isFocused}
      error={error}
      ignoreOpacityOnNonEditable={config.ignoreOpacityOnNonEditable}
      square={config.square}
      ref={ref}
      testID={outlineContainerTestId}
      borderRadius={resolveBorderRadius(borderRadius, isIOS)}
      design={resolvedDesign}
      {...outlineProps}>
      {shouldShowLabel(isIOS, config.hideLabel, placeholder) && (
        <InputLabel
          accessible={false}
          disabled={!editable}
          variant={variant}
          isActive={isFocused}
          activeColor={config.activeColor}
          errorColor={config.errorColor}
          placeholder={placeholder}
          labelAnimatedValue={labelAnimatedValue}
          translateYAnimatedPosition={getLabelTranslatePos(layout, isOutlined)}
          placeholderLeftPosition={getPlaceholderLeftPosition(isOutlined)}
          error={error}
          ignoreOpacityOnNonEditable={config.ignoreOpacityOnNonEditable}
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
        onBlur={handleBlur}
        onFocus={handleFocus}
        onLayout={handleLayout}
        style={StyleSheet.flatten([
          textInputStylesUtil({ variant, endAdornment: !!endAdornment, startAdornment: !!startAdornment }),
          config.inputStyle,
        ])}
        variant={variant}
        placeholder={getInputPlaceholder(isIOS, config.hideLabel, placeholder)}
        accessibilityLabel={placeholder}
        accessibilityHint={error ? 'Invalid input' : undefined}
        accessibilityState={{ disabled: !editable, busy: loading }}
        multiline={multiline}
        height={config.height}
        design={resolvedDesign}
        onChangeText={isIOS ? handleChangeText : onChangeText}
        {...props}
      />
      {showClearButton && <TextFieldClearButton iosColors={iosColors} onPress={handleClear} />}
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
});

TextField.displayName = 'TextField';
