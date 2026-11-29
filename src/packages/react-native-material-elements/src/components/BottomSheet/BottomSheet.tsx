import React, { forwardRef, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AccessibilityActionEvent,
  Animated,
  Easing,
  Modal,
  PanResponder,
  Pressable,
  SafeAreaView,
  StyleSheet,
  useWindowDimensions,
  View,
} from 'react-native';
import { useReducedMotion } from '../../hooks';
import { useDesign, useIOSColors, useThemeColorsSelector } from '../../libraries';
import { generateElementStyles } from '../../utils';
import { Text } from '../Typography';
import {
  BOTTOM_SHEET_SCRIM,
  iosHandleStyle,
  iosSheetStyle,
  iosTitleStyle,
  materialHandleStyle,
  materialSheetStyle,
  materialTitleStyle,
  styles,
} from './BottomSheet.styles';
import { BottomSheetProps } from './BottomSheet.types';
import { clampIndex, getNearestIndex, resolveSnapHeights } from './utils';

const VELOCITY_PROJECTION_MS = 200;
const HANDLE_ACTIONS = [{ name: 'increment' }, { name: 'decrement' }];
const HANDLE_HIT_SLOP = { top: 20, bottom: 20, left: 6, right: 6 };
const DRAG_THRESHOLD = 4;

interface MotionArgs
  extends Required<Pick<BottomSheetProps, 'visible' | 'swipeToDismiss'>>,
    Pick<BottomSheetProps, 'onClose' | 'onSnapChange'> {
  positions: number[];
  sheetHeight: number;
  initialIndex: number;
}

const useBottomSheetMotion = ({
  visible,
  positions,
  sheetHeight,
  initialIndex,
  swipeToDismiss,
  onClose,
  onSnapChange,
}: MotionArgs) => {
  const reduceMotion = useReducedMotion();
  const [mounted, setMounted] = useState(visible);
  const [translateY] = useState(() => new Animated.Value(sheetHeight));
  const indexRef = useRef(clampIndex(initialIndex, positions.length));
  const wasOpen = useRef(false);
  const startY = useRef(0);
  const latest = useRef({ positions, sheetHeight, swipeToDismiss, onClose, onSnapChange });
  latest.current = { positions, sheetHeight, swipeToDismiss, onClose, onSnapChange };

  const animateTo = useCallback(
    (toValue: number, callback?: Animated.EndCallback) => {
      Animated.timing(translateY, {
        toValue,
        duration: reduceMotion ? 0 : 250,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }).start(callback);
    },
    [translateY, reduceMotion],
  );

  const snapToIndex = useCallback(
    (index: number) => {
      const { positions: points, onSnapChange: notify } = latest.current;
      const next = clampIndex(index, points.length);
      if (next !== indexRef.current) {
        indexRef.current = next;
        notify?.(next);
      }
      animateTo(points[next]);
    },
    [animateTo],
  );

  const settle = (y: number, velocity: number) => {
    const { positions: points, sheetHeight: closedY, swipeToDismiss: canDismiss, onClose: close } = latest.current;
    const targets = canDismiss ? [...points, closedY] : points;
    const target = getNearestIndex(targets, y + velocity * VELOCITY_PROJECTION_MS);

    if (target < points.length) {
      snapToIndex(target);
      return;
    }
    close?.();
    // Snaps back when the parent keeps the sheet visible, a hide request overrides this animation
    animateTo(points[indexRef.current]);
  };

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, { dx, dy }) => Math.abs(dy) > DRAG_THRESHOLD && Math.abs(dy) > Math.abs(dx),
      onPanResponderGrant: () =>
        translateY.stopAnimation(value => {
          startY.current = value;
        }),
      onPanResponderMove: (_, { dy }) =>
        translateY.setValue(Math.min(Math.max(startY.current + dy, 0), latest.current.sheetHeight)),
      onPanResponderRelease: (_, { dy, vy }) => settle(startY.current + dy, vy),
      onPanResponderTerminate: (_, { dy }) => settle(startY.current + dy, 0),
    }),
  ).current;

  const positionsKey = positions.join(',');

  useEffect(() => {
    if (visible) {
      setMounted(true);
    }
  }, [visible]);

  useEffect(() => {
    if (!visible) {
      wasOpen.current = false;
      if (mounted) {
        animateTo(latest.current.sheetHeight, ({ finished }) => finished && setMounted(false));
      }
      return;
    }
    if (!mounted) {
      return;
    }
    if (!wasOpen.current) {
      wasOpen.current = true;
      indexRef.current = clampIndex(initialIndex, latest.current.positions.length);
      translateY.setValue(latest.current.sheetHeight);
    }
    animateTo(latest.current.positions[clampIndex(indexRef.current, latest.current.positions.length)]);
  }, [visible, mounted, positionsKey, sheetHeight, initialIndex, animateTo, translateY]);

  return { mounted, translateY, panHandlers: panResponder.panHandlers, snapToIndex, indexRef };
};

