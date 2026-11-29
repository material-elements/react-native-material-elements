import React from 'react';
import { StyleSheet, TextInput } from 'react-native';
import { useDesign, useIOSColors, useThemeColorsSelector } from '../../libraries';
import { BaseInputProps } from './Input.types';
import { baseInputStyles, iosBaseInputStyles } from './TextField.style';

export const BaseInput = React.forwardRef<TextInput, BaseInputProps>(({ style, variant, height, design, ...props }, ref) => {
  const themeColors = useThemeColorsSelector();
  const isIOS = useDesign(design) === 'ios';
  const iosColors = useIOSColors();

  return (
    <TextInput
      ref={ref}
      style={StyleSheet.flatten([
        isIOS
          ? iosBaseInputStyles({ colors: iosColors, height, multiline: props.multiline })
          : baseInputStyles({ colors: themeColors, variant, height }),
        style,
      ])}
      {...(isIOS && { placeholderTextColor: iosColors.placeholder, selectionColor: iosColors.blue })}
      {...props}
    />
  );
});
