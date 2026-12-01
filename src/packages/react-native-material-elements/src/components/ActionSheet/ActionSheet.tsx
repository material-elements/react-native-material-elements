import React, { forwardRef, useState } from 'react';
import { Animated, Modal, Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';
import { useDesign, useIOSColors } from '../../libraries';
import { ActionSheetProps } from './ActionSheet.types';
import { ACTION_SHEET_SCRIM, styles } from './ActionSheet.styles';
import { ActionSheetContent } from './ActionSheetContent';
import { usePresence } from './usePresence';

export const ActionSheet = forwardRef<View, ActionSheetProps>(
  ({ visible, onClose, dismissOnBackdropPress = true, testID = 'action-sheet', design: designProp, ...props }, ref) => {
    const design = useDesign(designProp);
    const iosColors = useIOSColors();
    const { height: windowHeight } = useWindowDimensions();
    const { mounted, progress } = usePresence(visible);
    const [sheetHeight, setSheetHeight] = useState(0);

    const translateY = progress.interpolate({ inputRange: [0, 1], outputRange: [sheetHeight || windowHeight, 0] });

    const close = () => onClose?.();

    return (
      <Modal transparent statusBarTranslucent animationType="none" visible={mounted} onRequestClose={close}>
        <View style={styles.root} accessibilityViewIsModal testID={`${testID}-root`}>
          <Animated.View
            style={[
              StyleSheet.absoluteFill,
              { backgroundColor: design === 'ios' ? iosColors.overlay : ACTION_SHEET_SCRIM, opacity: progress },
            ]}>
            <Pressable
              testID={`${testID}-backdrop`}
              style={StyleSheet.absoluteFill}
              accessible={dismissOnBackdropPress}
              accessibilityRole="button"
              accessibilityLabel="Close"
              onPress={dismissOnBackdropPress ? close : undefined}
            />
          </Animated.View>
          <Animated.View
            style={{ transform: [{ translateY }] }}
            onLayout={event => setSheetHeight(event.nativeEvent.layout.height)}>
            <ActionSheetContent ref={ref} onClose={onClose} testID={testID} design={design} {...props} />
          </Animated.View>
        </View>
      </Modal>
    );
  },
);

ActionSheet.displayName = 'ActionSheet';
