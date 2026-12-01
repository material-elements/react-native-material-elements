import React, { useEffect, useRef } from 'react';
import { Animated } from 'react-native';
import { useReducedMotion } from '../../hooks';
import { useThemeColorsSelector } from '../../libraries';
import { RadioOutlineProps } from './Radio.types';
import { styles } from './Radio.styles';

export const RadioOutline: React.FC<RadioOutlineProps> = ({ style, isActive, children, animationDuration, ...props }) => {
  const borderColorValue = useRef(new Animated.Value(0)).current;
  const themeColors = useThemeColorsSelector();
  const reduceMotion = useReducedMotion();

  // The animation only restarts when the active state changes, so the latest values are read from a ref.
  const latest = useRef({ reduceMotion, animationDuration });
  latest.current = { reduceMotion, animationDuration };

  useEffect(() => {
    Animated.timing(borderColorValue, {
      toValue: isActive ? 1 : 0,
      duration: latest.current.reduceMotion ? 0 : latest.current.animationDuration,
      useNativeDriver: true,
    }).start();
  }, [isActive, borderColorValue]);

  const borderColorInterpolation = borderColorValue.interpolate({
    inputRange: [0, 1],
    outputRange: [themeColors.gray[400], themeColors.gray[800]],
  });

  return (
    <Animated.View style={[styles.radioOutline, { borderColor: borderColorInterpolation }, style]} {...props}>
      {children}
    </Animated.View>
  );
};

RadioOutline.displayName = 'RadioOutline';
