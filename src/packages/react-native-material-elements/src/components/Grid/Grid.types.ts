import { DimensionValue, StyleProp, ViewStyle } from 'react-native';
import { BoxProps } from '../types';

/**
 * Type representing the size of a grid item.
 * Valid values are integers from 1 to 12, where each number represents
 * a fraction of the total grid width (e.g., 12 represents full width, 6 represents half).
 */
export type GridSize = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;

/**
 * Interface defining the props for the Grid component.
 * Combines properties from BoxProps and specific grid-related configurations.
 */
export interface GridProps
  extends BoxProps,
    Pick<GridItemProps, 'size' | 'gridInnerContainerStyles' | 'leftSpacing' | 'rightSpacing' | 'topSpacing' | 'bottomSpacing'> {
  /**
   * Width of the grid container. Accepts a numeric value or a percentage string.
   */
  width?: DimensionValue;
  /**
   * General spacing between grid items in pixels.
   * This is applied uniformly unless overridden by `columnSpacing` or `rowSpacing`.
   */
  spacing?: number;
  /**
   * If true, the component will behave as a grid container.
   * This enables item alignment and spacing configuration.
   */
  container?: boolean;
  /**
   * If true, the component will behave as a grid item.
   * This allows specifying individual item sizes and styles.
   */
  item?: boolean;
  /**
   * Spacing between columns in the grid, measured in pixels.
   * Overrides the `spacing` property for column-specific spacing.
   */
  columnSpacing?: number;
  /**
   * Spacing between rows in the grid, measured in pixels.
   * Overrides the `spacing` property for row-specific spacing.
   */
  rowSpacing?: number;
}

/**
 * Interface defining styles specific to the grid container.
 */
export interface GridContainerStylesInterface extends Pick<GridProps, 'width'> {}

/**
 * Interface defining the props for a grid item within the Grid component.
 */
export interface GridItemProps extends BoxProps {
  /**
   * Specifies the size of the grid item, based on the `GridSize` type.
   * Determines the width as a fraction of the total grid container width.
   */
  size?: GridSize;
  /**
   * Styles applied to the inner container of the grid item.
   * Allows for customization of individual grid item appearance.
   */
  gridInnerContainerStyles?: StyleProp<ViewStyle>;
  /**
   * Spacing at the start (left in LTR) of the grid item. Can be numeric or percentage-based.
   */
  leftSpacing?: DimensionValue;
  /**
   * Spacing at the end (right in LTR) of the grid item. Can be numeric or percentage-based.
   */
  rightSpacing?: DimensionValue;
  /**
   * Spacing above the grid item. Can be numeric or percentage-based.
   */
  topSpacing?: DimensionValue;
  /**
   * Spacing below the grid item. Can be numeric or percentage-based.
   */
  bottomSpacing?: DimensionValue;
}
export interface GridItemContainerStylesInterface
  extends Pick<GridItemProps, 'size' | 'leftSpacing' | 'rightSpacing' | 'topSpacing' | 'bottomSpacing'> {}
