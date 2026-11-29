import React from 'react';
import { StyleProp, ViewProps, ViewStyle } from 'react-native';
import { BaseStyles } from '../../libraries/style/styleTypes';
import { Design } from '../../libraries/themes/design';

export type ToastType = 'info' | 'success' | 'warning' | 'error';
export type ToastPosition = 'top' | 'bottom';

/** Options of a single toast, passed to `toast.show`. They take precedence over the props of the mounted `Toast`. */
export interface ToastOptions {
  /** Message of the toast. */
  message: string;
  /** Bold line shown above the message. */
  title?: string;
  /** Kind of the toast, it sets the color of the default icon. */
  type?: ToastType;
  /** Milliseconds before the toast hides itself. `0` (or less) keeps it until `toast.hide()` or a swipe. */
  duration?: number;
  /** Edge of the screen the toast appears at. */
  position?: ToastPosition;
  /** Custom icon. Omit it for the default icon of the `type`, pass `null` to render no icon. */
  icon?: React.ReactNode | null;
  /** Called when the toast starts hiding: timeout, swipe, `toast.hide()` or replaced by another toast. */
  onHide?: () => void;
  /** Overrides the `swipeToDismiss` prop of the `Toast` for this toast. */
  swipeToDismiss?: boolean;
}

export interface ToastProps extends Omit<ViewProps, 'children' | 'style'> {
  /** Default edge of the screen. Defaults to `top` in the iOS design and `bottom` in the Material design. */
  position?: ToastPosition;
  /** Default duration in milliseconds of the toasts. */
  duration?: number;
  /** Whether a toast can be swiped away (towards the edge it is anchored to). */
  swipeToDismiss?: boolean;
  /** Extra distance in pixels from the anchored screen edge. */
  extraSpace?: number;
  /** Styles of the toast container. */
  style?: StyleProp<ViewStyle>;
  /** Additional styles of the toast container using the base styles. */
  sx?: BaseStyles;
  /**
   * Visual design of the component. `ios` renders a translucent rounded banner with a soft shadow,
   * `material` renders a compact Material 3 toast.
   * Takes precedence over the ThemeProvider `design`.
   */
  design?: Design;
}
