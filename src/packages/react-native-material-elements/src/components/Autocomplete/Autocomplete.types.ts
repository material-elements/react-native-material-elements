import React from 'react';
import { StyleProp, ViewStyle } from 'react-native';
import { BaseStyles } from '../../libraries/style/styleTypes';
import { Design } from '../../libraries/themes/design';
import { TextFieldProps } from '../TextField/Input.types';

export type AutocompleteInputChangeReason = 'input' | 'select' | 'clear' | 'reset';

export type AutocompleteRenderOptionState = {
  /** Whether the option is the selected `value`. */
  selected: boolean;
  /** Index of the option in the filtered list. */
  index: number;
};

export type AutocompleteFilterState = {
  /** Text currently typed in the input. */
  inputValue: string;
};

export interface AutocompleteProps<T = string>
  extends Omit<
    TextFieldProps,
    'value' | 'defaultValue' | 'onChange' | 'onChangeText' | 'style' | 'startAdornment' | 'endAdornment' | 'ref'
  > {
  /**
   * Suggestions the user can pick from. Strings, or any object when `getOptionLabel` is provided.
   */
  options: T[];
  /**
   * Selected option. Makes the selection controlled, `null` means nothing is selected.
   */
  value?: T | null;
  /**
   * Option selected initially when the selection is uncontrolled.
   */
  defaultValue?: T | null;
  /**
   * Text of the input. Makes the text controlled.
   */
  inputValue?: string;
  /**
   * Text initially shown when the text is uncontrolled. Defaults to the label of `defaultValue`.
   */
  defaultInputValue?: string;
  /**
   * Called when the text changes: typed by the user (`input`), set by a selection (`select`), cleared with the clear button (`clear`)
   * or synced to the label of a new `value` (`reset`).
   */
  onInputChange?: (text: string, reason: AutocompleteInputChangeReason) => void;
  /**
   * Called when the user picks an option from the list.
   */
  onSelect?: (option: T, index: number) => void;
  /**
   * Called when the selection changes: with the picked option, or `null` when the user clears the input with the clear button.
   */
  onChange?: (option: T | null) => void;
  /**
   * Called with the typed text when the user submits from the keyboard. Useful together with `freeSolo`.
   */
  onSubmit?: (text: string) => void;
  /**
   * Text of an option. Defaults to the option itself for strings and numbers, and to its `label` property for objects.
   */
  getOptionLabel?: (option: T) => string;
  /**
   * Unique key of an option, defaults to its label.
   */
  getOptionKey?: (option: T, index: number) => string;
  /**
   * Decides whether an option is the selected `value`. Defaults to `===` or an equal label.
   */
  isOptionEqualToValue?: (option: T, value: T) => boolean;
  /**
   * Returns the options to show. Defaults to a case-insensitive "label contains the text" filter.
   * Pass `(options) => options` to disable the filtering, for example when the options come from a server.
   */
  filterOptions?: (options: T[], state: AutocompleteFilterState) => T[];
  /**
   * Custom content of an option row.
   */
  renderOption?: (option: T, state: AutocompleteRenderOptionState) => React.ReactNode;
  /**
   * Lets the user enter any text: the list never shows `noOptionsText` and the text is not tied to an option.
   */
  freeSolo?: boolean;
  /**
   * Shows `loadingText` in the list and a spinner in the input.
   */
  loading?: boolean;
  /**
   * Text shown in the list while `loading`.
   */
  loadingText?: string;
  /**
   * Text shown when the text matches no option.
   */
  noOptionsText?: string;
  /**
   * Opens the list when the input gets focus. When `false` the list opens once the user types.
   */
  openOnFocus?: boolean;
  /**
   * Shows a clear button while the input has text.
   */
  clearable?: boolean;
  /**
   * Accessibility label of the clear button.
   */
  clearAccessibilityLabel?: string;
  /**
   * Maximum number of options rendered in the list.
   */
  maxOptions?: number;
  /**
   * Maximum height of the list, it scrolls beyond it.
   */
  listMaxHeight?: number;
  /**
   * Disables the input.
   */
  disabled?: boolean;
  /**
   * Icon shown at the start of the input.
   */
  startIcon?: TextFieldProps['startAdornment'];
  /**
   * Icon shown at the end of the input, after the clear button.
   */
  endIcon?: TextFieldProps['endAdornment'];
  /**
   * Styles of the container holding the input and the list.
   */
  style?: StyleProp<ViewStyle>;
  /**
   * Additional styles of the container using the base styles.
   */
  sx?: BaseStyles;
  /**
   * Styles of the suggestion list.
   */
  listStyle?: StyleProp<ViewStyle>;
  /**
   * Styles of each option row.
   */
  optionStyle?: StyleProp<ViewStyle>;
  /**
   * Visual language of the input and the list. Takes precedence over the ThemeProvider `design`.
   */
  design?: Design;
}
