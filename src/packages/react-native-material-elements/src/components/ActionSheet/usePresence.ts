import { useEffect, useState } from 'react';
import { Animated, Easing } from 'react-native';
import { useReducedMotion } from '../../hooks';

const getDuration = (visible: boolean, reduceMotion: boolean) => {
  if (reduceMotion) {
    return 0;
  }
  return visible ? 250 : 200;
};

/** Keeps the modal mounted while the exit animation runs and exposes the 0 -> 1 enter progress. */
export const usePresence = (visible: boolean) => {
  const reduceMotion = useReducedMotion();
  const [mounted, setMounted] = useState(visible);
  const [progress] = useState(() => new Animated.Value(0));

  useEffect(() => {
    if (visible) {
      setMounted(true);
    }
  }, [visible]);

  useEffect(() => {
    if (!visible && !mounted) {
      return;
    }
    Animated.timing(progress, {
      toValue: visible ? 1 : 0,
      duration: getDuration(visible, reduceMotion),
      easing: visible ? Easing.out(Easing.cubic) : Easing.in(Easing.cubic),
      useNativeDriver: true,
    }).start(({ finished }) => {
      if (finished && !visible) {
        setMounted(false);
      }
    });
  }, [visible, mounted, progress, reduceMotion]);

  return { mounted, progress };
};
