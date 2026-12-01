import React from 'react';
import { StyleProp, TextStyle, ViewProps, ViewStyle } from 'react-native';
import { BaseStyles } from '../../libraries/style/styleTypes';
import { Design } from '../../libraries/themes/design';

export type FormFieldOrientation = 'vertical' | 'horizontal';

export interface FormFieldRenderProps {
  /**
   * Stable id of the field. Pass it to the input as `nativeID`.
   */
  id: string;
  /**
   * `true` when the field has an error.
   */
  hasError: boolean;
  /**
   * `true` when the field is disabled. Pass it to the input as `disabled` or `editable={!disabled}`.
   */
  disabled: boolean;
  /**
   * Accessibility label for the input: the label text, followed by `required` for required fields.
   * `undefined` when the `label` is not a string or a number.
   */
  accessibilityLabel?: string;
}

export interface FormFieldProps extends Omit<ViewProps, 'children'> {
  /**
   * Label shown next to or above the input.
   */
  label?: React.ReactNode;
  /**
   * Shows a required marker after the label and adds `required` to the accessibility label.
   */
  required?: boolean;
  /**
   * Hint shown under the input. Replaced by the error text while the field has an error message.
   */
  helperText?: React.ReactNode;
  /**
   * Error of the field. A string is shown under the input and announced to screen readers,
   * `true` only marks the field as invalid, for example when the input shows its own message.
   */
  error?: string | boolean;
  /**
   * Disables the field. Reduces the opacity and blocks touches on the input.
   */
  disabled?: boolean;
  /**
   * `vertical` stacks the label above the input, `horizontal` places it before the input and follows the layout direction.
   */
  orientation?: FormFieldOrientation;
  /**
   * Any input, or a function that receives `{ id, hasError, disabled, accessibilityLabel }` to wire the input.
   */
  children?: React.ReactNode | ((props: FormFieldRenderProps) => React.ReactNode);
  /**
   * Id passed to the render function and used for the `nativeID` of the parts. Generated when omitted.
   */
  id?: string;
  /**
   * Styles of the container.
   */
  style?: StyleProp<ViewStyle>;
  /**
   * Additional styles of the container using the base styles.
   */
  sx?: BaseStyles;
  /**
   * Styles of the label.
   */
  labelStyles?: StyleProp<TextStyle>;
  /**
   * Styles of the helper text.
   */
  helperTextStyles?: StyleProp<TextStyle>;
  /**
   * Styles of the error text.
   */
  errorStyles?: StyleProp<TextStyle>;
  /**
   * Visual language of the field. Takes precedence over the ThemeProvider `design`.
   */
  design?: Design;
}
