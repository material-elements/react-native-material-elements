import React, { useMemo } from 'react';
import { View } from 'react-native';
import { Box } from '../Box';
import { Text } from '../Typography';
import {
  iosListItemPrimaryTextStyles,
  iosListItemSecondaryTextStyles,
  iosListStyles,
  listItemTextStyles,
  styles,
} from './List.style';
import { ListItemTextProps } from './List.types';
import { useRestyle } from '../../hooks';
import { useDesign, useIOSColors } from '../../libraries';

export const ListItemText = React.forwardRef<View, ListItemTextProps>(
  (
    {
      style,
      primary,
      primaryLabelStyles,
      secondary,
      secondaryLabelStyles,
      secondaryLabelProps,
      disablePadding,
      primaryLabelProps,
      disableLeftPadding = false,
      alignItems = 'start',
      children,
      design,
      ...props
    },
    ref,
  ) => {
    const listItemGeneratedStyles = useMemo(
      () => listItemTextStyles({ disablePadding, alignItems, disableLeftPadding }),
      [disablePadding, alignItems, disableLeftPadding],
    );
    const { getStyleFromProps } = useRestyle(props);
    const iosColors = useIOSColors();
    const isIOS = useDesign(design) === 'ios';

    const primaryTextProps = isIOS
      ? { ...primaryLabelProps, style: [iosListItemPrimaryTextStyles(iosColors), primaryLabelStyles, primaryLabelProps?.style] }
      : primaryLabelProps;
    const secondaryTextProps = isIOS
      ? {
          ...secondaryLabelProps,
          style: [iosListItemSecondaryTextStyles(iosColors), secondaryLabelStyles, secondaryLabelProps?.style],
        }
      : secondaryLabelProps;

    return (
      <Box
        ref={ref}
        style={[
          styles.listItemText,
          listItemGeneratedStyles,
          ...(isIOS && !disablePadding ? [iosListStyles.itemText] : []),
          getStyleFromProps(),
          style,
        ]}
        {...props}>
        {primary && (
          <Text variation="h3" style={primaryLabelStyles} {...primaryTextProps}>
            {primary}
          </Text>
        )}
        {secondary && (
          <Text variation="h5" style={secondaryLabelStyles} {...secondaryTextProps}>
            {secondary}
          </Text>
        )}
        {children}
      </Box>
    );
  },
);
