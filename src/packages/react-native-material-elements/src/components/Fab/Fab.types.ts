import React from 'react';
import { ColorValue, StyleProp, TextStyle, ViewStyle } from 'react-native';
import { BaseStyles } from '../../libraries/style/styleTypes';
import { Design } from '../../libraries/themes/design';
import { VariantTypes } from '../../utils';
import { BaseButtonProps } from '../Button/Button.types';

export type FabSize = 'small' | 'medium' | 'large';

export type FabPosition = 'bottomRight' | 'bottomLeft' | 'bottomCenter' | 'none';

export type FabIconState = {
  /** Color of the content of the button, use it to tint the icon. */
  color: string;
};

/**
 * An icon node, or a function that receives the content color of the button and returns the icon node.
 */
export type FabIcon = React.ReactNode | ((state: FabIconState) => React.ReactNode);

export interface FabProps
  extends Omit<BaseButtonProps, 'children' | 'style' | 'sx' | 'disableRipple' | 'rippleProps' | 'rippleEdge' | 'fullWidth'> {
  /**
   * Icon of the button.
   */
  icon?: FabIcon;
  /**
   * Label of the button. Providing it renders the extended version of the button (icon and label).
   */
  label?: string;
  /**
   * Size of the button.
   */
  size?: FabSize;
  /**
   * Theme color of the button.
   */
  color?: VariantTypes;
  /**
   * Background color of the button. Takes precedence over `color`.
   */
  backgroundColor?: ColorValue;
  /**
   * Color of the label. The icon receives it through the `icon` function.
   */
  contentColor?: string;
  /**
   * Where the button floats inside its parent. `none` renders it in the normal layout flow.
   */
  position?: FabPosition;
  /**
   * Distance in dp between the button and the edges of its parent when it is positioned.
   */
  offset?: number;
  /**
   * Disables the button.
   */
  disabled?: boolean;
  /**
   * Called when the button is pressed.
   */
  onPress?: BaseButtonProps['onPress'];
  /**
   * Styles of the element positioning the button. Use it to move the button, for example `{ bottom: 80 }`.
   */
  style?: StyleProp<ViewStyle>;
  /**
   * Additional styles of the positioning element using the base styles.
   */
  sx?: BaseStyles;
  /**
   * Styles of the pressable surface of the button.
   */
  buttonStyle?: StyleProp<ViewStyle>;
  /**
   * Styles of the label.
   */
  labelStyle?: StyleProp<TextStyle>;
  /**
   * Visual language of the button. Takes precedence over the ThemeProvider `design`.
   */
  design?: Design;
}
