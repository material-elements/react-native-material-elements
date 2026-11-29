import React from 'react';
import { ColorValue, GestureResponderEvent, LayoutRectangle, TouchableOpacityProps, View, ViewProps } from 'react-native';
import { Design } from '../../libraries';
import { MeasureElementRect } from '../../types';
import { BoxProps, ListItemTextProps, TextFieldProps, TextFiledVariation, TextProps } from '../types';

export type SelectedItemsType = Array<Pick<DropDownData, 'id'>>;

/**
 * Defines the structure of data to be displayed in the dropdown.
 */
export interface DropDownData {
  /**
   * Unique identifier for the dropdown item.
   * */
  id: string;

  /**
   * The display title for the dropdown item.
   * */
  title: string;
}

/**
 * Props for the container that renders the list of dropdown items.
 */
export interface DropDownListContainerProps extends ViewProps {
  data: DropDownData[];
  /**
   * Whether the dropdown is open.
   * */
  open?: boolean;

  /**
   * Maximum height of the dropdown container when open.
   * */
  maxHeight?: number;

  /**
   * Callback triggered when the dropdown closes.
   * */
  onClose?: () => void;

  /**
   * Layout rectangle for the input element.
   * */
  inputLayoutRectangle: LayoutRectangle;

  /**
   * The measured dimensions of the dropdown container element.
   * */
  dropDownContainerRect: MeasureElementRect;

  /**
   * Callback triggered when an item is clicked.
   * */
  onItemClicked?: (item: DropDownData) => void;

  /**
   * The currently selected dropdown item, if any.
   * */
  selectedListItems?: SelectedItemsType | null;

  /**
   * Whether to show the selected item in the dropdown list.
   * */
  showSelectedItem?: boolean;

  /**
   * React node to be displayed at the end of each list item.
   * */
  listItemEndAdornment?: React.ReactNode;

  /**
   * React node to be displayed at the start of each list item.
   * */
  listItemStartAdornment?: React.ReactNode;

  /**
   * Color to apply to the active/selected dropdown item.
   * */
  activeItemColor?: ColorValue;

  /**
   * Props for styling the text inside list items.
   * */
  listItemTextProps?: Pick<ListItemTextProps, 'disablePadding' | 'alignItems'>;

  /**
   * Minimum height for each list item in the dropdown.
   * */
  listItemMinHeight?: number;

  /**
   * Whether to display an adornment for the selected item.
   * */
  displaySelectedAdornment?: boolean;

  /**
   * Remove padding from the list item text component.
   */
  disableTextPadding?: boolean;

  /**
   * Allow to select the multiple list items
   */
  multiselect?: boolean;

  /**
   * Optional boolean prop to enable or disable the search functionality
   */
  search?: boolean;

  /**
   * This will appear inside the search input field when it is empty.
   */
  searchPlaceholder?: string;

  /**
   * You can use this to customize the input, such as handling events, styles, or icons.
   */
  searchProps?: TextFieldProps;

  /**
   * The 'children' prop is omitted to prevent accidental overrides of the search input itself.
   */
  searchContainerProps?: Omit<BoxProps, 'children'>;

  /**
   * Dropdown list item test id
   */
  listItemTestId?: string;

  /**
   * Drop down heading
   */
  heading?: string;

  /**
   * Heading props
   */
  headingProps?: Omit<TextProps, 'children'>;

  /**
   * Drop down sub heading
   */
  subHeading?: string;

  /**
   * Heading props
   */
  subHeadingProps?: Omit<TextProps, 'children'>;

  /**
   * Visual design of the component. `ios` renders a rounded iOS menu with a checkmark on the selected item on every platform.
   * Defaults to the `design` of the ThemeProvider, then `material`.
   */
  design?: Design;
}

/**
 * Props for the dropdown component itself.
 * Extends from `View` and omits some props from `DropDownListContainerProps`.
 */
export interface DropDownProps
  extends React.ComponentPropsWithRef<typeof View>,
    Omit<DropDownListContainerProps, 'open' | 'inputLayoutRectangle' | 'dropDownContainerRect' | 'onItemClicked'> {
  /**
   * React node to be displayed at the start of the input field (e.g., an icon).
   * */
  inputStartAdornment?: React.ReactNode;

  /**
   * React node to be displayed at the end of the input field (e.g., an icon).
   * */
  inputEndAdornment?: React.ReactNode;

  /**
   * Placeholder text for the input field when no value is selected.
   * */
  placeholder?: string;

  /**
   * Props for customizing the dropdown list container.
   * */
  listContainerProps?: Omit<DropDownListContainerProps, 'open' | 'onClose' | 'inputLayoutRectangle' | 'dropDownContainerRect'>;

  /**
   * Variation type for the input field, allows different styles or icons.
   * */
  variation?: TextFiledVariation | 'icon';

  /**
   * Callback triggered when the dropdown input field is clicked.
   * */
  onDropDownClicked?: (event: GestureResponderEvent) => void;

  /**
   * Drop down input test id
   */
  dropDownInputTestId?: string;

  /**
   * Test if for input wrapper touchable opacity component.
   */
  inputWrapperTouchableOpacityTestId?: string;

  /**
   * Input wrapper touchable opacity props.
   */
  inputWrapperTouchableOpacityProps?: TouchableOpacityProps;

  /**
   * Used for customizing the dropdown list selection
   */
  multiselectMessage?: string;

  /**
   * Callback triggered when an item is clicked.
   * */
  onItemClicked?: (item: SelectedItemsType) => void;
}
