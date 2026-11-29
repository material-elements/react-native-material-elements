import React from 'react';
import { StyleProp, ViewProps, ViewStyle } from 'react-native';
import { BaseStyles } from '../../libraries/style/styleTypes';
import { Design } from '../../libraries/themes/design';

export interface BottomSheetProps extends Omit<ViewProps, 'style'> {
  /** Whether the sheet is shown. */
  visible: boolean;
  /**
   * Called when the sheet asks to be closed: backdrop press, swipe down, hardware back button or accessibility escape.
   * It must set `visible` to `false`, otherwise the sheet snaps back.
   */
  onClose?: () => void;
  /**
   * Heights the sheet can rest at. Values between `0` and `1` are a fraction of the window height, larger values are pixels.
   * Invalid values (`NaN`, `0`, negatives) are ignored and the list is sorted ascending, `snapPoints[0]` being the smallest.
   */
  snapPoints?: number[];
  /** Index of the snap point the sheet opens at. */
  initialSnapIndex?: number;
  /** Called with the new snap index when the sheet settles at another snap point. */
  onSnapChange?: (index: number) => void;
  /** Whether a press on the dimmed backdrop calls `onClose`. */
  dismissOnBackdropPress?: boolean;
  /** Whether dragging the sheet below its lowest snap point calls `onClose`. */
  swipeToDismiss?: boolean;
  /** Whether to show the drag handle (Material) or grabber (iOS). */
  showHandle?: boolean;
  /** Title shown below the handle. */
  title?: string;
  /** Content of the sheet. */
  children?: React.ReactNode;
  /** Styles of the sheet container. */
  style?: StyleProp<ViewStyle>;
  /** Additional styles of the sheet container using the base styles. */
  sx?: BaseStyles;
  /**
   * Visual design of the component. `ios` renders a sheet with rounded top corners, a 36x5 grabber and no elevation,
   * `material` renders a Material 3 sheet with a 32x4 drag handle.
   * Takes precedence over the ThemeProvider `design`.
   */
  design?: Design;
}
