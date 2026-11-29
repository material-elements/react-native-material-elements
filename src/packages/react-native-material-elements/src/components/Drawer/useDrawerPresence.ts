import { useEffect, useState } from 'react';
import { Animated, Easing } from 'react-native';
import { useReducedMotion } from '../../hooks';

/** Keeps the drawer mounted while the exit animation runs and exposes the 0 (closed) -> 1 (open) progress. */
export const useDrawerPresence = (open: boolean, useNativeDriver: boolean) => {
  const reduceMotion = useReducedMotion();
  const [mounted, setMounted] = useState(open);
  const [progress] = useState(() => new Animated.Value(0));

  useEffect(() => {
    if (open) {
      setMounted(true);
    }
  }, [open]);

  useEffect(() => {
    if (!open && !mounted) {
      return;
    }
    Animated.timing(progress, {
      toValue: open ? 1 : 0,
      duration: reduceMotion ? 0 : open ? 250 : 200,
      easing: open ? Easing.out(Easing.cubic) : Easing.in(Easing.cubic),
      // The persistent variant animates `width`, which the native driver cannot handle
      useNativeDriver,
    }).start(({ finished }) => {
      if (finished && !open) {
        setMounted(false);
      }
    });
  }, [open, mounted, progress, useNativeDriver, reduceMotion]);

  return { mounted, progress };
};
