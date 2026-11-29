import React from 'react';
import { StyleProp, TextStyle, ViewProps, ViewStyle } from 'react-native';
import { BaseStyles } from '../../libraries/style/styleTypes';
import { Design } from '../../libraries/themes/design';

export type ToggleButtonValue = string | number;

export type ToggleButtonIconState = {
  /** Color the icon should be drawn with. */
  color: string;
  /** Whether the button is selected. */
  selected: boolean;
};

/**
 * An icon node, or a function that receives the current color / selected state and returns the icon node.
 */
export type ToggleButtonIcon = React.ReactNode | ((state: ToggleButtonIconState) => React.ReactNode);

export type ToggleButtonGroupSize = 'small' | 'medium' | 'large';
export type ToggleButtonGroupOrientation = 'horizontal' | 'vertical';

export type ToggleButtonItem = {
  /**
   * Unique value of the button, reported by `onChange`.
   */
  value: ToggleButtonValue;
  /**
   * Text of the button. Provide an `accessibilityLabel` for icon-only buttons.
   */
  label?: string;
  /**
   * Icon shown before the label.
   */
  startIcon?: ToggleButtonIcon;
  /**
   * Icon shown after the label.
   */
  endIcon?: ToggleButtonIcon;
  /**
   * Disables the button.
   */
  disabled?: boolean;
  /**
   * `testID` of the button, defaults to `<testID>-button-<index>`.
   */
  testID?: string;
  /**
   * Accessibility label of the button, defaults to the label.
   */
  accessibilityLabel?: string;
};

interface ToggleButtonGroupBaseProps extends Omit<ViewProps, 'children'> {
  /**
   * Buttons of the group.
   */
  items: ToggleButtonItem[];
  /**
   * Lays the buttons out in a row or in a column.
   */
  orientation?: ToggleButtonGroupOrientation;
  /**
   * Height and text size of the buttons.
   */
  size?: ToggleButtonGroupSize;
  /**
   * Disables every button.
   */
  disabled?: boolean;
  /**
   * Lets the buttons share the width of the group equally (horizontal) or fill it (vertical).
   */
  fullWidth?: boolean;
  /**
   * Allows deselecting the selected button, so that nothing is selected. Pass `false` to keep at least one button selected.
   */
  allowEmpty?: boolean;
  /**
   * Color of the selected buttons. Defaults to the theme primary color (iOS design: system blue).
   */
  color?: string;
  /**
   * Styles of the group container.
   */
  style?: StyleProp<ViewStyle>;
  /**
   * Additional styles of the group container using the base styles.
   */
  sx?: BaseStyles;
  /**
   * Styles of each button.
   */
  buttonStyle?: StyleProp<ViewStyle>;
  /**
   * Styles of each label.
   */
  labelStyle?: StyleProp<TextStyle>;
  /**
   * Visual language of the group. Takes precedence over the ThemeProvider `design`.
   */
  design?: Design;
}

export interface ToggleButtonGroupSingleProps extends ToggleButtonGroupBaseProps {
  /**
   * Exclusive selection (default): at most one button is selected, like a radio group.
   */
  multiple?: false;
  /**
   * Value of the selected button, `null` when nothing is selected. Makes the group controlled.
   */
  value?: ToggleButtonValue | null;
  /**
   * Value selected initially when the group is uncontrolled.
   */
  defaultValue?: ToggleButtonValue | null;
  /**
   * Called with the pressed value, or `null` when the selected button is deselected.
   */
  onChange?: (value: ToggleButtonValue | null, item: ToggleButtonItem) => void;
}

export interface ToggleButtonGroupMultipleProps extends ToggleButtonGroupBaseProps {
  /**
   * Any number of buttons can be selected.
   */
  multiple: true;
  /**
   * Values of the selected buttons. Makes the group controlled.
   */
  value?: ToggleButtonValue[];
  /**
   * Values selected initially when the group is uncontrolled.
   */
  defaultValue?: ToggleButtonValue[];
  /**
   * Called with the next list of selected values, in the order of `items`.
   */
  onChange?: (value: ToggleButtonValue[], item: ToggleButtonItem) => void;
}

export type ToggleButtonGroupProps = ToggleButtonGroupSingleProps | ToggleButtonGroupMultipleProps;
