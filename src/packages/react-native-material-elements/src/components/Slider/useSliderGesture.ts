import { useRef, useState } from 'react';
import {
  AccessibilityActionEvent,
  GestureResponderEvent,
  I18nManager,
  PanResponder,
  PanResponderGestureState,
} from 'react-native';
import { SliderProps, SliderValue } from './Slider.types';
import {
  ACCESSIBILITY_ACTION_DIRECTION,
  clamp,
  constrainThumbValue,
  getAccessibilityStepSize,
  isSameValue,
  pickThumbIndex,
  snapValue,
  toSliderValue,
} from './Slider.utils';

type UseSliderGestureArgs = Pick<SliderProps, 'onChange' | 'onChangeEnd'> & {
  values: number[];
  width: number;
  thumbSize: number;
  min: number;
  max: number;
  step: number;
  disabled: boolean;
  isControlled: boolean;
  setInternalValue: (value: SliderValue) => void;
};

export const useSliderGesture = ({
  values,
  width,
  thumbSize,
  min,
  max,
  step,
  disabled,
  isControlled,
  setInternalValue,
  onChange,
  onChangeEnd,
}: UseSliderGestureArgs) => {
  const [activeThumb, setActiveThumb] = useState<number | null>(null);

  // The pan responder is created once, so it reads the props of the latest render through this ref.
  const latest = useRef({ values, width, thumb: thumbSize, min, max, step, disabled, isControlled, onChange, onChangeEnd });
  latest.current = { values, width, thumb: thumbSize, min, max, step, disabled, isControlled, onChange, onChangeEnd };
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
    const next = constrainThumbValue(snapValue(raw, lower, upper, stepSize), base, thumb);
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
        const base = latest.current.values;
        const thumb = pickThumbIndex(base, positionToValue(position), latest.current.max);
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

  const handleAccessibilityAction = (thumb: number, event: AccessibilityActionEvent) => {
    const { values: current, step: stepSize, min: lower, max: upper } = latest.current;
    const direction = ACCESSIBILITY_ACTION_DIRECTION[event.nativeEvent.actionName];
    if (latest.current.disabled || !direction) {
      return;
    }
    const nextValues = commit(current, thumb, current[thumb] + direction * getAccessibilityStepSize(stepSize, lower, upper));
    if (nextValues) {
      latest.current.onChangeEnd?.(toSliderValue(nextValues));
    }
  };

  // Only reads refs and stable setters, so the first-render closure is always current.
  const stableAccessibilityAction = useRef(handleAccessibilityAction).current;

  return { activeThumb, panHandlers: panResponder.panHandlers, handleAccessibilityAction: stableAccessibilityAction };
};
