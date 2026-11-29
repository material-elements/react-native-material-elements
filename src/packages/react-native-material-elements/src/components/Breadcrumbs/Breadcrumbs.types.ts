import React from 'react';
import { ScrollViewProps, StyleProp, TextStyle, ViewStyle } from 'react-native';
import { ThemedIconProp } from '../../hooks';
import { BaseStyles } from '../../libraries/style/styleTypes';
import { Design } from '../../libraries/themes/design';

export interface BreadcrumbItem {
  /** Text of the breadcrumb */
  label: string;
  /** Called when the breadcrumb is pressed. The last item is the current page and is never pressable. */
  onPress?: () => void;
  /** Icon rendered before the label. Accepts a node or a `(theme) => node` function. */
  icon?: ThemedIconProp;
  /** `testID` of the breadcrumb. Defaults to `<testID>-item-<index>`. */
  testID?: string;
  /** Accessibility label of the breadcrumb. Defaults to the `label`. */
  accessibilityLabel?: string;
}

export interface BreadcrumbsProps extends Omit<ScrollViewProps, 'horizontal' | 'style' | 'children'> {
  /** The path, from the root to the current page (the last item). */
  items: BreadcrumbItem[];

  /** Node rendered between the items. Defaults to `/` in Material design and a chevron (`›`) in iOS design. */
  separator?: React.ReactNode;

  /**
   * Maximum number of items shown before the middle ones collapse into an expandable `…`.
   * The items are never collapsed when `itemsBeforeCollapse + itemsAfterCollapse` is not smaller than the number of items.
   */
  maxItems?: number;

  /** Number of items shown before the collapsed `…`. */
  itemsBeforeCollapse?: number;

  /** Number of items shown after the collapsed `…`. At least `1`, the current page is always visible. */
  itemsAfterCollapse?: number;

  /** Called when the collapsed `…` is pressed and the hidden items are revealed. */
  onExpand?: () => void;

  /**
   * Visual design of the breadcrumbs. `ios` renders blue back-title style links with a chevron separator,
   * `material` an M3 breadcrumb. Defaults to the `design` of the ThemeProvider, then `material`.
   */
  design?: Design;

  /** Styles of the horizontal scroll view. */
  style?: StyleProp<ViewStyle>;

  /** Additional styles of the scroll view using the base styles. */
  sx?: BaseStyles;

  /** Styles of the row that contains the items. */
  contentContainerStyle?: StyleProp<ViewStyle>;

  /** Styles of the text of every item. */
  labelStyle?: StyleProp<TextStyle>;

  /** Styles of the text of the current page (the last item). */
  currentLabelStyle?: StyleProp<TextStyle>;

  /** Styles of the separator text. */
  separatorStyle?: StyleProp<TextStyle>;
}
