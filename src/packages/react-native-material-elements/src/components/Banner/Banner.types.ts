import React from 'react';
import { StyleProp, TextStyle, ViewProps, ViewStyle } from 'react-native';
import { ThemedIconProp } from '../../hooks';
import { BaseStyles } from '../../libraries/style/styleTypes';
import { Design } from '../../libraries/themes/design';

export type BannerType = 'info' | 'success' | 'warning' | 'error';

export interface BannerAction {
  /** Text of the action button */
  label: string;
  /** Called when the action is pressed */
  onPress?: () => void;
  /** Disables the action */
  disabled?: boolean;
  /** `testID` of the action. Defaults to `<testID>-action-<index>`. */
  testID?: string;
}

export interface BannerProps extends Omit<ViewProps, 'style'> {
  /** Bold heading of the banner. */
  title?: React.ReactNode;

  /** Body text of the banner. */
  message?: React.ReactNode;

  /** Additional content rendered below the message. */
  children?: React.ReactNode;

  /** Semantic type that sets the colors and the default icon. */
  type?: BannerType;

  /**
   * Leading icon. Accepts a node or a `(theme) => node` function. Defaults to a small glyph matching the `type`,
   * pass `false` to hide the icon.
   */
  icon?: ThemedIconProp | false;

  /** Buttons rendered below the message. Text buttons in Material design, plain blue text in iOS design. */
  actions?: BannerAction[];

  /** Shows a dismiss button. Defaults to `true` when `onClose` is provided. */
  dismissible?: boolean;

  /** Called when the dismiss button is pressed. */
  onClose?: () => void;

  /**
   * Controls the visibility with an enter/exit animation. When omitted the banner is uncontrolled:
   * it is visible and hides itself when it is dismissed.
   */
  visible?: boolean;

  /** Duration in milliseconds of the enter and exit animation. Use `0` to disable the animation. */
  animationDuration?: number;

  /**
   * Visual design of the banner. `ios` renders a rounded tinted card with plain blue text actions,
   * `material` a full-width M3 banner surface. Defaults to the `design` of the ThemeProvider, then `material`.
   */
  design?: Design;

  /** Styles of the banner container. */
  style?: StyleProp<ViewStyle>;

  /** Additional styles of the banner container using the base styles. */
  sx?: BaseStyles;

  /** Styles of the title text. */
  titleStyle?: StyleProp<TextStyle>;

  /** Styles of the message text. */
  messageStyle?: StyleProp<TextStyle>;
}
