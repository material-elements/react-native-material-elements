import { useCallback, useEffect, useRef, useState } from 'react';
import { Animated, LayoutChangeEvent, ScrollView } from 'react-native';
import { useReducedMotion } from '../../hooks';

export type TabLayout = { x: number; width: number };

const INDICATOR_DURATION = 220;

type UseTabsIndicatorArgs = {
  activeIndex: number;
  scrollable: boolean;
  onLayout?: (event: LayoutChangeEvent) => void;
};

export const useTabsIndicator = ({ activeIndex, scrollable, onLayout }: UseTabsIndicatorArgs) => {
  const reducedMotion = useReducedMotion();
  const [layouts, setLayouts] = useState<Record<number, TabLayout>>({});
  const [containerWidth, setContainerWidth] = useState(0);
  const scrollRef = useRef<ScrollView>(null);
  const hasMeasured = useRef(false);
  const indicatorX = useRef(new Animated.Value(0)).current;
  const indicatorWidth = useRef(new Animated.Value(0)).current;
  const activeLayout = layouts[activeIndex];

  useEffect(() => {
    if (!activeLayout) {
      return;
    }
    if (!hasMeasured.current) {
      hasMeasured.current = true;
      indicatorX.setValue(activeLayout.x);
      indicatorWidth.setValue(activeLayout.width);
      return;
    }
    const duration = reducedMotion ? 0 : INDICATOR_DURATION;
    // the indicator is positioned with `left` and `width`, which are layout properties and need the JS driver.
    // `x` is the physical offset reported by onLayout, so it is already correct in RTL layouts.
    Animated.parallel([
      Animated.timing(indicatorX, { toValue: activeLayout.x, duration, useNativeDriver: false }),
      Animated.timing(indicatorWidth, { toValue: activeLayout.width, duration, useNativeDriver: false }),
    ]).start();
  }, [activeLayout, indicatorX, indicatorWidth, reducedMotion]);

  useEffect(() => {
    if (scrollable && activeLayout) {
      scrollRef.current?.scrollTo({
        x: Math.max(0, activeLayout.x + activeLayout.width / 2 - containerWidth / 2),
        animated: true,
      });
    }
  }, [scrollable, activeLayout, containerWidth]);

  const handleLayout = useCallback(
    (event: LayoutChangeEvent) => {
      setContainerWidth(event.nativeEvent.layout.width);
      onLayout?.(event);
    },
    [onLayout],
  );

  const handleTabLayout = useCallback((index: number, event: LayoutChangeEvent) => {
    const { x, width } = event.nativeEvent.layout;
    setLayouts(prev => (prev[index]?.x === x && prev[index]?.width === width ? prev : { ...prev, [index]: { x, width } }));
  }, []);

  return { activeLayout, scrollRef, indicatorX, indicatorWidth, handleLayout, handleTabLayout };
};
