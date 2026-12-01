import React from 'react';
import { StyleProp, ViewProps, ViewStyle } from 'react-native';
import { BaseStyles } from '../../libraries/style/styleTypes';
import { Design } from '../../libraries/themes/design';

export interface CarouselRenderItemInfo<T> {
  item: T;
  index: number;
  /**
   * `true` for the item that is currently shown.
   */
  active: boolean;
}

export interface CarouselProps<T> extends Omit<ViewProps, 'children'> {
  /**
   * Items of the carousel. Every item is one page.
   */
  data: readonly T[];
  /**
   * Renders one page. The page is sized by the carousel: it fills the width of the carousel minus the `peek` on both sides.
   */
  renderItem: (info: CarouselRenderItemInfo<T>) => React.ReactElement | null;
  /**
   * Returns a stable key for an item. Defaults to the index.
   */
  keyExtractor?: (item: T, index: number) => string;
  /**
   * Controlled index of the visible item. Pair it with `onIndexChange`.
   */
  index?: number;
  /**
   * Initial index of the uncontrolled carousel.
   */
  defaultIndex?: number;
  /**
   * Called with the new index when the user swipes, the autoplay advances or a screen reader changes the page.
   */
  onIndexChange?: (index: number) => void;
  /**
   * Moves to the next item automatically. Paused while the user drags and disabled when the user prefers reduced motion.
   */
  autoPlay?: boolean;
  /**
   * Delay in milliseconds between two autoplay steps.
   */
  autoPlayInterval?: number;
  /**
   * Autoplay returns to the first item after the last one. Without it the autoplay stops at the last item.
   */
  loop?: boolean;
  /**
   * Width in pixels of the adjacent items that stay visible on both sides of the current item.
   */
  peek?: number;
  /**
   * Shows the pagination dots below the items.
   */
  showIndicator?: boolean;
  /**
   * Color of the active dot. Defaults to the theme primary color, or the iOS system color.
   */
  color?: string;
  /**
   * Accessibility label of the pagination dots, the element that screen readers adjust to change the page.
   */
  indicatorAccessibilityLabel?: string;
  /**
   * Styles of the container.
   */
  style?: StyleProp<ViewStyle>;
  /**
   * Additional styles of the container using the base styles.
   */
  sx?: BaseStyles;
  /**
   * Styles of the page wrapping every item.
   */
  itemStyle?: StyleProp<ViewStyle>;
  /**
   * Styles of the row holding the dots.
   */
  indicatorStyle?: StyleProp<ViewStyle>;
  /**
   * Styles of every dot.
   */
  dotStyle?: StyleProp<ViewStyle>;
  /**
   * Styles of the active dot.
   */
  activeDotStyle?: StyleProp<ViewStyle>;
  /**
   * Visual language of the carousel. Takes precedence over the ThemeProvider `design`.
   */
  design?: Design;
}
