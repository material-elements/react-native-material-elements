import React, { forwardRef } from 'react';
import { View } from 'react-native';
import { useRestyle } from '../../hooks';
import { Box } from '../Box';
import { GridProps } from './Grid.types';
import { gridContainerStyles, gridItemContainerStyles, styles } from './Grid.styles';
import { layoutGridChildren, omitGridProps } from './Grid.utils';

export const GridItemView = forwardRef<View, GridProps>(
  (
    {
      sx,
      style,
      children,
      gridInnerContainerStyles,
      size = 1,
      leftSpacing = 0,
      rightSpacing = 0,
      topSpacing = 0,
      bottomSpacing = 0,
      ...props
    },
    ref,
  ) => {
    const boxProps = omitGridProps(props);
    const { getStyleFromProps } = useRestyle(boxProps);

    return (
      <Box
        ref={ref}
        sx={sx}
        style={[
          gridItemContainerStyles({ size, topSpacing, bottomSpacing, leftSpacing, rightSpacing }),
          getStyleFromProps(),
          style,
        ]}
        {...boxProps}>
        <Box style={gridInnerContainerStyles}>{children}</Box>
      </Box>
    );
  },
);

GridItemView.displayName = 'GridItemView';

export const GridContainerView = forwardRef<View, GridProps>(
  ({ sx, style, width, children, columnSpacing = 0, rowSpacing = 0, spacing = 0, ...props }, ref) => {
    const boxProps = omitGridProps(props);
    const { getStyleFromProps } = useRestyle(boxProps);

    return (
      <Box
        ref={ref}
        sx={sx}
        style={[styles.gridContainer, gridContainerStyles({ width }), getStyleFromProps(), style]}
        {...boxProps}>
        {layoutGridChildren(children, { spacing, columnSpacing, rowSpacing })}
      </Box>
    );
  },
);

GridContainerView.displayName = 'GridContainerView';
