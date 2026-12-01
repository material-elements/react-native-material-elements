import { useCallback, useState } from 'react';
import { LayoutChangeEvent } from 'react-native';

export const useSwitchLayout = () => {
  const [containerSize, setContainerSize] = useState({ width: 0, height: 0 });
  const [thumbWidth, setThumbWidth] = useState(0);

  const handleContainerLayout = useCallback((event: LayoutChangeEvent) => {
    const { width, height } = event.nativeEvent.layout;
    setContainerSize({ width, height });
  }, []);

  const handleThumbLayout = useCallback((event: LayoutChangeEvent) => {
    setThumbWidth(event.nativeEvent.layout.width);
  }, []);

  return { containerSize, thumbWidth, handleContainerLayout, handleThumbLayout };
};
