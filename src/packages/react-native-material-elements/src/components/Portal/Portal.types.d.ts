import { ModalProps } from 'react-native';
import { BoxProps } from '../Box/Box.types';
import { Origin } from '../../utils';
import { Design } from '../../libraries/themes/design';

/**
 * Represents a portal item with a unique key and the component to render.
 */
export interface Portal {
  /**
   * Unique identifier for the portal.
   */
  key: string;
  /**
   * The content or component to render as a portal.
   */
  component: React.ReactNode;
}

/**
 * Props for the PortalContext, allowing adding and removing portals.
 */
export interface PortalContextProps {
  /**
   * Function to add a portal to the context.
   */
  addPortal: (portal: Portal) => void;
  /**
   * Function to remove a portal from the context.
   */
  removePortal: (key: string) => void;
}

/**
 * Props for the container that wraps the modal content Extends BoxProps for styling flexibility.
 */
export interface ModalContainerProps extends BoxProps {
  /**
   * function which is used to hide the modal.
   */
  onClose?: () => void;

  /**
   * The visible prop determines whether your modal is visible.
   */
  visible?: boolean;

  /**
   * The origin prop determines the origin point of the model container
   */
  origin?: Origin;

  rootWrapperTestID?: string;

  /**
   * Visual design of the component. `ios` renders the iOS dim backdrop on every platform.
   * Takes precedence over the ThemeProvider `design`.
   */
  design?: Design;
}

/**
 * Props for the Portal component that manages portal creation and visibility.
 */
export interface PortalProps extends ModalProps, Pick<ModalContainerProps, 'origin' | 'design'> {
  /**
   * Props for the container around the modal content.
   */
  modalContainerProps?: Omit<ModalContainerProps, 'origin'>;
  /**
   * function which is used to hide the modal
   */
  onClose?: () => void;
}
