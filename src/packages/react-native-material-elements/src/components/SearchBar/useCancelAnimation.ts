import { useEffect, useRef } from 'react';
import { Animated, Easing } from 'react-native';

const CANCEL_ANIMATION_DURATION = 200;

export const useCancelAnimation = (cancelActive: boolean, reducedMotion: boolean) => {
  const cancelWidth = useRef(new Animated.Value(0)).current;
  const progress = useRef(new Animated.Value(0)).current;
  const cancelAnimatedWidth = useRef(Animated.multiply(progress, cancelWidth)).current;

  useEffect(() => {
    Animated.timing(progress, {
      toValue: cancelActive ? 1 : 0,
      duration: reducedMotion ? 0 : CANCEL_ANIMATION_DURATION,
      easing: Easing.out(Easing.ease),
      // animates the width of the cancel button, a layout property
      useNativeDriver: false,
    }).start();
  }, [cancelActive, progress, reducedMotion]);

  return { cancelWidth, cancelWidthStyle: { width: cancelAnimatedWidth, opacity: progress } };
};
