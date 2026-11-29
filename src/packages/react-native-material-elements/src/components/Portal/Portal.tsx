import React from 'react';
import { Modal } from 'react-native';
import { ModalContainer } from './ModalContainer';
import { PortalProps } from './Portal.types';

export const Portal: React.FC<PortalProps> = ({ children, visible, modalContainerProps, origin, onClose, design, ...props }) => {
  return (
    <Modal transparent animationType="slide" visible={visible} onRequestClose={onClose} {...props}>
      <ModalContainer onClose={onClose} visible={visible} origin={origin} design={design} {...modalContainerProps}>
        {children}
      </ModalContainer>
    </Modal>
  );
};
