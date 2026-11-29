import { GestureResponderEvent } from 'react-native';
import { VariantTypes } from '../../utils';
import { TextProps } from '../Typography/Text.types';

export interface LinkProps extends Omit<TextProps, 'onPress' | 'isActive' | 'activeColor' | 'error' | 'errorColor'> {
  /**
   * URL opened with `Linking.openURL` when the link is pressed and no `onPress` is provided.
   */
  href?: string;
  /**
   * Called when the link is pressed. When provided it replaces the default behaviour of opening the `href`.
   */
  onPress?: (event: GestureResponderEvent) => void;
  /**
   * Called when the `href` could not be opened.
   */
  onOpenError?: (error: unknown) => void;
  /**
   * Underlines the link. Defaults to `true` in Material design and `false` in iOS design.
   */
  underline?: boolean;
  /**
   * Theme color of the link. Material design uses the theme palette, iOS design maps it on the iOS system colors
   * (`primary` and `secondary` are systemBlue). Ignored when `color` is set.
   */
  variant?: VariantTypes;
  /**
   * Disables the link: it is dimmed and not pressable.
   */
  disabled?: boolean;
}
