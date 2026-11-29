import React, { useMemo, useState } from 'react';
import { Animated, LayoutChangeEvent, LayoutRectangle, View } from 'react-native';
import { useDesign, useIOSColors, useThemeColorsSelector } from '../../libraries';
import { Text } from '../Typography';
import { InputLabelProps } from './Input.types';
import { labelTextStyles, labelTransformStyle } from './TextField.style';
import { PLACEHOLDER_OUTLINE_LEFT_POSITION, TEXT_FONT_DEFAULT_HEIGHT } from './constants';

export const InputLabel: React.FC<InputLabelProps> = function ({
  placeholder,
  labelAnimatedValue,
  editable,
  translateYAnimatedPosition,
  placeholderLeftPosition,
  labelContainerStyles,
  style,
  error,
  errorColor,
  ignoreOpacityOnNonEditable,
  variant = 'outlined',
  design,
  ...props
}) {
  const themeColors = useThemeColorsSelector();
  const isIOS = useDesign(design) === 'ios';
  const iosColors = useIOSColors();

  const [textLayoutRect, setTextLayoutRect] = useState<LayoutRectangle>();
  const textHeight = textLayoutRect?.height ?? TEXT_FONT_DEFAULT_HEIGHT;

  const styles = useMemo(
    () =>
      labelTransformStyle({
        colors: themeColors,
        textHeight,
        translateYAnimatedPosition,
        labelAnimatedValue,
        variant,
        placeholderLeftPosition: placeholderLeftPosition ?? PLACEHOLDER_OUTLINE_LEFT_POSITION,
      }),
    [themeColors, textHeight, translateYAnimatedPosition, labelAnimatedValue, variant, placeholderLeftPosition],
  );

  const labelStyles = useMemo(
    () => labelTextStyles({ colors: themeColors, variant, ignoreOpacityOnNonEditable, error, errorColor }),
    [themeColors, variant, ignoreOpacityOnNonEditable, error, errorColor],
  );

  const onTextLayoutHandler = (event: LayoutChangeEvent) => {
    const { layout } = event.nativeEvent;
    setTextLayoutRect(layout);
  };

  if (isIOS) {
    // iOS has no floating label, the label is a static caption above the field
    return (
      <View style={labelContainerStyles}>
        <Text
          variation="h5"
          design="ios"
          color={iosColors.secondaryLabel}
          error={error}
          errorColor={errorColor}
          disabled={editable === false}
          style={style}
          {...props}>
          {placeholder}
        </Text>
      </View>
    );
  }

  return (
    <Animated.View style={[styles, labelContainerStyles]}>
      <Text variation="h4" onLayout={onTextLayoutHandler} disabled={editable} style={[labelStyles, style]} {...props}>
        {placeholder}
      </Text>
    </Animated.View>
  );
};

InputLabel.displayName = 'InputLabel';
