import { useEffect, useRef } from 'react';
import { Animated, I18nManager } from 'react-native';
import { useReducedMotion } from '../../hooks';
import { buildAccordionAnimations, getRotateOutputRange } from './Accordion.utils';
import { ACCORDION_DETAILS_OPACITY_DURATION, HEIGHT_VALUE_ANIMATION_DURATION, ROTATE_ANIMATION_DURATION } from './constants';

interface UseAccordionAnimationOptions {
  isActive: boolean;
  measuredHeight: number | null;
  isIOS: boolean;
  hasExpandIcon: boolean;
  onExpand?: () => void;
  rotateAnimationRange?: [string, string];
  accordionDetailsOpacityDuration?: number;
  rotateAnimationDuration?: number;
  heightValueAnimationDuration?: number;
}

export const useAccordionAnimation = ({
  isActive,
  measuredHeight,
  isIOS,
  hasExpandIcon,
  onExpand,
  rotateAnimationRange,
  accordionDetailsOpacityDuration = ACCORDION_DETAILS_OPACITY_DURATION,
  rotateAnimationDuration = ROTATE_ANIMATION_DURATION,
  heightValueAnimationDuration = HEIGHT_VALUE_ANIMATION_DURATION,
}: UseAccordionAnimationOptions) => {
  const rotationValue = useRef(new Animated.Value(0)).current;
  const heightValue = useRef(new Animated.Value(0)).current;
  const opacityValue = useRef(new Animated.Value(0)).current;
  const reducedMotion = useReducedMotion();

  const latest = useRef({ onExpand, rotateAnimationDuration, heightValueAnimationDuration, accordionDetailsOpacityDuration });
  latest.current = { onExpand, rotateAnimationDuration, heightValueAnimationDuration, accordionDetailsOpacityDuration };

  useEffect(() => {
    const { onExpand: onExpandHandler, ...durations } = latest.current;

    Animated.parallel(
      buildAccordionAnimations({
        isActive,
        measuredHeight,
        reducedMotion,
        rotationValue,
        heightValue,
        opacityValue,
        ...durations,
      }),
    ).start();

    if (isActive && typeof onExpandHandler === 'function') {
      onExpandHandler();
    }
  }, [isActive, rotationValue, heightValue, opacityValue, measuredHeight, reducedMotion]);

  const rotateInterpolate = rotationValue.interpolate({
    inputRange: [0, 1],
    outputRange: getRotateOutputRange({ rotateAnimationRange, isIOS, hasExpandIcon, isRTL: I18nManager.isRTL }),
  });

  return { heightValue, opacityValue, rotateInterpolate };
};
