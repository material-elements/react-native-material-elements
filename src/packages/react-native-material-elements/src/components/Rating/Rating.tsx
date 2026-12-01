import React from 'react';
import { View } from 'react-native';
import { useDesign, useIOSColors, useThemeColorsSelector, useThemeSpacingSelector } from '../../libraries';
import { RatingProps } from './Rating.types';
import { RatingItem } from './RatingItem';
import {
  getFill,
  getRatingAccessibilityProps,
  getRatingAppearance,
  getRatingContainerStyle,
  resolveMax,
  resolvePrecision,
} from './Rating.utils';
import { useRatingValue } from './useRatingValue';

export const Rating = React.forwardRef<View, RatingProps>(
  (
    {
      value,
      defaultValue,
      max,
      precision,
      onChange,
      readOnly,
      disabled = false,
      allowClear,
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

    const count = resolveMax(max);
    const step = resolvePrecision(precision);
    const { rating, select, handleAccessibilityAction } = useRatingValue({
      value,
      defaultValue,
      count,
      step,
      allowClear,
      onChange,
    });
    const isInteractive = !readOnly && !disabled;
    const { iconSize, filledColor, unfilledColor } = getRatingAppearance({
      isIOS,
      size,
      color,
      emptyColor,
      iosColors,
      themeColors,
    });
    const gapSize = gap ?? themeSpacing.sm;

    return (
      <View
        {...props}
        ref={ref}
        testID={testID}
        {...getRatingAccessibilityProps({
          accessibilityRole,
          accessibilityValue,
          accessibilityState,
          isInteractive,
          disabled,
          rating,
          count,
          onAccessibilityAction: handleAccessibilityAction,
        })}
        accessibilityLabel={accessibilityLabel}
        style={getRatingContainerStyle({ gap: gapSize, disabled, isIOS, style, sx })}>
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
