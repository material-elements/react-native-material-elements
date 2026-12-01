import { Animated, Easing, ViewStyle } from 'react-native';
import { IOS_ACCORDION_ROTATE_ANIMATION_RANGE, IOS_ACCORDION_ROTATE_ANIMATION_RANGE_RTL } from './Accordion.style';
import { ROTATE_ANIMATION_RANGE } from './constants';

export const iosOnly = <T>(isIOS: boolean, style: T): T[] => (isIOS ? [style] : []);

export const getMaterialSummaryBorderStyles = (
  topBorder: boolean | undefined,
  bottomBorder: boolean | undefined,
  borderColor: string,
): ViewStyle => {
  const styles: ViewStyle = {};
  if (topBorder) {
    styles.borderTopWidth = 1;
    styles.borderTopColor = borderColor;
  }

  if (bottomBorder) {
    styles.borderBottomColor = borderColor;
    styles.borderBottomWidth = 1;
  }

  return styles;
};

interface RotateRangeOptions {
  rotateAnimationRange?: [string, string];
  isIOS: boolean;
  hasExpandIcon: boolean;
  isRTL: boolean;
}

export const getRotateOutputRange = ({ rotateAnimationRange, isIOS, hasExpandIcon, isRTL }: RotateRangeOptions) => {
  if (rotateAnimationRange) {
    return rotateAnimationRange;
  }

  if (!isIOS || hasExpandIcon) {
    return ROTATE_ANIMATION_RANGE;
  }

  return isRTL ? IOS_ACCORDION_ROTATE_ANIMATION_RANGE_RTL : IOS_ACCORDION_ROTATE_ANIMATION_RANGE;
};

interface AnimationOptions {
  isActive: boolean;
  measuredHeight: number | null;
  reducedMotion: boolean;
  rotationValue: Animated.Value;
  heightValue: Animated.Value;
  opacityValue: Animated.Value;
  rotateAnimationDuration: number;
  heightValueAnimationDuration: number;
  accordionDetailsOpacityDuration: number;
}

export const buildAccordionAnimations = ({
  isActive,
  measuredHeight,
  reducedMotion,
  rotationValue,
  heightValue,
  opacityValue,
  rotateAnimationDuration,
  heightValueAnimationDuration,
  accordionDetailsOpacityDuration,
}: AnimationOptions): Animated.CompositeAnimation[] => {
  const duration = (value: number) => (reducedMotion ? 0 : value);
  const animations: Animated.CompositeAnimation[] = [
    Animated.timing(rotationValue, {
      toValue: isActive ? 1 : 0,
      duration: duration(rotateAnimationDuration),
      easing: Easing.ease,
      useNativeDriver: true,
    }),
  ];

  if (measuredHeight !== null) {
    animations.push(
      Animated.timing(heightValue, {
        toValue: isActive ? measuredHeight : 0,
        duration: duration(heightValueAnimationDuration),
        easing: Easing.ease,
        // height and opacity share one animated view that also drives layout, so the native driver cannot be used
        useNativeDriver: false,
      }),
      Animated.timing(opacityValue, {
        toValue: isActive ? 1 : 0,
        duration: duration(accordionDetailsOpacityDuration),
        easing: Easing.ease,
        useNativeDriver: false,
      }),
    );
  }

  return animations;
};
