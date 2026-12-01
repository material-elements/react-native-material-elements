import { useCallback, useEffect, useRef, useState } from 'react';
import { Animated } from 'react-native';
import { useReducedMotion } from '../../hooks';
import { useAnnounceForAccessibility } from '../../hooks/useAnnounceForAccessibility';
import { BannerProps } from './Banner.types';

const DEFAULT_ANIMATION_DURATION = 200;

const useBannerTransition = (isShown: boolean, animationDuration: number) => {
  const [mounted, setMounted] = useState(isShown);
  const progress = useRef(new Animated.Value(isShown ? 1 : 0)).current;
  const isFirstRun = useRef(true);
  const reduceMotion = useReducedMotion();
  const duration = reduceMotion ? 0 : animationDuration;

  useEffect(() => {
    if (isFirstRun.current) {
      isFirstRun.current = false;
      return;
    }

    const toValue = isShown ? 1 : 0;
    if (isShown) {
      setMounted(true);
    }

    if (duration <= 0) {
      progress.setValue(toValue);
      setMounted(isShown);
      return;
    }

    Animated.timing(progress, { toValue, duration, useNativeDriver: true }).start(({ finished }) => {
      if (finished && !isShown) {
        setMounted(false);
      }
    });
  }, [isShown, duration, progress]);

  return { mounted, progress };
};

type UseBannerOptions = Pick<BannerProps, 'visible' | 'animationDuration' | 'title' | 'message' | 'onClose'>;

export const useBanner = ({
  visible,
  animationDuration = DEFAULT_ANIMATION_DURATION,
  title,
  message,
  onClose,
}: UseBannerOptions) => {
  const isControlled = visible !== undefined;
  const [dismissed, setDismissed] = useState(false);
  const isShown = visible !== undefined ? visible : !dismissed;
  const { mounted, progress } = useBannerTransition(isShown, animationDuration);

  const announcement = [title, message].filter((part): part is string => typeof part === 'string').join('. ');
  useAnnounceForAccessibility(announcement, mounted && isShown);

  const close = useCallback(() => {
    if (!isControlled) {
      setDismissed(true);
    }
    onClose?.();
  }, [isControlled, onClose]);

  return { mounted, progress, close };
};
