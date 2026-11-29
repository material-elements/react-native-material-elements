import { ViewStyle } from 'react-native';
import { Design } from '../../libraries/themes/design';
import { Theme } from '../../libraries/themes/theme';
import { BoxProps } from '../Box/Box.types';
import { PortalProps } from '../Portal/Portal.types';
import { TextProps } from '../types';

export interface DialogTitleProps extends TextProps {}
export interface DialogProps extends PortalProps {
  dialogContainerProps?: Omit<BoxProps, 'children'>;
  fullWidth?: boolean;
  maxWidth?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  borderRadius?: number;
  /**
   * Visual design of the dialog. `ios` renders the centered 270pt wide UIAlertController look
   * (title, message, hairline separated full-width actions) on every platform.
   * Takes precedence over the ThemeProvider `design`, the dialog parts (title, content, actions) follow it.
   */
  design?: Design;
}
export interface DialogContainerStylesInterface extends Pick<DialogProps, 'fullWidth' | 'maxWidth' | 'borderRadius'> {
  colors: Theme;
}
export interface DialogContentProps extends BoxProps {
  /** Visual design of the component, defaults to the design of the parent Dialog. */
  design?: Design;
}
export interface DialogActionsProps extends BoxProps {
  dialogActionsContainerStyles?: ViewStyle;
  align?: 'left' | 'right' | 'center';
  /**
   * Visual design of the component, defaults to the design of the parent Dialog.
   * `ios` renders hairline separated full-width actions: side by side for up to two, stacked otherwise.
   */
  design?: Design;
}

export type DialogActionsContainerStylesInterface = Pick<DialogActionsProps, 'align'>;
