import { useEffect, useRef } from 'react';
import { Animated, ColorValue, I18nManager, LayoutRectangle, useColorScheme } from 'react-native';
import { gray } from '../../libraries';

type ThumbColorArgs = {
  reduceMotion: boolean;
  lightColor?: string;
  darkColor?: string;
};

export const useThumbBackgroundColor = ({ reduceMotion, lightColor, darkColor }: ThumbColorArgs) => {
  const themeAnimation = useRef(new Animated.Value(0));
  const colorScheme = useColorScheme();

  useEffect(() => {
    Animated.timing(themeAnimation.current, {
      useNativeDriver: true,
      toValue: colorScheme === 'dark' ? 1 : 0,
      duration: reduceMotion ? 0 : 50,
    }).start();
  }, [colorScheme, reduceMotion]);

  return themeAnimation.current.interpolate({
    inputRange: [0, 1],
    outputRange: [lightColor ?? gray[100], darkColor ?? gray[400]],
  }) as unknown as ColorValue;
};

type ThumbTranslateArgs = {
  segmentRect: LayoutRectangle | null;
  selectedIndex: number;
  hasData: boolean;
  reduceMotion: boolean;
};

export const useThumbTranslateX = ({ segmentRect, selectedIndex, hasData, reduceMotion }: ThumbTranslateArgs) => {
  const animatedTranslateX = useRef(new Animated.Value(0));

  useEffect(() => {
    if (segmentRect && hasData) {
      // The thumb rests on the start edge, so it travels towards the left in RTL.
      const toValue = segmentRect.width * selectedIndex * (I18nManager.isRTL ? -1 : 1) || 0;

      if (reduceMotion) {
        Animated.timing(animatedTranslateX.current, { useNativeDriver: true, toValue, duration: 0 }).start();
      } else {
        Animated.spring(animatedTranslateX.current, { useNativeDriver: true, toValue }).start();
      }
    }
  }, [segmentRect, selectedIndex, hasData, reduceMotion]);

  return animatedTranslateX.current;
};
