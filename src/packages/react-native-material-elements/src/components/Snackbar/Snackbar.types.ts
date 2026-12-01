import React from 'react';
import {
  AnimatableNumericValue,
  Animated,
  GestureResponderEvent,
  StyleProp,
  TextStyle,
  ViewProps,
  ViewStyle,
} from 'react-native';
import { Design } from '../../libraries';
import { Theme } from '../../libraries/themes/theme';
import { VariantTypes } from '../../utils';
import { ButtonProps } from '../types';

export type SnackbarType = 'error' | 'info' | 'success' | 'warning';
export type SnackbarPosition = 'top' | 'bottom';
export interface SnackbarProperties {
  /** The message to be displayed in the Snackbar. */
  message: string;
  /** The type of Snackbar (e.g., error, info, success, warning). */
  type: SnackbarType;
  /** Whether to show an action button. */
  showActionButton?: boolean;
  /** The label for the action button. */
  actionButtonLabel?: string;
  /**
   * Callback for when the action button is pressed.
   * Receives the GestureResponderEvent as an argument.
   */
  actionButtonOnPress?: (event: GestureResponderEvent) => void;
  /** Whether the Snackbar should hide when the action button is clicked. */
  shouldHideWhenClickedOnActionButton?: boolean;
  /** Optional start adornment (e.g., icon) to display in the Snackbar. */
  startAdornment?: React.ReactNode;
  /** Styles for the container of the start adornment. */
  startAdornmentContainerStyles?: StyleProp<ViewStyle>;
  /** Optional additional item for the action button. */
  actionButtonItem?: React.ReactNode;
  /** Styles for the action button. */
  actionButtonStyles?: StyleProp<ViewStyle>;
  /** Different variants of the snackbar component */
  variant?: VariantTypes;
  /** Optional property for hide the adornment element */
  hideAdornment?: boolean;
  /** Max length of the snackbar component message. This will override the root config prop. */
  messageMaxLength?: number;
  /** Change the auto hide state of the snack bar component */
  autoHide?: boolean;
}
export interface SnackbarProps extends ViewProps {
  snackBarStyle?: ViewStyle;
  /** Styles for the Snackbar label container. */
  snackbarLabelContainerStyles?: StyleProp<ViewStyle>;
  /** Props for the label styles */
  labelStyle?: TextStyle;
  /** Position of the Snackbar, can be 'top' or 'bottom'. */
  position?: SnackbarPosition;
  /** Horizontal position of the snack bar  */
  horizontal?: 'left' | 'right';
  /** Whether the Snackbar should hide automatically after a specified duration. */
  autoHide?: boolean;
  /** Styles for the container of Snackbar options. */
  snackbarOptionContainerStyles?: StyleProp<ViewStyle>;
  /** Whether to disable padding in the label container. */
  disableLabelContainerPadding?: boolean;
  /** Source URI for the success image, if any. */
  successImageSource?: string;
  /** Source URI for the failure image, if any. */
  failureImageSource?: string;
  /** Source URI for the info image, if any. */
  InfoImageSource?: string;
  /** Source URI for the warning image, if any. */
  warningImageSource?: string;
  /** Additional props for the action button. */
  actionButtonProps?: Omit<
    ButtonProps,
    | 'children'
    | 'ref'
    | 'overrideRootSquareConfig'
    | 'overrideRootDisableScaleAnimation'
    | 'overrideRootScaleAnimationValue'
    | 'overrideRootRippleEdge'
  >;
  /** Max length of the snackbar component message */
  messageMaxLength?: number;
  /** Extra space from top or bottom */
  extraSpace?: number;
  /**
   * Visual design of the component. `ios` renders a rounded banner with the iOS system colors, soft shadow and a plain
   * blue text action on every platform, the snackbar `variant` colors are ignored.
   * Takes precedence over the ThemeProvider `design`.
   */
  design?: Design;
}
export interface SnackbarRootContainerStylesInterface extends Pick<SnackbarProps, 'horizontal'> {
  translateY: AnimatableNumericValue | `${number}%`;
  opacityValue?: Animated.Value;
}
export interface SnackbarContainerStylesInterface extends Pick<SnackbarProperties, 'variant'> {
  colors: Theme;
}
export interface SnackBarLabelStyles extends Pick<SnackbarProperties, 'variant'> {}
