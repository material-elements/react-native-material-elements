import { ColorValue, StyleProp, ViewProps, ViewStyle } from 'react-native';
import React from 'react';
import { Design } from '../../libraries';
import { BaseStyles } from '../../libraries/style/styleTypes';

export type RatingPrecision = 1 | 0.5;

/**
 * Arguments passed to the custom `icon` and `emptyIcon` renderers.
 */
export interface RatingIconRenderProps {
  /**
   * Zero based position of the icon.
   */
  index: number;
  /**
   * Size of the icon in points.
   */
  size: number;
  /**
   * Color the icon should be drawn with (`color` for the filled icon, `emptyColor` for the empty icon).
   */
  color: ColorValue;
}

export type RatingIconRenderer = (props: RatingIconRenderProps) => React.ReactNode;

export interface RatingProps extends Omit<ViewProps, 'children' | 'style'> {
  /**
   * Controlled rating.
   */
  value?: number;
  /**
   * Initial rating of the uncontrolled component.
   */
  defaultValue?: number;
  /**
   * Number of icons.
   */
  max?: number;
  /**
   * Smallest rating step: `1` for whole icons, `0.5` to allow half icons.
   */
  precision?: RatingPrecision;
  /**
   * Called with the new rating when the user presses an icon.
   */
  onChange?: (value: number) => void;
  /**
   * Displays the rating without allowing any interaction.
   */
  readOnly?: boolean;
  /**
   * Disables the interaction and dims the component.
   */
  disabled?: boolean;
  /**
   * Pressing the current rating again resets it to `0`.
   */
  allowClear?: boolean;
  /**
   * Size of every icon in points.
   */
  size?: number;
  /**
   * Color of the filled icons. Defaults to the theme amber color (iOS design: system yellow).
   */
  color?: ColorValue;
  /**
   * Color of the empty icons.
   */
  emptyColor?: ColorValue;
  /**
   * Renders a filled icon instead of the default `★` glyph.
   */
  icon?: RatingIconRenderer;
  /**
   * Renders an empty icon instead of the default `★` glyph drawn with `emptyColor`.
   */
  emptyIcon?: RatingIconRenderer;
  /**
   * Space between the icons. Defaults to the theme `sm` spacing.
   */
  gap?: number;
  /**
   * Styles of the rating container.
   */
  style?: StyleProp<ViewStyle>;
  /**
   * Additional styles of the rating container using the base styles.
   */
  sx?: BaseStyles;
  /**
   * Visual language of the rating. Takes precedence over the ThemeProvider `design`.
   */
  design?: Design;
}
