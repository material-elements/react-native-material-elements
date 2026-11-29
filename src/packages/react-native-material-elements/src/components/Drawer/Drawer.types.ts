import React from 'react';
import { StyleProp, ViewProps, ViewStyle } from 'react-native';
import { BaseStyles } from '../../libraries/style/styleTypes';
import { Design } from '../../libraries/themes/design';

export type DrawerAnchor = 'left' | 'right';
export type DrawerVariant = 'temporary' | 'persistent';

export interface DrawerProps extends Omit<ViewProps, 'style'> {
  /** Whether the drawer is open. */
  open: boolean;
  /**
   * Called when the drawer asks to be closed: backdrop press, swipe, hardware back button or accessibility escape.
   * It must set `open` to `false`, otherwise the drawer snaps back.
   */
  onClose?: () => void;
  /** Edge of the screen the drawer is attached to, `left` is the start edge and `right` the end edge so both mirror in RTL. */
  anchor?: DrawerAnchor;
  /** Width of the drawer in pixels or as a percentage of the window width (`'80%'`). It never exceeds the window width. */
  width?: number | `${number}%`;
  /**
   * `temporary` is a modal drawer above the content with a dimmed backdrop.
   * `persistent` is rendered in the layout next to the content, without backdrop and without gestures.
   */
  variant?: DrawerVariant;
  /** Whether a press on the dimmed backdrop calls `onClose`. Only used by the `temporary` variant. */
  dismissOnBackdropPress?: boolean;
  /** Whether swiping the drawer towards its edge calls `onClose`. Only used by the `temporary` variant. */
  swipeToClose?: boolean;
  /** Content of the drawer. */
  children?: React.ReactNode;
  /** Styles of the drawer panel. */
  style?: StyleProp<ViewStyle>;
  /** Additional styles of the drawer panel using the base styles. */
  sx?: BaseStyles;
  /**
   * Visual design of the component. `ios` renders a sidebar with the iOS grouped background and a hairline edge,
   * `material` renders a Material 3 navigation drawer with rounded end corners.
   * Takes precedence over the ThemeProvider `design`.
   */
  design?: Design;
}
