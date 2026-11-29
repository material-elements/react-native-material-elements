import React from 'react';
import { StyleSheet, TouchableWithoutFeedback } from 'react-native';
import { useDesign, useIOSColors, useThemeColorsSelector } from '../../libraries';
import { Box } from '../Box';
import { Portal } from '../Portal';
import { dialogContainerStyles, iosDialogContainerStyles, styles } from './Dialog.styles';
import { DialogDesignContext } from './DialogContext';
import { DialogProps } from './Dialog.types';

export const Dialog: React.FC<DialogProps> = ({
  modalContainerProps,
  children,
  dialogContainerProps,
  maxWidth,
  fullWidth = false,
  borderRadius,
  design: designProp,
  ...props
}) => {
  const themeColors = useThemeColorsSelector();
  const design = useDesign(designProp);
  const iosColors = useIOSColors();
  const isIOS = design === 'ios';
  const { style: modalContainerStyles, ...rest } = modalContainerProps || {};
  const { style: dialogContainerStyle, ...dialogOtherProps } = dialogContainerProps || {};

  return (
    <Portal
      animationType="fade"
      design={design}
      modalContainerProps={{ style: [styles.dialogRootContainer, modalContainerStyles], ...rest }}
      {...props}>
      <TouchableWithoutFeedback accessible={false}>
        <Box
          style={StyleSheet.flatten([
            styles.dialogContainer,
            isIOS
              ? iosDialogContainerStyles({ colors: iosColors, fullWidth, borderRadius })
              : dialogContainerStyles({ colors: themeColors, fullWidth, maxWidth, borderRadius: borderRadius ?? 10 }),
            dialogContainerStyle,
          ])}
          role="dialog"
          aria-modal
          accessibilityViewIsModal
          {...dialogOtherProps}>
          <DialogDesignContext.Provider value={design}>{children}</DialogDesignContext.Provider>
        </Box>
      </TouchableWithoutFeedback>
    </Portal>
  );
};
