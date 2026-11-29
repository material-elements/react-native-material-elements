import React, { useMemo, useRef, useState } from 'react';
import { AccessibilityActionEvent, Animated, GestureResponderEvent, I18nManager, Pressable, Text, View } from 'react-native';
import { useReducedMotion } from '../../hooks';
import {
  IOS_DISABLED_OPACITY,
  IOS_PRESSED_OPACITY,
  useDesign,
  useIOSColors,
  useThemeColorsSelector,
  useThemeSpacingSelector,
} from '../../libraries';
import { generateElementStyles } from '../../utils';
import { getMinTouchTargetHitSlop } from '../Button/touchTarget';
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
  gap: number;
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
      accessibilityRole,
      accessibilityValue,
      accessibilityState,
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

    const gapSize = gap ?? themeSpacing.sm;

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
        accessibilityRole={accessibilityRole ?? (isInteractive ? 'adjustable' : 'image')}
        accessibilityLabel={accessibilityLabel}
        accessibilityValue={accessibilityValue ?? { min: 0, max: count, now: rating, text: `${rating} out of ${count}` }}
        accessibilityState={{ disabled, ...accessibilityState }}
        accessibilityActions={isInteractive ? [{ name: 'increment' }, { name: 'decrement' }] : undefined}
        onAccessibilityAction={isInteractive ? handleAccessibilityAction : undefined}
        style={[
          styles.container,
          { gap: gapSize },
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
            gap={gapSize}
            testID={`${testID}-star-${index + 1}`}
            onSelect={select}
          />
        ))}
      </View>
    );
  },
);

Rating.displayName = 'Rating';
