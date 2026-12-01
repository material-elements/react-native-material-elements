import React from 'react';
import { StyleProp, TextStyle, ViewProps, ViewStyle } from 'react-native';
import { ThemedIconProp } from '../../hooks/useThemedProps';
import { BaseStyles } from '../../libraries/style/styleTypes';
import { Design } from '../../libraries/themes/design';

export type TimelineStatus = 'default' | 'primary' | 'success' | 'warning' | 'error';

export interface TimelineItem {
  /**
   * Stable key of the item. Falls back to the index.
   */
  key?: string;
  /**
   * Headline of the event.
   */
  title: React.ReactNode;
  /**
   * Supporting text under the title.
   */
  description?: React.ReactNode;
  /**
   * Date or time of the event, rendered under the description.
   */
  timestamp?: React.ReactNode;
  /**
   * Icon shown in a filled circle instead of the dot. An element or `(theme) => element`.
   */
  icon?: ThemedIconProp;
  /**
   * Color of the dot or icon circle.
   */
  status?: TimelineStatus;
  /**
   * Screen reader label of the item. Defaults to the title, description and timestamp when they are text.
   */
  accessibilityLabel?: string;
  /**
   * Overrides the `testID` suffix of the item. Defaults to the index.
   */
  testID?: string;
}

export interface TimelineProps extends ViewProps {
  /**
   * Events in display order, from the first to the last.
   */
  items: TimelineItem[];
  /**
   * Styles of the container.
   */
  style?: StyleProp<ViewStyle>;
  /**
   * Additional styles of the container using the base styles.
   */
  sx?: BaseStyles;
  /**
   * Styles of every item row.
   */
  itemStyle?: StyleProp<ViewStyle>;
  /**
   * Styles of the connector line between two items.
   */
  connectorStyle?: StyleProp<ViewStyle>;
  /**
   * Styles of the item titles.
   */
  titleStyle?: StyleProp<TextStyle>;
  /**
   * Styles of the item descriptions.
   */
  descriptionStyle?: StyleProp<TextStyle>;
  /**
   * Styles of the item timestamps.
   */
  timestampStyle?: StyleProp<TextStyle>;
  /**
   * Visual language of the timeline. Takes precedence over the ThemeProvider `design`.
   */
  design?: Design;
}
