import React from 'react';
import { Text as RnText } from 'react-native';
import { useIOSColors, useThemeColorsSelector } from '../../libraries';
import { Text } from '../Typography';
import { TextProps } from '../Typography/Text.types';
import { iosDialogContentTextStyles } from './Dialog.styles';
import { useDialogDesign } from './DialogContext';

export const DialogContentText = React.forwardRef<RnText, TextProps>(({ color, design: designProp, ...props }, ref) => {
  const themeColors = useThemeColorsSelector();
  const iosColors = useIOSColors();
  const design = useDialogDesign(designProp);

  if (design === 'ios') {
    return (
      <Text
        variation="h4"
        design={design}
        ref={ref}
        color={color ?? iosColors.label}
        {...props}
        style={[iosDialogContentTextStyles(iosColors), props.style]}
      />
    );
  }

  return <Text variation="h4" ref={ref} color={color ?? themeColors.gray[50]} {...props} />;
});
