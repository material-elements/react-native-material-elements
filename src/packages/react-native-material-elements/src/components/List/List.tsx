import React, { useMemo } from 'react';
import { View } from 'react-native';
import { useRestyle } from '../../hooks';
import { useDesign, useIOSColors, useThemeListConfigSelector } from '../../libraries';
import { generateElementStyles } from '../../utils';
import { Box } from '../Box';
import { Text } from '../Typography';
import {
  iosListGroupStyles,
  iosListSeparatorStyles,
  iosListStyles,
  iosListSubheaderTextStyles,
  listStyles,
  styles,
} from './List.style';
import { ListProps } from './List.types';

export const List = React.forwardRef<View, ListProps>(
  (
    {
      sx,
      style,
      subheader,
      children,
      subheaderProps,
      subheaderContainerStyles,
      disablePadding,
      subHeaderContainerTestId,
      design,
      ...props
    },
    ref,
  ) => {
    const { getStyleFromProps } = useRestyle(props);
    const listThemeConfig = useThemeListConfigSelector();
    const iosColors = useIOSColors();
    const isIOS = useDesign(design) === 'ios';
    const listDisablePadding = disablePadding ?? listThemeConfig?.disablePadding;

    const listContainerStyles = useMemo(() => listStyles({ disablePadding: listDisablePadding }), [listDisablePadding]);

    if (isIOS) {
      const rows = React.Children.toArray(children);

      return (
        <Box
          style={[
            listStyles({ disablePadding: true }),
            sx && generateElementStyles(sx),
            listThemeConfig?.style,
            getStyleFromProps(),
            style,
          ]}
          ref={ref}
          accessibilityRole="list"
          {...props}>
          {subheader && (
            <Box
              style={[iosListStyles.subheaderContainer, listThemeConfig?.subheaderContainerStyles, subheaderContainerStyles]}
              testID={subHeaderContainerTestId}>
              <Text
                variation="h4"
                accessibilityRole="header"
                {...subheaderProps}
                style={[iosListSubheaderTextStyles(iosColors), subheaderProps?.style]}>
                {subheader}
              </Text>
            </Box>
          )}
          <Box style={[iosListStyles.group, iosListGroupStyles(iosColors)]}>
            {rows.map((row, index) => (
              <React.Fragment key={React.isValidElement(row) && row.key != null ? row.key : index}>
                {index > 0 && <View style={[iosListStyles.separator, iosListSeparatorStyles(iosColors)]} />}
                {row}
              </React.Fragment>
            ))}
          </Box>
        </Box>
      );
    }

    return (
      <Box
        sx={sx}
        style={[listContainerStyles, listThemeConfig?.style, getStyleFromProps(), style]}
        ref={ref}
        accessibilityRole="list"
        {...props}>
        {subheader && (
          <Box
            style={[styles.headerContainer, listThemeConfig?.subheaderContainerStyles, subheaderContainerStyles]}
            testID={subHeaderContainerTestId}>
            <Text variation="h4" accessibilityRole="header" {...subheaderProps}>
              {subheader}
            </Text>
          </Box>
        )}
        {children}
      </Box>
    );
  },
);
