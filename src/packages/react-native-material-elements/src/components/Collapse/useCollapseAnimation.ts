import { useEffect, useRef, useState } from 'react';
import { Animated } from 'react-native';
import { getCollapseEasing } from './Collapse.utils';

interface UseCollapseAnimationParams {
  expanded: boolean;
  isIOS: boolean;
  duration: number;
  unmountOnExit: boolean;
  onToggleEnd?: (expanded: boolean) => void;
}

export const useCollapseAnimation = ({ expanded, isIOS, duration, unmountOnExit, onToggleEnd }: UseCollapseAnimationParams) => {
  const [isMounted, setIsMounted] = useState(expanded);
  const progress = useRef(new Animated.Value(expanded ? 1 : 0)).current;
  const isFirstRender = useRef(true);
  const latest = useRef({ isIOS, duration, unmountOnExit, onToggleEnd });
  latest.current = { isIOS, duration, unmountOnExit, onToggleEnd };

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    if (expanded) {
      setIsMounted(true);
    }

    const animation = Animated.timing(progress, {
      toValue: expanded ? 1 : 0,
      duration: latest.current.duration,
      easing: getCollapseEasing(latest.current.isIOS, expanded),
      // height is a layout property and cannot run on the native driver
      useNativeDriver: false,
    });
    animation.start(({ finished }) => {
      if (!finished) {
        return;
      }
      if (!expanded && latest.current.unmountOnExit) {
        setIsMounted(false);
      }
      latest.current.onToggleEnd?.(expanded);
    });

    return () => animation.stop();
  }, [expanded, progress]);

  return { progress, isMounted };
};
