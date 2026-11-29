import React, { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { useDesign, useIOSColors, useThemeColorsSelector } from '../../libraries';
import { OutlineProps } from './Input.types';
import { inputOutlineVariationStyles, iosOutlineStyles, outlineStyles } from './TextField.style';

export const Outline = React.forwardRef<View, OutlineProps>(
  (
    {
      error,
      style,
      isFocused,
      activeColor,
      errorColor,
      editable,
      ignoreOpacityOnNonEditable,
      square,
      variant = 'outlined',
      borderRadius,
      design,
      ...props
    },
    ref,
  ) => {
    const themeColors = useThemeColorsSelector();
    const isIOS = useDesign(design) === 'ios';
    const iosColors = useIOSColors();

    const outlineGeneratedStyles = useMemo(() => {
      if (isIOS) {
        return iosOutlineStyles({
          error,
          errorColor,
          isFocused,
          activeColor,
          colors: iosColors,
          editable,
          ignoreOpacityOnNonEditable,
          square,
          borderRadius,
        });
      }

      return {
        ...inputOutlineVariationStyles(variant, themeColors),
        ...outlineStyles({
          error,
          errorColor,
          isFocused,
          activeColor,
          colors: themeColors,
          editable,
          variant,
          ignoreOpacityOnNonEditable,
          square,
          borderRadius,
        }),
      };
    }, [
      error,
      errorColor,
      isFocused,
      activeColor,
      themeColors,
      editable,
      variant,
      ignoreOpacityOnNonEditable,
      square,
      borderRadius,
      isIOS,
      iosColors,
    ]);

    return <View ref={ref} style={StyleSheet.flatten([outlineGeneratedStyles, style])} {...props} />;
  },
);
Outline.displayName = 'TextFiledOutline';
