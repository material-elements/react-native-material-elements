import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Animated, DeviceEventEmitter, PanResponder } from 'react-native';
import { useReducedMotion } from '../../hooks';
import { HIDE_TOAST_MESSAGE, SHOW_TOAST_MESSAGE } from './constants';
import { ToastOptions, ToastPosition } from './Toast.types';

const SWIPE_DISTANCE = 40;
const SWIPE_VELOCITY = 0.5;
const DRAG_THRESHOLD = 4;

interface ToastControllerArgs {
  defaultPosition: ToastPosition;
  defaultDuration: number;
  defaultSwipe: boolean;
}

/** Listens to `toast.show` / `toast.hide`, owns the visibility timer and the enter, exit and swipe animations. */
export const useToastController = ({ defaultPosition, defaultDuration, defaultSwipe }: ToastControllerArgs) => {
  const [options, setOptions] = useState<ToastOptions | null>(null);
  const [progress] = useState(() => new Animated.Value(0));
  const [dragY] = useState(() => new Animated.Value(0));
  const current = useRef<ToastOptions | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>();
  const durationRef = useRef(defaultDuration);
  durationRef.current = defaultDuration;
  const reduceMotion = useReducedMotion();
  const reduceMotionRef = useRef(reduceMotion);
  reduceMotionRef.current = reduceMotion;

  const position = options?.position ?? defaultPosition;
  const swipeEnabled = options?.swipeToDismiss ?? defaultSwipe;

  const clearTimer = useCallback(() => {
    if (timer.current !== undefined) {
      clearTimeout(timer.current);
    }
    timer.current = undefined;
  }, []);

  const hide = useCallback(() => {
    clearTimer();
    const active = current.current;
    if (!active) {
      return;
    }
    current.current = null;
    Animated.timing(progress, { toValue: 0, duration: reduceMotionRef.current ? 0 : 200, useNativeDriver: true }).start(
      ({ finished }) => {
        if (finished) {
          setOptions(previous => (previous === active ? null : previous));
        }
      },
    );
    active.onHide?.();
  }, [clearTimer, progress]);

  const scheduleHide = useCallback(
    (duration: number) => {
      clearTimer();
      if (duration > 0 && Number.isFinite(duration)) {
        timer.current = setTimeout(hide, duration);
      }
    },
    [clearTimer, hide],
  );

  const show = useCallback(
    (next: ToastOptions) => {
      current.current?.onHide?.();
      current.current = next;
      setOptions(next);
      scheduleHide(next.duration ?? durationRef.current);
    },
    [scheduleHide],
  );

  useEffect(() => {
    if (options && options === current.current) {
      dragY.setValue(0);
      progress.setValue(0);
      Animated.timing(progress, { toValue: 1, duration: reduceMotionRef.current ? 0 : 250, useNativeDriver: true }).start();
    }
  }, [options, progress, dragY]);

  useEffect(() => {
    const showSubscription = DeviceEventEmitter.addListener(SHOW_TOAST_MESSAGE, show);
    const hideSubscription = DeviceEventEmitter.addListener(HIDE_TOAST_MESSAGE, hide);

    return () => {
      showSubscription.remove();
      hideSubscription.remove();
      clearTimer();
    };
  }, [show, hide, clearTimer]);

  const panResponder = useMemo(() => {
    const direction = position === 'top' ? -1 : 1;

    return PanResponder.create({
      onMoveShouldSetPanResponder: (_, { dx, dy }) =>
        swipeEnabled && Math.abs(dy) > DRAG_THRESHOLD && Math.abs(dy) > Math.abs(dx),
      onPanResponderGrant: clearTimer,
      onPanResponderMove: (_, { dy }) => dragY.setValue(direction * Math.max(direction * dy, 0)),
      onPanResponderRelease: (_, { dy, vy }) => {
        if (direction * dy > SWIPE_DISTANCE || direction * vy > SWIPE_VELOCITY) {
          hide();
          return;
        }
        Animated.spring(dragY, { toValue: 0, useNativeDriver: true }).start();
        scheduleHide(current.current?.duration ?? durationRef.current);
      },
    });
  }, [position, swipeEnabled, dragY, hide, clearTimer, scheduleHide]);

  return { options, position, progress, dragY, panHandlers: panResponder.panHandlers };
};
