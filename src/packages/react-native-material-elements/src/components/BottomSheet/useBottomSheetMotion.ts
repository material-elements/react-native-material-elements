import { useCallback, useEffect, useRef, useState } from 'react';
import { Animated, Easing, PanResponder } from 'react-native';
import { useReducedMotion } from '../../hooks';
import { BottomSheetProps } from './BottomSheet.types';
import { clampIndex, getNearestIndex } from './utils';

const VELOCITY_PROJECTION_MS = 200;
const DRAG_THRESHOLD = 4;

interface MotionArgs extends Pick<BottomSheetProps, 'visible' | 'swipeToDismiss' | 'onClose' | 'onSnapChange'> {
  positions: number[];
  sheetHeight: number;
  initialIndex?: number;
}

export const useBottomSheetMotion = ({
  visible,
  positions,
  sheetHeight,
  initialIndex = 0,
  swipeToDismiss = true,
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

  const stepSnap = useCallback((delta: number) => snapToIndex(indexRef.current + delta), [snapToIndex]);

  return { mounted, translateY, panHandlers: panResponder.panHandlers, stepSnap };
};
