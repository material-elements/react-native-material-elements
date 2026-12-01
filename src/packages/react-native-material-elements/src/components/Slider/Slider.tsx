import React, { useCallback, useMemo, useState } from 'react';
import { LayoutChangeEvent, View } from 'react-native';
import { useDesign, useIOSColors, useThemeColorsSelector, useThemeFontSelector } from '../../libraries';
import { getMinTouchTargetHitSlop } from '../Button/touchTarget';
import { getSliderAccessibilityProps, getSliderColors, getSliderContainerStyle, getSliderGeometry } from './Slider.helpers';
import { SLIDER_METRICS, styles } from './Slider.styles';
import { SliderProps } from './Slider.types';
import { resolveBounds, resolveStep } from './Slider.utils';
import { SliderThumb } from './SliderThumb';
import { SliderTrack } from './SliderTrack';
import { useSliderGesture } from './useSliderGesture';
import { useSliderValue } from './useSliderValue';

export const Slider = React.forwardRef<View, SliderProps>(
  (
    {
      value,
      defaultValue,
      min,
      max,
      step,
      onChange,
      onChangeEnd,
      showValue,
      marks,
      formatValue,
      color,
      trackColor,
      thumbColor,
      style,
      sx,
      design,
      onLayout,
      accessibilityLabel,
      accessibilityRole,
      accessibilityState,
      accessibilityValue,
      hitSlop,
      disabled = false,
      testID = 'slider',
      ...props
    },
    ref,
  ) => {
    const isIOS = useDesign(design) === 'ios';
    const iosColors = useIOSColors();
    const themeColors = useThemeColorsSelector();
    const themeFont = useThemeFontSelector();

    const bounds = useMemo(() => resolveBounds(min, max), [min, max]);
    const stepValue = resolveStep(step);
    const [width, setWidth] = useState(0);
    const { values, isControlled, setInternalValue } = useSliderValue({
      value,
      defaultValue,
      min: bounds.min,
      max: bounds.max,
      step: stepValue,
    });
    const isRange = values.length === 2;
    const metrics = isIOS ? SLIDER_METRICS.ios : SLIDER_METRICS.material;

    const { activeThumb, panHandlers, handleAccessibilityAction } = useSliderGesture({
      values,
      width,
      thumbSize: metrics.thumb,
      min: bounds.min,
      max: bounds.max,
      step: stepValue,
      disabled,
      isControlled,
      setInternalValue,
      onChange,
      onChangeEnd,
    });

    const handleLayout = useCallback(
      (event: LayoutChangeEvent) => {
        setWidth(event.nativeEvent.layout.width);
        onLayout?.(event);
      },
      [onLayout],
    );

    const colors = getSliderColors({ color, trackColor, thumbColor, isIOS, iosColors, themeColors });
    const { usableWidth, centers, fillStart, fillEnd } = getSliderGeometry({ values, bounds, metrics, width });

    return (
      <View
        {...props}
        ref={ref}
        testID={testID}
        style={[styles.container, getSliderContainerStyle({ height: metrics.height, disabled, isIOS, style, sx })]}
        accessibilityLabel={accessibilityLabel}
        {...getSliderAccessibilityProps({
          isRange,
          disabled,
          bounds,
          value: values[0],
          formatValue,
          accessibilityRole,
          accessibilityState,
          accessibilityValue,
          onAction: event => handleAccessibilityAction(0, event),
        })}
        hitSlop={hitSlop ?? getMinTouchTargetHitSlop(width, metrics.height)}
        onLayout={handleLayout}
        {...panHandlers}>
        <View pointerEvents="none" style={styles.layer}>
          <SliderTrack
            testID={testID}
            metrics={metrics}
            bounds={bounds}
            step={stepValue}
            showMarks={!!marks}
            usableWidth={usableWidth}
            fillStart={fillStart}
            fillEnd={fillEnd}
            activeColor={colors.activeColor}
            inactiveColor={colors.inactiveColor}
          />
          {values.map((item, index) => (
            <SliderThumb
              key={index}
              testID={testID}
              index={index}
              value={item}
              center={centers[index]}
              bounds={bounds}
              metrics={metrics}
              isIOS={isIOS}
              isRange={isRange}
              isActive={activeThumb === index}
              isLabelVisible={!!showValue || (!isIOS && activeThumb === index)}
              disabled={disabled}
              activeColor={colors.activeColor}
              handleColor={colors.handleColor}
              iosColors={iosColors}
              labelFontSize={themeFont['text-xs']}
              formatValue={formatValue}
              onAccessibilityAction={handleAccessibilityAction}
            />
          ))}
        </View>
      </View>
    );
  },
);

Slider.displayName = 'Slider';
