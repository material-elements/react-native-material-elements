import React from 'react';
import { StyleProp, ViewProps, ViewStyle } from 'react-native';
import { BaseStyles } from '../../libraries/style/styleTypes';
import { Design } from '../../libraries/themes/design';

export interface ActionSheetOption {
  /** Text of the option. */
  label: string;
  /** Called when the option is pressed, after `onClose` when `closeOnOptionPress` is enabled. */
  onPress?: () => void;
  /** Renders the option as a destructive action (red label). */
  destructive?: boolean;
  /** Disables the option, it is dimmed and ignores presses. */
  disabled?: boolean;
  /** Node rendered before the label, e.g. an icon. */
  icon?: React.ReactNode;
  /** `testID` of the option, defaults to `<testID>-option-<index>`. */
  testID?: string;
}

export interface ActionSheetProps extends Omit<ViewProps, 'children' | 'style'> {
  /** Whether the sheet is shown. */
  visible: boolean;
  /** Called when the sheet asks to be closed: backdrop press, Cancel, hardware back button or after an option press. */
  onClose?: () => void;
  /** Title shown at the top of the sheet. */
  title?: string;
  /** Message shown below the title. */
  message?: string;
  /** Options of the sheet. */
  options?: ActionSheetOption[];
  /** Label of the cancel action. */
  cancelLabel?: string;
  /** Whether to show the cancel action. Defaults to `true` in the iOS design and `false` in the Material design. */
  showCancel?: boolean;
  /** Whether a press on the dimmed backdrop calls `onClose`. */
  dismissOnBackdropPress?: boolean;
  /** Whether `onClose` is called when an option is pressed. */
  closeOnOptionPress?: boolean;
  /** Styles of the sheet container. */
  style?: StyleProp<ViewStyle>;
  /** Additional styles of the sheet container using the base styles. */
  sx?: BaseStyles;
  /**
   * Visual design of the component. `ios` renders a UIAlertController action sheet: rounded grouped options with hairline
   * separators and a separate bold Cancel card, `material` renders a Material 3 modal bottom sheet list.
   * Takes precedence over the ThemeProvider `design`.
   */
  design?: Design;
}
