import React from 'react';
import { StyleProp, ViewProps, ViewStyle } from 'react-native';
import { Design } from '../../libraries';
import { BaseStyles } from '../../libraries/style/styleTypes';

export interface CollapseProps extends Omit<ViewProps, 'style'> {
  /**
   * Expands the content when `true`.
   */
  open?: boolean;
  /**
   * Alias of `open`. `open` wins when both are set.
   */
  isOpen?: boolean;
  /**
   * Duration of the animation in milliseconds. Defaults to `250` in the iOS design and `300` in the Material design.
   */
  duration?: number;
  /**
   * Height in points that stays visible while collapsed.
   */
  collapsedHeight?: number;
  /**
   * Called with the new open state once the expand or collapse animation has finished. It is not called on mount.
   */
  onToggleEnd?: (open: boolean) => void;
  /**
   * Unmounts the children once the collapse animation has finished and mounts them again when the content opens.
   */
  unmountOnExit?: boolean;
  /**
   * The collapsible content.
   */
  children?: React.ReactNode;
  /**
   * Styles of the animated container.
   */
  style?: StyleProp<ViewStyle>;
  /**
   * Styles of the view wrapping the children, which is measured to compute the expanded height.
   */
  contentStyle?: StyleProp<ViewStyle>;
  /**
   * Additional styles of the animated container using the base styles.
   */
  sx?: BaseStyles;
  /**
   * Visual language of the component, it only changes the easing curve and the default duration.
   * Takes precedence over the ThemeProvider `design`.
   */
  design?: Design;
}
