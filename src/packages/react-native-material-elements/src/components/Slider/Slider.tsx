import React, { useRef, useState } from 'react';
import {
  AccessibilityActionEvent,
  GestureResponderEvent,
  I18nManager,
  LayoutChangeEvent,
  PanResponder,
  PanResponderGestureState,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';
import {
  getIOSShadow,
  IOS_DISABLED_OPACITY,
  iosFont,
  iosFontFamily,
  useDesign,
  useIOSColors,
  useThemeColorsSelector,
  useThemeFontSelector,
} from '../../libraries';
import { generateElementStyles } from '../../utils';
import { getMinTouchTargetHitSlop } from '../Button/touchTarget';
import { LABEL_WIDTH, MARK_SIZE, SLIDER_METRICS, styles } from './Slider.styles';
import { SliderProps, SliderValue } from './Slider.types';
import {
  clamp,
  getMarks,
  getRatio,
  isSameValue,
  normalizeValue,
  resolveBounds,
  resolveStep,
  snapValue,
  toSliderValue,
} from './Slider.utils';

const MATERIAL_DISABLED_OPACITY = 0.38;
const RANGE_THUMB_LABELS = ['Minimum value', 'Maximum value'];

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
      disabled = false,
      showValue = false,
      marks = false,
      formatValue,
      color,
      trackColor,
      thumbColor,
      style,
      sx,
      design,
      testID = 'slider',
      onLayout,
      accessibilityLabel,
      accessibilityRole,
      accessibilityState,
      accessibilityValue,
      hitSlop,
      ...props
    },
    ref,
  ) => {
    const isIOS = useDesign(design) === 'ios';
    const iosColors = useIOSColors();
    const themeColors = useThemeColorsSelector();
    const themeFont = useThemeFontSelector();

    const bounds = resolveBounds(min, max);
    const stepValue = resolveStep(step);
    const isControlled = value !== undefined;
    const [internalValue, setInternalValue] = useState<SliderValue | undefined>(defaultValue);
    const [width, setWidth] = useState(0);
    const [activeThumb, setActiveThumb] = useState<number | null>(null);

    const values = normalizeValue(isControlled ? value : internalValue, bounds.min, bounds.max, stepValue);
    const isRange = values.length === 2;
    const metrics = isIOS ? SLIDER_METRICS.ios : SLIDER_METRICS.material;
    const usableWidth = Math.max(width - metrics.thumb, 0);

    // The pan responder is created once, so it reads the props of the latest render through this ref.
    const snapshot = {
      values,
      width,
      thumb: metrics.thumb,
      min: bounds.min,
      max: bounds.max,
      step: stepValue,
      disabled,
      isControlled,
      onChange,
      onChangeEnd,
    };
    const latest = useRef(snapshot);
    latest.current = snapshot;
    const drag = useRef({ active: false, thumb: 0, startPosition: 0, values: [] as number[] });

    // Positions are measured from the start edge, so touches are mirrored in RTL.
    const toStartPosition = (x: number) => (I18nManager.isRTL ? latest.current.width - x : x);

    const positionToValue = (position: number) => {
      const { width: layoutWidth, thumb, min: lower, max: upper, step: stepSize } = latest.current;
      const usable = Math.max(layoutWidth - thumb, 0);
      const ratio = usable === 0 ? 0 : clamp((position - thumb / 2) / usable, 0, 1);
      return snapValue(lower + ratio * (upper - lower), lower, upper, stepSize);
    };

    const commit = (base: number[], thumb: number, raw: number) => {
      const { min: lower, max: upper, step: stepSize, isControlled: controlled } = latest.current;
      let next = snapValue(raw, lower, upper, stepSize);
      if (base.length === 2) {
        next = thumb === 0 ? Math.min(next, base[1]) : Math.max(next, base[0]);
      }
      const nextValues = base.map((item, index) => (index === thumb ? next : item));
      if (isSameValue(nextValues, base)) {
        return null;
      }
      if (!controlled) {
        setInternalValue(toSliderValue(nextValues));
      }
      latest.current.onChange?.(toSliderValue(nextValues));
      return nextValues;
    };

    const pickThumb = (position: number) => {
      const current = latest.current.values;
      if (current.length === 1) {
        return 0;
      }
      const target = positionToValue(position);
      const startDistance = Math.abs(target - current[0]);
      const endDistance = Math.abs(target - current[1]);
      if (startDistance !== endDistance) {
        return startDistance < endDistance ? 0 : 1;
      }
      if (target !== current[0]) {
        return target < current[0] ? 0 : 1;
      }
      return current[0] >= latest.current.max ? 0 : 1;
    };

    const finishDrag = () => {
      if (!drag.current.active) {
        return;
      }
      drag.current.active = false;
      setActiveThumb(null);
      latest.current.onChangeEnd?.(toSliderValue(drag.current.values));
    };

    const panResponder = useRef(
      PanResponder.create({
        onStartShouldSetPanResponder: () => !latest.current.disabled,
        onMoveShouldSetPanResponder: () => !latest.current.disabled,
        onPanResponderTerminationRequest: () => false,
        onPanResponderGrant: (event: GestureResponderEvent) => {
          const position = toStartPosition(event.nativeEvent.locationX);
          const thumb = pickThumb(position);
          const base = latest.current.values;
          drag.current = { active: true, thumb, startPosition: position, values: base };
          setActiveThumb(thumb);
          drag.current.values = commit(base, thumb, positionToValue(position)) ?? base;
        },
        onPanResponderMove: (_event: GestureResponderEvent, gesture: PanResponderGestureState) => {
          const { active, thumb, startPosition, values: base } = drag.current;
          if (active) {
            drag.current.values =
              commit(base, thumb, positionToValue(startPosition + (I18nManager.isRTL ? -gesture.dx : gesture.dx))) ?? base;
          }
        },
        onPanResponderRelease: finishDrag,
        onPanResponderTerminate: finishDrag,
      }),
    ).current;

    const handleAccessibilityAction = (thumb: number) => (event: AccessibilityActionEvent) => {
      const { values: current, step: stepSize, min: lower, max: upper } = latest.current;
      const { actionName } = event.nativeEvent;
      if (latest.current.disabled || (actionName !== 'increment' && actionName !== 'decrement')) {
        return;
      }
      const direction = actionName === 'increment' ? 1 : -1;
      const nextValues = commit(current, thumb, current[thumb] + direction * (stepSize || (upper - lower) / 10));
      if (nextValues) {
        latest.current.onChangeEnd?.(toSliderValue(nextValues));
      }
    };

    const handleLayout = (event: LayoutChangeEvent) => {
      setWidth(event.nativeEvent.layout.width);
      onLayout?.(event);
    };

    const format = (item: number) => (formatValue ? formatValue(item) : String(item));
    const activeColor = color ?? (isIOS ? iosColors.blue : themeColors.primary[500]);
    const inactiveColor = trackColor ?? (isIOS ? iosColors.fill : themeColors.gray[300]);
    const handleColor = thumbColor ?? (isIOS ? iosColors.white : activeColor);
    const centers = values.map(item => getRatio(item, bounds.min, bounds.max) * usableWidth + metrics.thumb / 2);
    const fillStart = isRange ? centers[0] : 0;
    const fillEnd = centers[centers.length - 1];
    const trackTop = (metrics.height - metrics.track) / 2;
    const markValues = marks ? getMarks(bounds.min, bounds.max, stepValue) : [];

    const renderThumb = (item: number, index: number) => {
      const isLabelVisible = showValue || (!isIOS && activeThumb === index);
      const thumbStyle: ViewStyle = {
        start: centers[index] - metrics.thumb / 2,
        top: (metrics.height - metrics.thumb) / 2,
        width: metrics.thumb,
        height: metrics.thumb,
        borderRadius: metrics.thumb / 2,
        backgroundColor: handleColor,
        zIndex: activeThumb === index ? 2 : 1,
        ...(isIOS && { ...getIOSShadow('md'), borderWidth: StyleSheet.hairlineWidth, borderColor: 'rgba(0,0,0,0.08)' }),
      };

      return (
        <View
          key={index}
          testID={`${testID}-thumb-${index}`}
          style={[styles.thumb, thumbStyle]}
          accessible={isRange}
          accessibilityRole={isRange ? 'adjustable' : undefined}
          accessibilityLabel={isRange ? RANGE_THUMB_LABELS[index] : undefined}
          accessibilityValue={isRange ? { min: bounds.min, max: bounds.max, now: item, text: format(item) } : undefined}
          accessibilityActions={isRange ? [{ name: 'increment' }, { name: 'decrement' }] : undefined}
          accessibilityState={isRange ? { disabled } : undefined}
          onAccessibilityAction={isRange ? handleAccessibilityAction(index) : undefined}>
          {isLabelVisible && (
            <View
              testID={`${testID}-label-${index}`}
              style={[styles.labelWrapper, { bottom: metrics.thumb + 4, start: (metrics.thumb - LABEL_WIDTH) / 2 }]}>
              <View style={isIOS ? undefined : [styles.bubble, { backgroundColor: activeColor }]}>
                <Text
                  allowFontScaling={false}
                  style={
                    isIOS
                      ? { color: iosColors.secondaryLabel, fontSize: iosFont.footnote, fontFamily: iosFontFamily }
                      : [styles.bubbleText, { fontSize: themeFont['text-xs'] }]
                  }>
                  {format(item)}
                </Text>
              </View>
            </View>
          )}
        </View>
      );
    };

    return (
      <View
        {...props}
        ref={ref}
        testID={testID}
        style={[
          styles.container,
          { height: metrics.height },
          disabled && { opacity: isIOS ? IOS_DISABLED_OPACITY : MATERIAL_DISABLED_OPACITY },
          style,
          sx && generateElementStyles(sx),
        ]}
        accessible={!isRange}
        accessibilityRole={accessibilityRole ?? (isRange ? undefined : 'adjustable')}
        accessibilityLabel={accessibilityLabel}
        accessibilityState={{ disabled, ...accessibilityState }}
        accessibilityValue={
          accessibilityValue ??
          (isRange ? undefined : { min: bounds.min, max: bounds.max, now: values[0], text: format(values[0]) })
        }
        hitSlop={hitSlop ?? getMinTouchTargetHitSlop(width, metrics.height)}
        accessibilityActions={isRange ? undefined : [{ name: 'increment' }, { name: 'decrement' }]}
        onAccessibilityAction={isRange ? undefined : handleAccessibilityAction(0)}
        onLayout={handleLayout}
        {...panResponder.panHandlers}>
        <View pointerEvents="none" style={styles.layer}>
          <View
            testID={`${testID}-track`}
            style={[
              styles.track,
              { top: trackTop, height: metrics.track, borderRadius: metrics.track / 2, backgroundColor: inactiveColor },
            ]}
          />
          <View
            testID={`${testID}-fill`}
            style={[
              styles.fill,
              {
                top: trackTop,
                start: fillStart,
                width: Math.max(fillEnd - fillStart, 0),
                height: metrics.track,
                borderRadius: metrics.track / 2,
                backgroundColor: activeColor,
              },
            ]}
          />
          {markValues.map((mark, index) => {
            const position = getRatio(mark, bounds.min, bounds.max) * usableWidth + metrics.thumb / 2;
            const isFilled = position >= fillStart && position <= fillEnd;
            const markColor = isFilled ? 'rgba(255,255,255,0.7)' : activeColor;
            return (
              <View
                key={index}
                testID={`${testID}-mark-${index}`}
                style={[
                  styles.mark,
                  {
                    start: position - MARK_SIZE / 2,
                    top: (metrics.height - MARK_SIZE) / 2,
                    backgroundColor: markColor,
                  },
                ]}
              />
            );
          })}
          {values.map(renderThumb)}
        </View>
      </View>
    );
  },
);

Slider.displayName = 'Slider';
