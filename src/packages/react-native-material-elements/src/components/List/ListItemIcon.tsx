import React from 'react';
import { View } from 'react-native';
import { useDesign } from '../../libraries';
import { Box } from '../Box';
import { iosListStyles, styles } from './List.style';
import { ListItemIconProps } from './List.types';

export const ListItemIcon = React.forwardRef<View, ListItemIconProps>(({ style, design, ...props }, ref) => {
  const isIOS = useDesign(design) === 'ios';

  return <Box ref={ref} style={[styles.listItemIcon, ...(isIOS ? [iosListStyles.itemIcon] : []), style]} {...props} />;
});
