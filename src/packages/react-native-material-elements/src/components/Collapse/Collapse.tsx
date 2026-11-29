import React, { useEffect, useRef, useState } from 'react';
import { Animated, Easing, LayoutChangeEvent, StyleSheet, View } from 'react-native';
import { useDesign } from '../../libraries';
import { generateElementStyles } from '../../utils';
import { CollapseProps } from './Collapse.types';

export const IOS_COLLAPSE_DURATION = 250;
export const MATERIAL_COLLAPSE_DURATION = 300;

const iosEasing = Easing.bezier(0.42, 0, 0.58, 1);
const emphasizedDecelerate = Easing.bezier(0.05, 0.7, 0.1, 1);
const emphasizedAccelerate = Easing.bezier(0.3, 0, 0.8, 0.15);

const isValidNumber = (value: unknown): value is number => typeof value === 'number' && Number.isFinite(value) && value >= 0;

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
    const expanded = open ?? isOpen ?? false;
    const minHeight = isValidNumber(collapsedHeight) ? collapsedHeight : 0;
    const animationDuration = isValidNumber(duration) ? duration : isIOS ? IOS_COLLAPSE_DURATION : MATERIAL_COLLAPSE_DURATION;

    const [contentHeight, setContentHeight] = useState(0);
    const [isMounted, setIsMounted] = useState(expanded);
    const progress = useRef(new Animated.Value(expanded ? 1 : 0)).current;
    const isFirstRender = useRef(true);
    const onToggleEndRef = useRef(onToggleEnd);
    onToggleEndRef.current = onToggleEnd;

    useEffect(() => {
      if (isFirstRender.current) {
        isFirstRender.current = false;
        return;
      }

      if (expanded) {
        setIsMounted(true);
      }

      let easing = iosEasing;
      if (!isIOS) {
        easing = expanded ? emphasizedDecelerate : emphasizedAccelerate;
      }

      const animation = Animated.timing(progress, {
        toValue: expanded ? 1 : 0,
        duration: animationDuration,
        easing,
        useNativeDriver: false,
      });
      animation.start(({ finished }) => {
        if (!finished) {
          return;
        }
        if (!expanded && unmountOnExit) {
          setIsMounted(false);
        }
        onToggleEndRef.current?.(expanded);
      });

      return () => animation.stop();
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [expanded]);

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
        {...props}
        ref={ref as React.Ref<any>}
        testID={testID}
        accessibilityState={{ expanded }}
        accessibilityElementsHidden={isHidden}
        importantForAccessibility={isHidden ? 'no-hide-descendants' : 'auto'}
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
    left: 0,
    right: 0,
  },
});
