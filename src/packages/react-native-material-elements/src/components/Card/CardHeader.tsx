import React from 'react';
import { View } from 'react-native';
import { useRestyle } from '../../hooks';
import { useDesign, useThemeCardHeaderConfigSelector } from '../../libraries';
import { Box } from '../Box';
import { cardHeaderIOSStyles } from './Card.styles';
import { CardHeaderProps } from './Card.types';

export const CardHeader = React.forwardRef<View, CardHeaderProps>(({ children, sx, style, design, ...props }, ref) => {
  const cardHeaderThemeConfig = useThemeCardHeaderConfigSelector();
  const isIOS = useDesign(design) === 'ios';
  const { getStyleFromProps } = useRestyle(props);

  return (
    <Box
      ref={ref}
      style={[...(isIOS ? [cardHeaderIOSStyles] : []), cardHeaderThemeConfig?.style, getStyleFromProps(), style]}
      sx={sx}
      accessibilityRole="header"
      {...props}>
      {children}
    </Box>
  );
});

CardHeader.displayName = 'CardHeader';
