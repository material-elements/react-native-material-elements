import React, { useState } from 'react';
import { Animated, LayoutChangeEvent, StyleSheet, View } from 'react-native';
import { useReducedMotion } from '../../hooks';
import { useDesign } from '../../libraries';
import { generateElementStyles } from '../../utils';
import { CollapseProps } from './Collapse.types';
import {
  IOS_COLLAPSE_DURATION,
  MATERIAL_COLLAPSE_DURATION,
  getDefaultDuration,
  resolveExpanded,
  resolveNumber,
} from './Collapse.utils';
import { useCollapseAnimation } from './useCollapseAnimation';

export { IOS_COLLAPSE_DURATION, MATERIAL_COLLAPSE_DURATION };

export const Collapse = React.forwardRef<View, CollapseProps>(
  (
    {
      open,
      isOpen,
      duration,
      collapsedHeight,
      onToggleEnd,
      unmountOnExit = false,
      children,
      style,
      contentStyle,
      sx,
      design,
      testID = 'collapse',
      ...props
    },
    ref,
  ) => {
    const isIOS = useDesign(design) === 'ios';
    const reducedMotion = useReducedMotion();
    const expanded = resolveExpanded(open, isOpen);
    const minHeight = resolveNumber(collapsedHeight, 0);
    const animationDuration = resolveNumber(duration, getDefaultDuration(isIOS));

    const [contentHeight, setContentHeight] = useState(0);
    const { progress, isMounted } = useCollapseAnimation({
      expanded,
      isIOS,
      duration: reducedMotion ? 0 : animationDuration,
      unmountOnExit,
      onToggleEnd,
    });

    const handleContentLayout = (event: LayoutChangeEvent) => {
      setContentHeight(event.nativeEvent.layout.height);
    };

    const height = progress.interpolate({
      inputRange: [0, 1],
      outputRange: [minHeight, Math.max(contentHeight, minHeight)],
    });
    const isHidden = !expanded && minHeight === 0;

    return (
      <Animated.View
        ref={ref as React.Ref<View>}
        testID={testID}
        accessibilityState={{ expanded }}
        accessibilityElementsHidden={isHidden}
        importantForAccessibility={isHidden ? 'no-hide-descendants' : 'auto'}
        {...props}
        style={[styles.container, { height }, style, sx && generateElementStyles(sx)]}>
        <View testID={`${testID}-content`} onLayout={handleContentLayout} style={[styles.content, contentStyle]}>
          {(isMounted || !unmountOnExit) && children}
        </View>
      </Animated.View>
    );
  },
);

Collapse.displayName = 'Collapse';

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
  },
  content: {
    position: 'absolute',
    top: 0,
    start: 0,
    end: 0,
  },
});
