import { useEffect, useRef } from 'react';
import { Animated, Easing, LayoutRectangle } from 'react-native';
import { TRANSLATE_Y_ANIMATED_DEFAULT_POSITION } from './constants';

type LabelAnimationArgs = {
  floating: boolean;
  duration: number;
};

export const useLabelAnimation = ({ floating, duration }: LabelAnimationArgs) => {
  const labelAnimatedValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    labelAnimatedValue.stopAnimation();
    Animated.timing(labelAnimatedValue, {
      toValue: floating ? 1 : 0,
      duration,
      easing: Easing.out(Easing.ease),
      useNativeDriver: true,
    }).start();
  }, [labelAnimatedValue, floating, duration]);

  return labelAnimatedValue;
};

const FILLED_LABEL_OFFSET = 19;

export const getLabelTranslatePos = (layout: LayoutRectangle | undefined, isOutlined: boolean) => {
  if (!layout?.width || !layout.height) {
    return TRANSLATE_Y_ANIMATED_DEFAULT_POSITION;
  }
  return isOutlined ? (layout.height / 2) * -1 : ((layout.height - FILLED_LABEL_OFFSET) / 2) * -1;
};
