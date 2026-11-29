import React from 'react';
import { View } from 'react-native';
import { Box } from '../Box';
import { iosDialogContentStyles, styles } from './Dialog.styles';
import { useDialogDesign } from './DialogContext';
import { DialogContentProps } from './Dialog.types';

export const DialogContent = React.forwardRef<View, DialogContentProps>(({ style, sx, design: designProp, ...props }, ref) => {
  const design = useDialogDesign(designProp);

  return (
    <Box
      sx={sx}
      style={[styles.dialogContent, ...(design === 'ios' ? [iosDialogContentStyles] : []), style]}
      ref={ref}
      {...props}
    />
  );
});
