import { useCallback, useEffect, useRef, useState } from 'react';
import { FlatList } from 'react-native';
import { clampIndex, getNextIndex } from './Carousel.utils';

interface CarouselIndexArgs {
  index?: number;
  defaultIndex: number;
  count: number;
  onIndexChange?: (index: number) => void;
}

export const useCarouselIndex = ({ index, defaultIndex, count, onIndexChange }: CarouselIndexArgs) => {
  const [internalIndex, setInternalIndex] = useState(defaultIndex);
  const current = clampIndex(index ?? internalIndex, count);

  const goTo = useCallback(
    (next: number) => {
      const target = clampIndex(next, count);
      if (target === current) {
        return;
      }
      setInternalIndex(target);
      onIndexChange?.(target);
    },
    [count, current, onIndexChange],
  );

  return { current, goTo };
};

interface CarouselScrollArgs {
  current: number;
  pageWidth: number;
  reducedMotion: boolean;
}

export const useCarouselScroll = ({ current, pageWidth, reducedMotion }: CarouselScrollArgs) => {
  const listRef = useRef<FlatList<unknown>>(null);
  const shown = useRef({ index: current, pageWidth: 0 });
  useEffect(() => {
    if (pageWidth <= 0) {
      return;
    }
    const { index, pageWidth: previousWidth } = shown.current;
    if (index !== current || previousWidth !== pageWidth) {
      const animated = previousWidth === pageWidth && !reducedMotion;
      listRef.current?.scrollToOffset({ offset: current * pageWidth, animated });
      shown.current = { index: current, pageWidth };
    }
  }, [current, pageWidth, reducedMotion]);

  const markShown = useCallback((index: number) => {
    shown.current = { ...shown.current, index };
  }, []);

  return { listRef, markShown };
};

interface CarouselAutoPlayArgs {
  enabled: boolean;
  interval: number;
  loop: boolean;
  current: number;
  count: number;
  goTo: (index: number) => void;
  reducedMotion: boolean;
}

export const useCarouselAutoPlay = ({ enabled, interval, loop, current, count, goTo, reducedMotion }: CarouselAutoPlayArgs) => {
  const [dragging, setDragging] = useState(false);
  const running = enabled && !dragging && !reducedMotion && count > 1;

  useEffect(() => {
    const next = getNextIndex(current, count, loop);
    if (!running || next === null) {
      return;
    }
    const timer = setTimeout(() => goTo(next), interval);
    return () => clearTimeout(timer);
  }, [running, current, count, loop, interval, goTo]);

  return {
    onDragStart: useCallback(() => setDragging(true), []),
    onDragEnd: useCallback(() => setDragging(false), []),
  };
};
