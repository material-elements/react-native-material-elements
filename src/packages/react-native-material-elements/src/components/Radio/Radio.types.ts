import React from 'react';
import { GestureResponderEvent, StyleProp, ViewProps, ViewStyle } from 'react-native';
import { Design } from '../../libraries';
import { StyledProps } from '../../libraries/style/styleTypes';
import { DefaultVariationOptions, VariantTypes, VariationThemeConfig } from '../../utils';
import { DividerProps } from '../Divider';
import { TextProps } from '../types';

export type RadioThemeConfig = {
  colors?: VariationThemeConfig<DefaultVariationOptions>;
};

export interface SizeConfig {
  small: number;
  medium: number;
  large: number;
}

export type RadioTypes = keyof SizeConfig;

export interface BaseInterface {
  /**
   * Indicates if the radio button is currently active
   */
  isActive?: boolean;
  /**
   * Duration of the animation in milliseconds
   */
  animationDuration?: number;
  /**
   * Size of the radio button, using keys from SizeConfig
   */
  size?: RadioTypes;
  /**
   * Custom size configuration for different radio button sizes
   */
  sizeConfig?: SizeConfig;
  /**
   * Color to use when the radio button is active
   */
  activeColor?: string;
  /**
   * Used for check the onPress event handler positioning in the top of the container or in the radio element.
   */
  actionType?: 'root' | 'element';
}

export interface RadioOutlineProps extends ViewProps, Omit<BaseInterface, 'size' | 'sizeConfig' | 'activeColor'> {}

export interface RadioCircleProps extends ViewProps, BaseInterface {
  /**
   * Variant type for customizing the appearance of the radio button
   */
  variant?: VariantTypes;
}

export interface RadioProps extends ViewProps, BaseInterface, StyledProps {
  /**
   * Variant type for customizing the appearance of the radio button
   */
  variant?: VariantTypes;
  /**
   * Function to handle press events on the radio button
   */
  onPress?: (event: GestureResponderEvent) => void;
  /**
   * Test id for radio base button
   */
  radioBaseButtonTestId?: string;
  /**
   * Label to display alongside the radio button
   */
  label?: string;
  /**
   * Description text to provide more context for the radio button
   */
  description?: string;
  /**
   * Styles for the container holding the label
   */
  labelContainerStyles?: StyleProp<ViewStyle>;
  /**
   * Additional props for customizing the label text
   */
  labelProps?: Omit<TextProps, 'children'>;
  /**
   * Additional properties for customizing the description text
   */
  descriptionProps?: Omit<TextProps, 'children'>;
  /**
   * Indicates whether the radio button is disabled
   */
  disabled?: boolean;
  /**
   * Custom content to display inside the radio button
   */
  radioItem?: React.ReactNode;
  /**
   * Styles for the container holding the radio item
   */
  radioItemContainerStyles?: StyleProp<ViewStyle>;
  /**
   * Styles for the base button used in the radio button
   */
  baseButtonStyles?: StyleProp<ViewStyle>;
  /**
   * Content to display at the end of the radio button
   */
  adornment?: React.ReactNode;
  /**
   * Styles for the container holding the end adornment
   */
  adornmentContainerStyles?: StyleProp<ViewProps>;
  /**
   * Display the adornment at the end of the radio button of start of the radio button
   */
  adornmentType?: 'start' | 'end';
  /**
   * Show the divider element
   */
  showDivider?: boolean;
  /**
   * Customize the divider component.
   */
  dividerProps?: DividerProps;
  /**
   * Radio item test id
   */
  radioItemTestId?: string;
  /**
   * Visual language of the radio. `ios` renders a list row with a trailing blue checkmark for the selected item on every platform,
   * `adornmentType` is ignored as the checkmark is always trailing. Takes precedence over the ThemeProvider `design`.
   */
  design?: Design;
}
