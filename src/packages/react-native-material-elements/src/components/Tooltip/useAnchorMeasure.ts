import React, { useCallback, useEffect, useRef, useState } from 'react';
import { LayoutChangeEvent, View } from 'react-native';
import { Rect, Size } from './utils';

const isSameSize = (a: Size | null, b: Size) => !!a && a.width === b.width && a.height === b.height;

export const useAnchorMeasure = (ref: React.ForwardedRef<View>, isOpen: boolean) => {
  const triggerRef = useRef<View>(null);
  const [anchor, setAnchor] = useState<Rect | null>(null);
  const [size, setSize] = useState<Size | null>(null);

  const setRefs = useCallback(
    (node: View | null) => {
      (triggerRef as React.MutableRefObject<View | null>).current = node;
      if (typeof ref === 'function') {
        ref(node);
      } else if (ref) {
        ref.current = node;
      }
    },
    [ref],
  );

  useEffect(() => {
    if (!isOpen) {
      setAnchor(null);
      setSize(null);
      return;
    }

    triggerRef.current?.measureInWindow((x, y, width, height) => setAnchor({ x, y, width, height }));
  }, [isOpen]);

  const onLayout = useCallback((event: LayoutChangeEvent) => {
    const { width, height } = event.nativeEvent.layout;
    setSize(prev => (isSameSize(prev, { width, height }) ? prev : { width, height }));
  }, []);

  return { setRefs, anchor, size, onLayout };
};
