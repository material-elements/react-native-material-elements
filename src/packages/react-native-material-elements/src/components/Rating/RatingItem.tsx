import React, { useMemo, useRef } from 'react';
import { Animated, GestureResponderEvent, I18nManager, Pressable, Text, View } from 'react-native';
import { useReducedMotion } from '../../hooks';
import { IOS_PRESSED_OPACITY } from '../../libraries';
import { getMinTouchTargetHitSlop } from '../Button/touchTarget';
import { GLYPH, styles } from './Rating.styles';
import { RatingIconRenderer, RatingProps } from './Rating.types';

const MATERIAL_PRESSED_SCALE = 1.2;

export interface RatingItemProps {
  index: number;
  fill: number;
  size: number;
  color: NonNullable<RatingProps['color']>;
  emptyColor: NonNullable<RatingProps['emptyColor']>;
  icon?: RatingIconRenderer;
  emptyIcon?: RatingIconRenderer;
  isIOS: boolean;
  isInteractive: boolean;
  isHalfAllowed: boolean;
  gap: number;
  testID: string;
  onSelect: (value: number) => void;
}

const RatingItemComponent = ({
  index,
  fill,
  size,
  color,
  emptyColor,
  icon,
  emptyIcon,
  isIOS,
  isInteractive,
  isHalfAllowed,
  gap,
  testID,
  onSelect,
}: RatingItemProps) => {
  const scale = useRef(new Animated.Value(1)).current;
  const reduceMotion = useReducedMotion();

  const hitSlop = useMemo(() => {
    const slop = getMinTouchTargetHitSlop(size, size);
    if (!slop) {
      return undefined;
    }
    // Horizontal expansion is capped at half the gap so neighbouring stars never overlap.
    const horizontal = Math.min(slop.left ?? 0, Math.max(gap, 0) / 2);
    return { ...slop, left: horizontal, right: horizontal };
  }, [size, gap]);

  const renderGlyph = (glyphColor: typeof color) => (
    <Text
      allowFontScaling={false}
      style={[styles.glyph, { width: size, height: size, fontSize: size, lineHeight: size, color: glyphColor }]}>
      {GLYPH}
    </Text>
  );

  const animateScale = (toValue: number) => {
    if (!isIOS && !reduceMotion) {
      Animated.spring(scale, { toValue, useNativeDriver: true, speed: 40, bounciness: 8 }).start();
    }
  };

  const handlePress = (event: GestureResponderEvent) => {
    const locationX = event.nativeEvent?.locationX;
    // Stars are laid out from the right in RTL, so the first half of a star is its right half.
    const isFirstHalf =
      isHalfAllowed && locationX !== undefined && (I18nManager.isRTL ? locationX >= size / 2 : locationX < size / 2);
    onSelect(index + (isFirstHalf ? 0.5 : 1));
  };

  const content = (
    <Animated.View style={[styles.item, { width: size, height: size, transform: [{ scale }] }]}>
      {emptyIcon ? emptyIcon({ index, size, color: emptyColor }) : renderGlyph(emptyColor)}
      {fill > 0 && (
        <View testID={`${testID}-fill`} style={[styles.fill, { width: size * fill, height: size }]}>
          <View style={[styles.item, { width: size, height: size }]}>
            {icon ? icon({ index, size, color }) : renderGlyph(color)}
          </View>
        </View>
      )}
    </Animated.View>
  );

  if (!isInteractive) {
    return <View testID={testID}>{content}</View>;
  }

  return (
    <Pressable
      testID={testID}
      hitSlop={hitSlop}
      onPress={handlePress}
      onPressIn={() => animateScale(MATERIAL_PRESSED_SCALE)}
      onPressOut={() => animateScale(1)}
      style={({ pressed }) => (isIOS && pressed ? { opacity: IOS_PRESSED_OPACITY } : undefined)}>
      {content}
    </Pressable>
  );
};

export const RatingItem = React.memo(RatingItemComponent);
