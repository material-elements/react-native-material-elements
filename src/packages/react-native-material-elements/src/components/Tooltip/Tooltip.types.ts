import React from 'react';
import { StyleProp, TextStyle, ViewStyle } from 'react-native';
import { BaseStyles } from '../../libraries/style/styleTypes';
import { Design } from '../../libraries/themes/design';

export type TooltipPlacement = 'top' | 'bottom' | 'left' | 'right';

/**
 * - `press`: opens when the trigger is pressed.
 * - `longPress`: opens when the trigger is long pressed.
 * - `controlled`: the trigger does nothing, drive the overlay with `open`.
 */
export type TooltipTrigger = 'press' | 'longPress' | 'controlled';

export interface PopoverProps {
  /** The element the overlay is anchored to. It is wrapped in a pressable view that is measured with `measureInWindow`. */
  children: React.ReactNode;

  /**
   * Content of the overlay. `Tooltip` shows it as text when `title` is not set,
   * `Popover` renders any node (a string is rendered with the default text style).
   */
  content?: React.ReactNode;

  /** `Tooltip`: the tooltip text. `Popover`: an optional bold heading rendered above `content`. */
  title?: React.ReactNode;

  /** Controls the visibility. When set the overlay is controlled, use `onOpenChange` to update it. */
  open?: boolean;

  /** Initial visibility of the uncontrolled overlay. */
  defaultOpen?: boolean;

  /** Called when the overlay requests to open or to close (trigger, backdrop press or hardware back). */
  onOpenChange?: (open: boolean) => void;

  /** What opens the overlay. Defaults to `longPress` for `Tooltip` and `press` for `Popover`. */
  trigger?: TooltipTrigger;

  /** Preferred side of the trigger. The overlay flips to the opposite side when there is no room, see `flip`. */
  placement?: TooltipPlacement;

  /** Show an arrow pointing to the trigger. Defaults to `true` for the iOS `Popover` and `false` otherwise. */
  arrow?: boolean;

  /** Space in pixels between the trigger and the overlay (the arrow is added on top). */
  offset?: number;

  /** Flip to the opposite side when the preferred placement does not fit in the window. */
  flip?: boolean;

  /** Delay in milliseconds before the overlay opens after it was requested. */
  enterDelay?: number;

  /** Delay in milliseconds before the overlay closes after it was requested. */
  leaveDelay?: number;

  /** Disables the triggers and keeps the overlay closed. */
  disabled?: boolean;

  /**
   * Visual design of the overlay. `ios` renders a dark rounded pill tooltip and a rounded card popover with a soft shadow.
   * Defaults to the `design` of the ThemeProvider, then `material`.
   */
  design?: Design;

  /** Styles of the overlay bubble. */
  style?: StyleProp<ViewStyle>;

  /** Additional styles of the overlay bubble using the base styles. */
  sx?: BaseStyles;

  /** Styles of the text of the tooltip or of the string `content` / `title` of the popover. */
  textStyle?: StyleProp<TextStyle>;

  /** Styles of the pressable view wrapping the trigger. Defaults to `alignSelf: 'flex-start'`. */
  wrapperStyle?: StyleProp<ViewStyle>;

  /** `testID` of the trigger wrapper. */
  testID?: string;

  /** `testID` of the overlay bubble. The arrow uses `<contentTestID>-arrow`. */
  contentTestID?: string;

  /** `testID` of the transparent backdrop that closes the overlay. */
  backdropTestID?: string;
}

export type TooltipProps = PopoverProps;
