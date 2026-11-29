import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useDesign } from '../../libraries';
import { Box } from '../Box';
import { cardContentIOSStyles } from './Card.styles';
import { CardContentProps } from './Card.types';

export const CardContent = React.forwardRef<View, CardContentProps>(({ children, style, sx, design, ...props }, ref) => {
  const isIOS = useDesign(design) === 'ios';

  return (
    <Box ref={ref} style={StyleSheet.flatten([styles.container, isIOS && cardContentIOSStyles, style])} sx={sx} {...props}>
      {children}
    </Box>
  );
});

const styles = StyleSheet.flatten({
  container: {
    padding: 10,
  },
});
