import { StyleProp, TextInputProps, TextStyle, ViewStyle } from 'react-native';
import { BaseStyles } from '../../libraries/style/styleTypes';
import { Design } from '../../libraries/themes/design';

/**
 * Every `TextInput` prop is supported except `style` (use `inputStyle`) and `onSubmitEditing` (use `onSubmit`).
 * The `testID` is the one of the container, the other elements derive their `testID` from it.
 */
export interface SearchBarProps extends Omit<TextInputProps, 'style' | 'onSubmitEditing'> {
  /**
   * Text of the search bar. Providing it makes the search bar controlled.
   */
  value?: string;
  /**
   * Initial text when the search bar is uncontrolled.
   */
  defaultValue?: string;
  /**
   * Called when the text changes, including when it is cleared by the clear or the cancel button.
   */
  onChangeText?: (text: string) => void;
  /**
   * Called with the current text when the user submits the search from the keyboard.
   */
  onSubmit?: (text: string) => void;
  /**
   * Called after the cancel button is pressed. The text is cleared and the input blurred before.
   */
  onCancel?: () => void;
  /**
   * Called after the clear button is pressed.
   */
  onClear?: () => void;
  /**
   * Text shown while the search bar is empty.
   */
  placeholder?: string;
  /**
   * Focuses the input when the search bar is mounted.
   */
  autoFocus?: boolean;
  /**
   * Shows a spinner next to the clear button, for example while the results are being fetched.
   */
  loading?: boolean;
  /**
   * Shows a "Cancel" button that slides in when the input gets focus and stays until it is pressed or the input blurs while empty.
   * Defaults to `true` in iOS design and `false` in Material design.
   */
  showCancelButton?: boolean;
  /**
   * Label of the cancel button.
   */
  cancelText?: string;
  /**
   * Disables the search bar: the input is not editable and the bar is dimmed.
   */
  disabled?: boolean;
  /**
   * Styles of the container (the row with the field and the cancel button).
   */
  style?: StyleProp<ViewStyle>;
  /**
   * Additional styles of the container using the base styles.
   */
  sx?: BaseStyles;
  /**
   * Styles of the field (the rounded background holding the icon, the input and the clear button).
   */
  fieldStyle?: StyleProp<ViewStyle>;
  /**
   * Styles of the text input.
   */
  inputStyle?: StyleProp<TextStyle>;
  /**
   * Visual language of the search bar. Takes precedence over the ThemeProvider `design`.
   */
  design?: Design;
}
