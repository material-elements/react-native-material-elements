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

  useEffect(() => {
    Animated.timing(borderColorValue, {
      toValue: isActive ? 1 : 0,
      duration: reduceMotion ? 0 : animationDuration,
      useNativeDriver: true,
    }).start();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isActive]);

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
