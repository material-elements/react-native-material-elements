import React from 'react';
import { ColorValue, StyleProp, TextStyle, ViewProps, ViewStyle } from 'react-native';
import { BaseStyles } from '../../libraries/style/styleTypes';
import { Design } from '../../libraries/themes/design';

export type TabsIconState = {
  /** Color the icon should be drawn with: the active or the inactive color of the tabs. */
  color: string;
  /** Whether the tab of the icon is the selected one. */
  selected: boolean;
};

/**
 * An icon node, or a function that receives the current color / selected state and returns the icon node.
 */
export type TabsIcon = React.ReactNode | ((state: TabsIconState) => React.ReactNode);

export type TabsIconPosition = 'top' | 'start';

export type TabsItem = {
  /**
   * Text of the tab.
   */
  label?: string;
  /**
   * Unique value of the tab, reported by `onChange` and matched by the `value` prop of the `Tabs`.
   * Defaults to the index of the tab.
   */
  value?: string | number;
  /**
   * Icon of the tab.
   */
  icon?: TabsIcon;
  /**
   * Count shown in a badge on the tab. The badge is hidden when the count is `0` or `undefined`.
   */
  badge?: number;
  /**
   * Disables the tab.
   */
  disabled?: boolean;
  /**
   * `testID` of the tab, defaults to `<testID>-tab-<index>`.
   */
  testID?: string;
  /**
   * Accessibility label of the tab, defaults to the label.
   */
  accessibilityLabel?: string;
};

export interface TabsProps extends Omit<ViewProps, 'children'> {
  /**
   * Tabs to render.
   */
  items: TabsItem[];
  /**
   * Value of the selected tab (see `TabsItem.value`). Takes precedence over `selectedIndex`.
   */
  value?: string | number;
  /**
   * Index of the selected tab. When neither `value` nor `selectedIndex` is provided the tabs manage their own selection.
   */
  selectedIndex?: number;
  /**
   * Index selected initially when the tabs are uncontrolled.
   */
  defaultIndex?: number;
  /**
   * Called when the user selects a different, enabled tab.
   */
  onChange?: (value: string | number, index: number, item: TabsItem) => void;
  /**
   * Lets the tabs scroll horizontally and size themselves to their content instead of sharing the width equally.
   */
  scrollable?: boolean;
  /**
   * Position of the icon relative to the label.
   */
  iconPosition?: TabsIconPosition;
  /**
   * Shows the sliding indicator below the selected tab. Material design only, the iOS tab bar has no indicator.
   */
  showIndicator?: boolean;
  /**
   * Color of the indicator. Defaults to the active color.
   */
  indicatorColor?: ColorValue;
  /**
   * Color of the selected tab. Defaults to the theme primary color (iOS design: systemBlue).
   */
  activeColor?: string;
  /**
   * Color of the unselected tabs. Defaults to the theme gray (iOS design: system gray).
   */
  inactiveColor?: string;
  /**
   * Highest count displayed in a badge, bigger counts are shown as `<max>+`.
   */
  badgeMax?: number;
  /**
   * Disables every tab.
   */
  disabled?: boolean;
  /**
   * Styles of the tabs container.
   */
  style?: StyleProp<ViewStyle>;
  /**
   * Additional styles of the tabs container using the base styles.
   */
  sx?: BaseStyles;
  /**
   * Styles of each tab.
   */
  tabStyle?: StyleProp<ViewStyle>;
  /**
   * Styles of each label.
   */
  labelStyle?: StyleProp<TextStyle>;
  /**
   * Styles of the indicator.
   */
  indicatorStyle?: StyleProp<ViewStyle>;
  /**
   * Visual language of the tabs. `ios` renders a bottom tab bar, takes precedence over the ThemeProvider `design`.
   */
  design?: Design;
}
