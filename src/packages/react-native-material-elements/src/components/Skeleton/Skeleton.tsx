import React, { useCallback, useEffect, useRef } from 'react';
import { Animated, useColorScheme } from 'react-native';
import { useReducedMotion } from '../../hooks';
import { Design, gray, iosRadius, useDesign, useIOSColors } from '../../libraries';
import { Box } from '../Box';
import { BoxProps } from '../types';

type SkeletonProps = BoxProps & {
  animationDuration?: number;
  /**
   * Visual design of the component. `ios` renders the iOS system gray placeholder fill with soft rounded corners.
   * Takes precedence over the ThemeProvider `design`.
   */
  design?: Design;
};

// Announced once as a busy "Loading" element, lists of skeletons can hide the extra ones with `accessibilityElementsHidden`
// and `importantForAccessibility="no-hide-descendants"`
const a11yProps = {
  accessible: true,
  accessibilityRole: 'progressbar',
  accessibilityLabel: 'Loading',
  accessibilityState: { busy: true },
  importantForAccessibility: 'yes',
} as const;

export const Skeleton: React.FC<SkeletonProps> = ({
  backgroundColor,
  animationDuration = 1000,
  design: designProp,
  ...props
}) => {
  const shimmerAnim = useRef(new Animated.Value(0)).current;

  const colorScheme = useColorScheme();
  const isDarkMode = colorScheme === 'dark';
  const design = useDesign(designProp);
  const iosColors = useIOSColors();
  const reduceMotion = useReducedMotion();

  const getBackgroundColor = useCallback(() => {
    if (backgroundColor) {
      return backgroundColor;
    }
    return isDarkMode ? gray[800] : gray[400];
  }, [backgroundColor, isDarkMode]);

  useEffect(() => {
    if (reduceMotion) {
      shimmerAnim.setValue(1);
      return;
    }

    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(shimmerAnim, {
          toValue: 1,
          duration: animationDuration,
          useNativeDriver: true,
        }),
        Animated.timing(shimmerAnim, {
          toValue: 0,
          duration: animationDuration,
          useNativeDriver: true,
        }),
      ]),
    );
    animation.start();

    return () => animation.stop();
  }, [animationDuration, shimmerAnim, reduceMotion]);

  const opacity = shimmerAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.5, 1],
  });

  if (design === 'ios') {
    return (
      <Box
        animatedView
        {...a11yProps}
        {...props}
        style={[{ opacity, backgroundColor: backgroundColor ?? iosColors.gray5, borderRadius: iosRadius.sm }, props.style]}
      />
    );
  }

  return <Box animatedView style={{ opacity, backgroundColor: getBackgroundColor() }} {...a11yProps} {...props} />;
};
Skeleton.displayName = 'Skeleton';
