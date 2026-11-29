import { useEffect, useState } from 'react';
import { Animated, Easing } from 'react-native';

/** Keeps the drawer mounted while the exit animation runs and exposes the 0 (closed) -> 1 (open) progress. */
export const useDrawerPresence = (open: boolean, useNativeDriver: boolean) => {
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
      duration: open ? 250 : 200,
      easing: open ? Easing.out(Easing.cubic) : Easing.in(Easing.cubic),
      useNativeDriver,
    }).start(({ finished }) => {
      if (finished && !open) {
        setMounted(false);
      }
    });
  }, [open, mounted, progress, useNativeDriver]);

  return { mounted, progress };
};
