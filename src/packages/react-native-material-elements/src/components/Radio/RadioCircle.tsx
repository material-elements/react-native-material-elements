import React, { useEffect, useMemo, useRef } from 'react';
import { Animated, ViewStyle } from 'react-native';
import { useReducedMotion } from '../../hooks';
import { useThemeColorsSelector, useThemeRadioConfigSelector } from '../../libraries';
import { getVariant } from '../../utils';
import { RadioCircleProps, RadioTypes, SizeConfig } from './Radio.types';
import { styles } from './Radio.styles';
import { RADIO_LARGE, RADIO_MEDIUM, RADIO_SMALL } from './constants';

const useRadioCircleSize = (size?: RadioTypes, sizeConfig?: SizeConfig) =>
  useMemo(() => {
    if (size === 'small') {
      return sizeConfig?.small ?? RADIO_SMALL;
    } else if (size === 'medium') {
      return sizeConfig?.medium ?? RADIO_MEDIUM;
    } else if (size === 'large') {
      return sizeConfig?.large ?? RADIO_LARGE;
    } else {
      return RADIO_SMALL;
    }
  }, [size, sizeConfig]);

export const RadioCircle: React.FC<RadioCircleProps> = ({
  style,
  variant,
  isActive,
  animationDuration,
  size,
  sizeConfig,
  activeColor,
  ...props
}) => {
  const scaleValue = useRef(new Animated.Value(0)).current;
  const opacityValue = useRef(new Animated.Value(0)).current;
  const backgroundColorValue = useRef(new Animated.Value(0)).current;
  const reduceMotion = useReducedMotion();

  const themeColors = useThemeColorsSelector();
  const radioThemeConfig = useThemeRadioConfigSelector();

  const { colors: themeVariantConfig } = radioThemeConfig || {};

  const reduceMotionRef = useRef(reduceMotion);
  reduceMotionRef.current = reduceMotion;

  useEffect(() => {
    const toValue = isActive ? 1 : 0;
    const shouldReduceMotion = reduceMotionRef.current;

    Animated.parallel([
      shouldReduceMotion
        ? Animated.timing(scaleValue, { toValue, duration: 0, useNativeDriver: true })
        : Animated.spring(scaleValue, { toValue, useNativeDriver: true }),
      Animated.timing(opacityValue, {
        toValue,
        duration: shouldReduceMotion ? 0 : 200,
        useNativeDriver: true,
      }),
      Animated.timing(backgroundColorValue, {
        toValue,
        duration: shouldReduceMotion ? 0 : animationDuration,
        useNativeDriver: true,
      }),
    ]).start();
  }, [isActive, animationDuration, scaleValue, opacityValue, backgroundColorValue]);

  const colorVariation = useMemo(
    () => getVariant({ variant, colors: themeColors, config: themeVariantConfig }),
    [variant, themeColors, themeVariantConfig],
  ) as string;

  const backgroundOutputRange = activeColor ?? colorVariation;

  const circleSize = useRadioCircleSize(size, sizeConfig);

  const backgroundColorInterpolation = backgroundColorValue.interpolate({
    inputRange: [0, 1],
    outputRange: [backgroundOutputRange, backgroundOutputRange],
  });

  const animatedStyle: ViewStyle = {
    transform: [{ scale: scaleValue }],
    opacity: opacityValue,
  };

  return (
    <Animated.View
      style={[
        styles.radioCircle,
        animatedStyle,
        { backgroundColor: backgroundColorInterpolation, width: circleSize, height: circleSize },
        style,
      ]}
      {...props}
    />
  );
};

RadioCircle.displayName = 'RadioCircle';
