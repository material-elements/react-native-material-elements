import React from 'react';
import { StyleProp, TextStyle, ViewProps, ViewStyle } from 'react-native';
import { BaseStyles } from '../../libraries/style/styleTypes';
import { Design } from '../../libraries/themes/design';

export type EmptyStateSize = 'small' | 'medium' | 'large';

export interface EmptyStateProps extends ViewProps {
  /**
   * Icon or illustration shown above the title. Any node, for example an `Image` or an icon.
   */
  icon?: React.ReactNode;
  /**
   * Headline of the empty state.
   */
  title?: React.ReactNode;
  /**
   * Supporting text under the title.
   */
  description?: React.ReactNode;
  /**
   * Primary action, usually a filled `Button`.
   */
  action?: React.ReactNode;
  /**
   * Secondary action, usually a text `Button`. Rendered before the primary action in the same row, wrapping below it on narrow containers.
   */
  secondaryAction?: React.ReactNode;
  /**
   * Controls the spacing and the text sizes.
   */
  size?: EmptyStateSize;
  /**
   * Extra content rendered between the description and the actions.
   */
  children?: React.ReactNode;
  /**
   * Styles of the container.
   */
  style?: StyleProp<ViewStyle>;
  /**
   * Additional styles of the container using the base styles.
   */
  sx?: BaseStyles;
  /**
   * Styles of the title.
   */
  titleStyle?: StyleProp<TextStyle>;
  /**
   * Styles of the description.
   */
  descriptionStyle?: StyleProp<TextStyle>;
  /**
   * Styles of the row holding the actions.
   */
  actionsStyle?: StyleProp<ViewStyle>;
  /**
   * Visual language of the empty state. Takes precedence over the ThemeProvider `design`.
   */
  design?: Design;
}
