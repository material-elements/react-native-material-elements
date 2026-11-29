import React, { useRef } from 'react';
import {
  Animated,
  Modal,
  PanResponder,
  Pressable,
  SafeAreaView,
  StyleProp,
  StyleSheet,
  View,
  ViewProps,
  ViewStyle,
} from 'react-native';
import { DrawerAnchor } from './Drawer.types';
import { styles } from './Drawer.styles';
import { clamp } from './utils';
import { useDrawerPresence } from './useDrawerPresence';

const DRAG_THRESHOLD = 4;
const VELOCITY_PROJECTION_MS = 200;

export interface DrawerBodyProps {
  open: boolean;
  onClose?: () => void;
  anchor: DrawerAnchor;
  panelWidth: number;
  panelStyle: StyleProp<ViewStyle>;
  panelRef: React.Ref<View>;
  testID: string;
  viewProps: ViewProps;
  children?: React.ReactNode;
  scrimColor?: string;
  dismissOnBackdropPress?: boolean;
  swipeToClose?: boolean;
}

export const TemporaryDrawer: React.FC<DrawerBodyProps> = ({
  open,
  onClose,
  anchor,
  panelWidth,
  panelStyle,
  panelRef,
  testID,
  viewProps,
  children,
  scrimColor,
  dismissOnBackdropPress = true,
  swipeToClose = true,
}) => {
  const { mounted, progress } = useDrawerPresence(open, true);
  const startProgress = useRef(1);
  const latest = useRef({ anchor, panelWidth, swipeToClose, onClose });
  latest.current = { anchor, panelWidth, swipeToClose, onClose };

  const progressAt = (dx: number) => {
    const { anchor: side, panelWidth: width } = latest.current;
    return clamp(startProgress.current + ((side === 'left' ? 1 : -1) * dx) / width, 0, 1);
  };

  const settle = (dx: number, vx: number) => {
    if (progressAt(dx + vx * VELOCITY_PROJECTION_MS) < 0.5) {
      latest.current.onClose?.();
    }
    // Springs back when the parent keeps the drawer open, a close request overrides this animation
    Animated.timing(progress, { toValue: 1, duration: 200, useNativeDriver: true }).start();
  };

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, { dx, dy }) =>
        latest.current.swipeToClose &&
        Math.abs(dx) > DRAG_THRESHOLD &&
        Math.abs(dx) > Math.abs(dy) &&
        (latest.current.anchor === 'left' ? dx < 0 : dx > 0),
      onPanResponderGrant: () =>
        progress.stopAnimation(value => {
          startProgress.current = value;
        }),
      onPanResponderMove: (_, { dx }) => progress.setValue(progressAt(dx)),
      onPanResponderRelease: (_, { dx, vx }) => settle(dx, vx),
      onPanResponderTerminate: (_, { dx }) => settle(dx, 0),
    }),
  ).current;

  const close = () => onClose?.();
  const hiddenX = anchor === 'left' ? -panelWidth : panelWidth;
  const translateX = progress.interpolate({ inputRange: [0, 1], outputRange: [hiddenX, 0] });

  return (
    <Modal transparent statusBarTranslucent animationType="none" visible={mounted} onRequestClose={close}>
      <View
        style={[styles.root, anchor === 'left' ? styles.rootLeft : styles.rootRight]}
        accessibilityViewIsModal
        onAccessibilityEscape={close}
        testID={`${testID}-root`}>
        <Animated.View style={[StyleSheet.absoluteFill, { backgroundColor: scrimColor, opacity: progress }]}>
          <Pressable
            testID={`${testID}-backdrop`}
            style={StyleSheet.absoluteFill}
            accessible={dismissOnBackdropPress}
            accessibilityRole="button"
            accessibilityLabel="Close drawer"
            onPress={dismissOnBackdropPress ? close : undefined}
          />
        </Animated.View>
        <Animated.View
          testID={`${testID}-wrapper`}
          style={[styles.temporaryWrapper, { width: panelWidth, transform: [{ translateX }] }]}
          {...panResponder.panHandlers}>
          <View ref={panelRef} testID={testID} style={[styles.panel, panelStyle]} {...viewProps}>
            <SafeAreaView style={styles.content}>{children}</SafeAreaView>
          </View>
        </Animated.View>
      </View>
    </Modal>
  );
};
