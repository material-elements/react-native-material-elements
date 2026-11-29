import React from 'react';
import { Text as RnText } from 'react-native';
import { useIOSColors, useThemeColorsSelector } from '../../libraries/index.ts';
import { Text } from '../Typography/index.ts';
import { iosDialogTitleStyles, styles } from './Dialog.styles.ts';
import { useDialogDesign } from './DialogContext';
import { DialogTitleProps } from './Dialog.types';

export const DialogTitle = React.forwardRef<RnText, DialogTitleProps>(({ style, color, design: designProp, ...props }, ref) => {
  const themeColors = useThemeColorsSelector();
  const iosColors = useIOSColors();
  const design = useDialogDesign(designProp);

  if (design === 'ios') {
    return (
      <Text
        variation="h3"
        design={design}
        style={[styles.dialogTitle, iosDialogTitleStyles(iosColors), style]}
        color={color ?? iosColors.label}
        {...props}
        ref={ref}
      />
    );
  }

  return <Text variation="h3" style={[styles.dialogTitle, style]} color={color ?? themeColors.gray[50]} {...props} ref={ref} />;
});
