import React from 'react';
import { View, ViewStyle } from 'react-native';
import { Design } from '../../libraries/themes/design';
import { BaseStyles, StyledProps } from '../../libraries/style/styleTypes';

export interface BoxProps extends React.ComponentPropsWithRef<typeof View>, StyledProps {
  /**
   * Custom styles to apply to the Box component.
   */
  sx?: BaseStyles;
  /**
   * The content to be rendered inside the Box component.
   */
  children?: React.ReactNode;

  /**
   * Property for whether the component is animated view or normal view.
   */
  animatedView?: boolean;

  /**
   * Visual language used by the components. Box is purely structural so it has no visual effect,
   * the prop is accepted (and not forwarded to the native view) so `design` can be spread uniformly across components.
   */
  design?: Design;
}

/**
 * Defines the possible values for the maximum width of the Container component.
 */
export type ContainerMaxWidth = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export interface ContainerProps extends React.ComponentPropsWithRef<typeof View>, StyledProps {
  /**
   * Custom styles to apply to the Container component.
   */
  sx?: BaseStyles;
  /**
   * The maximum width of the Container. One of 'xs', 'sm', 'md', 'lg', or 'xl'.
   */
  maxWidth?: ContainerMaxWidth;
  /**
   * If true, disables the default padding (gutters) of the Container.
   */
  disableGutters?: boolean;

  /**
   * Custom styles to apply to the Container wrapper component.
   */
  containerStyles?: ViewStyle;

  /**
   * View flex style
   */
  flex?: number;

  /**
   * Visual language used by the components. Box is purely structural so it has no visual effect,
   * the prop is accepted (and not forwarded to the native view) so `design` can be spread uniformly across components.
   */
  design?: Design;
}

export interface GenerateContainerWrapperStylesProps extends Pick<ContainerProps, 'flex'> {}
export interface GenerateContainerStylesProps extends Pick<ContainerProps, 'maxWidth' | 'disableGutters' | 'flex'> {}
