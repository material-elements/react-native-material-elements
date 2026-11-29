import React, { useRef, useState } from 'react';
import { AccessibilityActionEvent, Animated, GestureResponderEvent, Pressable, Text, View } from 'react-native';
import {
  IOS_DISABLED_OPACITY,
  IOS_PRESSED_OPACITY,
  useDesign,
  useIOSColors,
  useThemeColorsSelector,
  useThemeSpacingSelector,
} from '../../libraries';
import { generateElementStyles } from '../../utils';
import { GLYPH, RATING_SIZE, styles } from './Rating.styles';
import { RatingIconRenderer, RatingProps } from './Rating.types';
import { getFill, normalizeRating, resolveMax, resolvePrecision } from './Rating.utils';

const MATERIAL_DISABLED_OPACITY = 0.38;
const MATERIAL_PRESSED_SCALE = 1.2;

interface RatingItemProps {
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
  testID: string;
  onSelect: (value: number) => void;
}

const RatingItem = ({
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
  testID,
  onSelect,
}: RatingItemProps) => {
  const scale = useRef(new Animated.Value(1)).current;

  const renderGlyph = (glyphColor: typeof color) => (
    <Text
      allowFontScaling={false}
      style={[styles.glyph, { width: size, height: size, fontSize: size, lineHeight: size, color: glyphColor }]}>
      {GLYPH}
    </Text>
  );

  const animateScale = (toValue: number) => {
    if (!isIOS) {
      Animated.spring(scale, { toValue, useNativeDriver: true, speed: 40, bounciness: 8 }).start();
    }
  };

  const handlePress = (event: GestureResponderEvent) => {
    const isFirstHalf = isHalfAllowed && (event.nativeEvent?.locationX ?? size) < size / 2;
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
      onPress={handlePress}
      onPressIn={() => animateScale(MATERIAL_PRESSED_SCALE)}
      onPressOut={() => animateScale(1)}
      style={({ pressed }) => (isIOS && pressed ? { opacity: IOS_PRESSED_OPACITY } : undefined)}>
      {content}
    </Pressable>
  );
};

export const Rating = React.forwardRef<View, RatingProps>(
  (
    {
      value,
      defaultValue = 0,
      max,
      precision,
      onChange,
      readOnly = false,
      disabled = false,
      allowClear = false,
      size,
      color,
      emptyColor,
      icon,
      emptyIcon,
      gap,
      style,
      sx,
      design,
      testID = 'rating',
      accessibilityLabel = 'Rating',
      ...props
    },
    ref,
  ) => {
    const isIOS = useDesign(design) === 'ios';
    const iosColors = useIOSColors();
    const themeColors = useThemeColorsSelector();
    const themeSpacing = useThemeSpacingSelector();

    const [internalValue, setInternalValue] = useState(defaultValue);
    const count = resolveMax(max);
    const step = resolvePrecision(precision);
    const rating = normalizeRating(value ?? internalValue, count, step);
    const isInteractive = !readOnly && !disabled;
    const iconSize = size ?? (isIOS ? RATING_SIZE.ios : RATING_SIZE.material);
    const filledColor = color ?? (isIOS ? iosColors.yellow : themeColors.amber[500]);
    const unfilledColor = emptyColor ?? (isIOS ? iosColors.gray3 : themeColors.gray[300]);

    const select = (next: number) => {
      const resolved = allowClear && next === rating ? 0 : next;
      if (resolved === rating) {
        return;
      }
      if (value === undefined) {
        setInternalValue(resolved);
      }
      onChange?.(resolved);
    };

    const handleAccessibilityAction = (event: AccessibilityActionEvent) => {
      const { actionName } = event.nativeEvent;
      if (actionName === 'increment') {
        select(Math.min(rating + step, count));
      } else if (actionName === 'decrement') {
        select(Math.max(rating - step, 0));
      }
    };

    return (
      <View
        {...props}
        ref={ref}
        testID={testID}
        accessible
        accessibilityRole={isInteractive ? 'adjustable' : 'image'}
        accessibilityLabel={accessibilityLabel}
        accessibilityValue={{ min: 0, max: count, now: rating, text: `${rating} out of ${count}` }}
        accessibilityState={{ disabled }}
        accessibilityActions={isInteractive ? [{ name: 'increment' }, { name: 'decrement' }] : undefined}
        onAccessibilityAction={isInteractive ? handleAccessibilityAction : undefined}
        style={[
          styles.container,
          { gap: gap ?? themeSpacing.sm },
          disabled && { opacity: isIOS ? IOS_DISABLED_OPACITY : MATERIAL_DISABLED_OPACITY },
          style,
          sx && generateElementStyles(sx),
        ]}>
        {Array.from({ length: count }, (_, index) => (
          <RatingItem
            key={index}
            index={index}
            fill={getFill(rating, index)}
            size={iconSize}
            color={filledColor}
            emptyColor={unfilledColor}
            icon={icon}
            emptyIcon={emptyIcon}
            isIOS={isIOS}
            isInteractive={isInteractive}
            isHalfAllowed={step === 0.5}
            testID={`${testID}-star-${index + 1}`}
            onSelect={select}
          />
        ))}
      </View>
    );
  },
);

Rating.displayName = 'Rating';