export const BottomSheet = forwardRef<View, BottomSheetProps>(
  (
    {
      visible,
      onClose,
      snapPoints,
      initialSnapIndex = 0,
      onSnapChange,
      dismissOnBackdropPress = true,
      swipeToDismiss = true,
      showHandle = true,
      title,
      children,
      style,
      sx,
      testID = 'bottom-sheet',
      design: designProp,
      ...props
    },
    ref,
  ) => {
    const design = useDesign(designProp);
    const colors = useThemeColorsSelector();
    const iosColors = useIOSColors();
    const { height: windowHeight } = useWindowDimensions();
    const isIOS = design === 'ios';

    const snapKey = snapPoints?.join(',');
    // eslint-disable-next-line react-hooks/exhaustive-deps
    const heights = useMemo(() => resolveSnapHeights(snapPoints, windowHeight), [snapKey, windowHeight]);
    const sheetHeight = heights[heights.length - 1];
    const positions = useMemo(() => heights.map(height => sheetHeight - height), [heights, sheetHeight]);
    const sxStyle = useMemo(() => (sx ? generateElementStyles(sx) : undefined), [sx]);

    const { mounted, translateY, panHandlers, snapToIndex, indexRef } = useBottomSheetMotion({
      visible,
      positions,
      sheetHeight,
      initialIndex: initialSnapIndex,
      swipeToDismiss,
      onClose,
      onSnapChange,
    });

    const close = () => onClose?.();
    const backdropOpacity = translateY.interpolate({ inputRange: [0, sheetHeight], outputRange: [1, 0], extrapolate: 'clamp' });

    const onAccessibilityAction = ({ nativeEvent }: AccessibilityActionEvent) => {
      if (nativeEvent.actionName === 'increment') {
        snapToIndex(indexRef.current + 1);
      } else if (nativeEvent.actionName === 'decrement') {
        snapToIndex(indexRef.current - 1);
      }
    };

    const handle = showHandle ? (
      <View
        testID={`${testID}-handle`}
        accessible
        accessibilityRole="adjustable"
        accessibilityLabel="Drag handle"
        accessibilityHint="Swipe up or down to resize the sheet"
        hitSlop={HANDLE_HIT_SLOP}
        accessibilityActions={HANDLE_ACTIONS}
        onAccessibilityAction={onAccessibilityAction}
        style={[
          isIOS ? styles.iosHandle : styles.materialHandle,
          isIOS ? iosHandleStyle(iosColors) : materialHandleStyle(colors),
        ]}
      />
    ) : null;

    const heading = title ? (
      <View style={isIOS ? styles.iosTitle : styles.materialTitle}>
        <Text
          design={design}
          variation="h4"
          accessibilityRole="header"
          testID={`${testID}-title`}
          style={isIOS ? iosTitleStyle(iosColors) : materialTitleStyle(colors)}>
          {title}
        </Text>
      </View>
    ) : null;

    return (
      <Modal transparent statusBarTranslucent animationType="none" visible={mounted} onRequestClose={close}>
        <View style={styles.root} accessibilityViewIsModal onAccessibilityEscape={close} testID={`${testID}-root`}>
          <Animated.View
            style={[
              StyleSheet.absoluteFill,
              { backgroundColor: isIOS ? iosColors.overlay : BOTTOM_SHEET_SCRIM, opacity: backdropOpacity },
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
            testID={`${testID}-wrapper`}
            style={[styles.wrapper, { height: sheetHeight, transform: [{ translateY }] }]}
            {...panHandlers}>
            <View
              ref={ref}
              testID={testID}
              role="dialog"
              style={[
                styles.sheet,
                isIOS ? iosSheetStyle(iosColors) : [styles.materialSheet, materialSheetStyle(colors)],
                style,
                sxStyle,
              ]}
              {...props}>
              {handle}
              {heading}
              <SafeAreaView style={styles.content}>{children}</SafeAreaView>
            </View>
          </Animated.View>
        </View>
      </Modal>
    );
  },
);

BottomSheet.displayName = 'BottomSheet';
