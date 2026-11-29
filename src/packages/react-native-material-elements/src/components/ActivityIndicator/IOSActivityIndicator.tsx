import React, { useEffect, useMemo, useRef } from 'react';
import { Animated, ColorValue, Easing, StyleSheet, View, ViewProps } from 'react-native';
import { useReducedMotion } from '../../hooks';

export interface IOSActivityIndicatorProps extends ViewProps {
  size?: 'small' | 'large' | number;
  color: ColorValue;
  animating?: boolean;
  hidesWhenStopped?: boolean;
}

const SPOKES = 12;
const ROTATION_DURATION = 1000;
const MIN_SPOKE_OPACITY = 0.25;
const EPSILON = 0.0001;

const getSize = (size: IOSActivityIndicatorProps['size']) => {
  if (typeof size === 'number') {
    return size;
  }
  return size === 'large' ? 36 : 20;
};

// The brightest spoke trails off over one revolution, mimicking UIActivityIndicatorView.
const spokeOpacity = (phase: number) => 1 - (1 - MIN_SPOKE_OPACITY) * phase;

/** Draws the 12-spoke UIActivityIndicatorView look, native Android only renders the Material spinner. */
export const IOSActivityIndicator = React.forwardRef<View, IOSActivityIndicatorProps>(
  ({ size, color, animating = true, hidesWhenStopped = true, style, ...props }, ref) => {
    const progress = useRef(new Animated.Value(0)).current;
    const dimension = getSize(size);
    const reduceMotion = useReducedMotion();

    useEffect(() => {
      progress.setValue(0);
      if (!animating || reduceMotion) {
        return;
      }
      const animation = Animated.loop(
        Animated.timing(progress, { toValue: 1, duration: ROTATION_DURATION, easing: Easing.linear, useNativeDriver: true }),
      );
      animation.start();
      return () => animation.stop();
    }, [animating, progress, reduceMotion]);

    const spokes = useMemo(() => {
      const width = Math.max(dimension * 0.1, 1);
      const height = dimension * 0.28;

      return Array.from({ length: SPOKES }, (_, index) => {
        const start = index / SPOKES;
        const initial = spokeOpacity(1 - start);
        const opacity = progress.interpolate(
          index === 0
            ? { inputRange: [0, 1], outputRange: [1, MIN_SPOKE_OPACITY] }
            : {
                inputRange: [0, start - EPSILON, start, 1],
                outputRange: [initial, MIN_SPOKE_OPACITY, 1, initial],
              },
        );

        return (
          <View key={index} style={[styles.spokeWrapper, { transform: [{ rotate: `${index * 30}deg` }] }]}>
            <Animated.View style={{ width, height, borderRadius: width / 2, backgroundColor: color, opacity }} />
          </View>
        );
      });
    }, [color, dimension, progress]);

    if (!animating && hidesWhenStopped) {
      return null;
    }

    return (
      <View
        ref={ref}
        accessibilityRole="progressbar"
        accessibilityLabel="Loading"
        style={[{ width: dimension, height: dimension }, style]}
        {...props}>
        {spokes}
      </View>
    );
  },
);

IOSActivityIndicator.displayName = 'IOSActivityIndicator';

const styles = StyleSheet.create({
  spokeWrapper: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
  },
});
