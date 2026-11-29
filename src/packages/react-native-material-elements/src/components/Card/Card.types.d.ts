import React from 'react';
import { View } from 'react-native';
import { Design } from '../../libraries/themes/design';
import { BaseStyles, StyledProps } from '../../libraries/style/styleTypes';
import { BaseButtonProps } from '../Button/Button.types';
import { ImageProps } from '../Image/Image.types';

/**
 * `CardVariations` represents the various styles a card component can have, including 'outlined' or undefined.
 */
export type CardVariations = 'outlined' | undefined;

/**
 * `CardProps` defines the properties that can be passed to a card component.
 * Extends various style interfaces for flexibility in styling.
 */
export interface CardProps extends React.ComponentPropsWithRef<typeof View>, StyledProps {
  sx?: BaseStyles;
  /**
   * Variation of the card, such as 'outlined'.
   */
  variation?: CardVariations;
  /**
   * Visual language of the card. `ios` renders a rounded, softly shadowed surface like the native iOS look.
   * Falls back to the ThemeProvider `design`, then `material`.
   */
  design?: Design;
}

export type CardMediaProps = ImageProps;

export interface CardHeaderProps extends React.ComponentPropsWithRef<typeof View>, StyledProps {
  sx?: BaseStyles;
  /**
   * Visual language of the component. Falls back to the ThemeProvider `design`, then `material`.
   */
  design?: Design;
}

export type CardContentProps = CardHeaderProps;
export type CardActionProps = BaseButtonProps;
