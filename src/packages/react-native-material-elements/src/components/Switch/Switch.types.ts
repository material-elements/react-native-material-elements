import React from 'react';
import { TouchableWithoutFeedback, ViewStyle } from 'react-native';
import { Design } from '../../libraries';
import { BaseStyles } from '../../libraries/style/styleTypes';
import { ThemedIconProp } from '../../hooks';
import { DefaultVariationOptions, VariantTypes, VariationThemeConfig } from '../../utils';

export type SwitchThemeConfig = {
  colors?: VariationThemeConfig<DefaultVariationOptions>;
};

/**
 * Define a union type for the possible size of a switch component
 */
export type SwitchSize = 'small' | 'medium' | 'large';

export type SwitchType = 'ios' | 'android';

export interface SwitchProps extends Omit<React.ComponentPropsWithoutRef<typeof TouchableWithoutFeedback>, 'onPress' | 'style'> {
  /**
   * Callback function that is called when the switch is toggled.
   */
  onToggle?: () => void;

  /**
   * Duration of the toggle animation in milliseconds.
   * Controls how long the animation takes to transition from one state to another. Defaults to 200ms.
   */
  toggleDuration?: number;

  /**
   * Override root toggle duration config
   */
  overrideRootToggleDuration?: boolean;

  /**
   * Duration of the toggle wrapper animation in milliseconds.
   * Controls how long the animation takes to transition from one state to another. Defaults to 200ms.
   */
  toggleWrapperBgDuration?: number;

  /**
   * Override root toggle bg duration config
   */
  overrideRootToggleBgDuration?: boolean;

  /**
   * Active background color of the switch component
   */
  wrapperDefaultBgColor?: string;

  /**
   * Default background color of the switch component
   */
  wrapperActiveBgColor?: string;

  /**
   * Custom styles for the thumb (the movable part) of the switch.
   * Accepts a style object to customize the appearance of the thumb.
   */
  thumbStyles?: ViewStyle;

  /**
   * Custom styles for the switch container.
   * Accepts a style object to customize the appearance of the switch container.
   */
  style?: ViewStyle;

  /**
   * Additional styles that can be applied to the switch component.
   * This property allows for the inclusion of any base styles, making the component more flexible.
   */
  sx?: BaseStyles;

  /**
   * including 'primary', 'secondary', 'success', 'error', 'info', or 'warning'.
   */
  variant?: VariantTypes;

  /**
   * including 'small', 'medium', 'large',
   */
  size?: SwitchSize;

  /**
   * testID for the switch container
   */
  containerTestID?: string;

  /**
   * testID for the switch thumb
   */
  thumbTestID?: string;

  /**
   * Active state of the switch
   */
  isActive?: boolean;

  /**
   * Switch type
   */
  type?: SwitchType;

  /**
   * Thumb icon
   */
  thumbIcon?: ThemedIconProp;

  /**
   * Visual language of the switch. `ios` renders the native iOS switch (51x31 green track, white thumb with shadow) on every platform.
   * Takes precedence over the ThemeProvider `design`.
   */
  design?: Design;
}

export interface GetSwitchSizesArgs extends Pick<SwitchProps, 'size' | 'type'> {}
