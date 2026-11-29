import React from 'react';
import { View } from 'react-native';
import { useRestyle } from '../../hooks';
import { useDesign, useIOSColors, useThemeCardConfigSelector, useThemeColorsSelector } from '../../libraries';
import { generateElementStyles } from '../../utils';
import { Box } from '../Box';
import { cardIOSStyles, cardVariation } from './Card.styles';
import { CardProps } from './Card.types';

export const Card = React.forwardRef<View, CardProps>(({ children, variation, style, sx, design, ...props }, ref) => {
  const themeColors = useThemeColorsSelector();
  const cardThemeConfig = useThemeCardConfigSelector();
  const iosColors = useIOSColors();
  const isIOS = useDesign(design) === 'ios';
  const { getStyleFromProps } = useRestyle(props);

  if (isIOS) {
    return (
      <Box
        ref={ref}
        style={[
          cardIOSStyles(iosColors, variation),
          sx && generateElementStyles(sx),
          cardThemeConfig?.style,
          getStyleFromProps(),
          style,
        ]}
        {...props}>
        {children}
      </Box>
    );
  }

  return (
    <Box
      ref={ref}
      style={[variation && cardVariation(variation, themeColors), cardThemeConfig?.style, getStyleFromProps(), style]}
      sx={sx}
      {...props}>
      {children}
    </Box>
  );
});

Card.displayName = 'Card';
