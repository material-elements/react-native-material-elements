import React from 'react';
import { ActivityIndicatorProps, StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import { Design, gray, useDesign, useIOSColors } from '../../libraries';
import { ActivityIndicator } from '../ActivityIndicator';
import { Portal } from '../Portal';
import { PortalProps } from '../types';

export interface BackdropProps extends PortalProps {
  childWrapperContainerStyles?: StyleProp<ViewStyle>;
  activityIndicatorTestId?: string;
  activityIndicatorProps?: ActivityIndicatorProps;
  /**
   * Visual design of the component. `ios` renders the iOS dim with a white iOS spinner on every platform.
   * Takes precedence over the ThemeProvider `design`.
   */
  design?: Design;
}

export const Backdrop: React.FC<BackdropProps> = ({
  visible,
  onClose,
  modalContainerProps,
  animationType = 'fade',
  childWrapperContainerStyles,
  children,
  activityIndicatorTestId,
  activityIndicatorProps,
  design: designProp,
  ...props
}) => {
  const { style, ...rest } = modalContainerProps || {};
  const design = useDesign(designProp);
  const iosColors = useIOSColors();

  return (
    <Portal
      design={design}
      visible={visible}
      animationType={animationType}
      modalContainerProps={{
        style: StyleSheet.flatten([styles.backDropContainer, style]),
        ...rest,
      }}
      onClose={onClose}
      {...props}>
      <View style={childWrapperContainerStyles}>
        {children ?? (
          <ActivityIndicator
            testID={activityIndicatorTestId}
            size="large"
            color={design === 'ios' ? iosColors.white : gray[50]}
            design={design}
            {...activityIndicatorProps}
          />
        )}
      </View>
    </Portal>
  );
};

const styles = StyleSheet.create({
  backDropContainer: {
    display: 'flex',
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
  },
});
