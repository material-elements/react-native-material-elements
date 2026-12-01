import React from 'react';
import { AccessibilityActionEvent, StyleProp, View, ViewStyle } from 'react-native';
import { IOSColors } from '../../libraries';
import { Theme } from '../../libraries/types';
import { getDotStyles, getIndicatorStyles, styles } from './Carousel.styles';
import { getIndicatorLabel } from './Carousel.utils';

const accessibilityActions = [{ name: 'increment' }, { name: 'decrement' }];

interface CarouselIndicatorProps {
  count: number;
  current: number;
  colors: Theme;
  iosColors: IOSColors;
  isIOS: boolean;
  color?: string;
  accessibilityLabel: string;
  testID: string;
  style?: StyleProp<ViewStyle>;
  dotStyle?: StyleProp<ViewStyle>;
  activeDotStyle?: StyleProp<ViewStyle>;
  onStep: (delta: number) => void;
}

export const CarouselIndicator = ({
  count,
  current,
  colors,
  iosColors,
  isIOS,
  color,
  accessibilityLabel,
  testID,
  style,
  dotStyle,
  activeDotStyle,
  onStep,
}: CarouselIndicatorProps) => {
  const handleAction = (event: AccessibilityActionEvent) => {
    if (event.nativeEvent.actionName === 'increment') {
      onStep(1);
    } else if (event.nativeEvent.actionName === 'decrement') {
      onStep(-1);
    }
  };

  return (
    <View
      accessible
      accessibilityRole="adjustable"
      accessibilityLabel={accessibilityLabel}
      accessibilityValue={{ min: 1, max: count, now: current + 1, text: getIndicatorLabel(current, count) }}
      accessibilityActions={accessibilityActions}
      onAccessibilityAction={handleAction}
      testID={testID}
      style={[styles.indicator, getIndicatorStyles({ isIOS }), style]}>
      {Array.from({ length: count }, (_, index) => {
        const active = index === current;
        return (
          <View
            key={index}
            testID={`${testID}-dot-${index}`}
            style={[styles.dot, getDotStyles({ colors, iosColors, isIOS, active, color }), dotStyle, active && activeDotStyle]}
          />
        );
      })}
    </View>
  );
};
