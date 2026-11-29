import React from 'react';
import { StyleProp, TextStyle, ViewProps, ViewStyle } from 'react-native';
import { BaseStyles } from '../../libraries/style/styleTypes';
import { Design } from '../../libraries/themes/design';

export type NavigationBarIconState = {
  /** Color the icon should be drawn with: the active or the inactive color of the bar. */
  color: string;
  /** Whether the item of the icon is the selected one. */
  selected: boolean;
};

/**
 * An icon node, or a function that receives the current color / selected state and returns the icon node.
 */
export type NavigationBarIcon = React.ReactNode | ((state: NavigationBarIconState) => React.ReactNode);

export type NavigationBarValue = string | number;

export type NavigationBarLabelVisibility = 'always' | 'selected' | 'never';

export type NavigationBarItem = {
  /**
   * Text of the item.
   */
  label: string;
  /**
   * Unique value of the item, reported by `onChange` and matched by the `value` prop of the bar. Defaults to the index.
   */
  value?: NavigationBarValue;
  /**
   * Icon of the item.
   */
  icon?: NavigationBarIcon;
  /**
   * Icon shown while the item is selected, defaults to `icon`.
   */
  activeIcon?: NavigationBarIcon;
  /**
   * Count shown in a badge on the icon. `0` and `undefined` hide the badge, use `badgeDot` for a dot without a count.
   */
  badge?: number;
  /**
   * Shows a small dot badge without a count. Ignored when `badge` is set.
   */
  badgeDot?: boolean;
  /**
   * Disables the item.
   */
  disabled?: boolean;
  /**
   * `testID` of the item, defaults to `<testID>-item-<index>`.
   */
  testID?: string;
  /**
   * Accessibility label of the item, defaults to the label (and the badge count).
   */
  accessibilityLabel?: string;
};

export interface NavigationBarProps extends Omit<ViewProps, 'children'> {
  /**
   * Destinations of the bar. Material recommends three to five.
   */
  items: NavigationBarItem[];
  /**
   * Value of the selected item (see `NavigationBarItem.value`). Makes the bar controlled.
   */
  value?: NavigationBarValue;
  /**
   * Value selected initially when the bar is uncontrolled. Defaults to the first item.
   */
  defaultValue?: NavigationBarValue;
  /**
   * Called when the user selects a different, enabled item.
   */
  onChange?: (value: NavigationBarValue, index: number, item: NavigationBarItem) => void;
  /**
   * When the labels are visible. Material design only, the iOS tab bar always shows the labels.
   */
  labelVisibility?: NavigationBarLabelVisibility;
  /**
   * Color of the selected item (icon and label). Defaults to the theme primary color (iOS design: system blue).
   */
  activeColor?: string;
  /**
   * Color of the unselected items. Defaults to the theme gray (iOS design: system gray).
   */
  inactiveColor?: string;
  /**
   * Color of the active pill indicator. Material design only. Defaults to a tint of the active color.
   */
  indicatorColor?: string;
  /**
   * Highest count displayed in a badge, bigger counts are shown as `<max>+`.
   */
  badgeMax?: number;
  /**
   * Disables every item.
   */
  disabled?: boolean;
  /**
   * Styles of the bar container.
   */
  style?: StyleProp<ViewStyle>;
  /**
   * Additional styles of the bar container using the base styles.
   */
  sx?: BaseStyles;
  /**
   * Styles of each item.
   */
  itemStyle?: StyleProp<ViewStyle>;
  /**
   * Styles of each label.
   */
  labelStyle?: StyleProp<TextStyle>;
  /**
   * Visual language of the bar: a Material 3 navigation bar or an iOS tab bar. Takes precedence over the ThemeProvider `design`.
   */
  design?: Design;
}
