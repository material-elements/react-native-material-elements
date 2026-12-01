import { useCallback, useRef, useState } from 'react';
import { Animated, GestureResponderEvent, LayoutChangeEvent, LayoutRectangle, StyleProp, ViewStyle } from 'react-native';
import { useReducedMotion } from '../../hooks';
import { IOS_PRESSED_OPACITY } from '../../libraries';
import { RippleInterface } from '../Ripple/Ripple.types';
import { BaseButtonProps } from './Button.types';
import { getMinTouchTargetHitSlop } from './touchTarget';

const DEFAULT_SCALE_VALUE = 0.99;
const DEFAULT_SCALE_DURATION = 200;

type ScaleOptions = Pick<BaseButtonProps, 'scaleAnimationValue' | 'disableScaleAnimation' | 'scaleAnimationDuration'>;

const useScaleAnimation = ({
  scaleAnimationValue = DEFAULT_SCALE_VALUE,
  disableScaleAnimation = false,
  scaleAnimationDuration = DEFAULT_SCALE_DURATION,
}: ScaleOptions) => {
  const scaleValue = useRef(new Animated.Value(1)).current;
  const reduceMotion = useReducedMotion();
  const duration = reduceMotion ? 0 : scaleAnimationDuration;

  const animateTo = (toValue: number, callback?: Animated.EndCallback) =>
    Animated.timing(scaleValue, { toValue, duration, useNativeDriver: true }).start(callback);

  const scalePress = () => {
    if (!disableScaleAnimation) {
      animateTo(scaleAnimationValue, () => animateTo(1));
    }
  };

  return { scaleValue, scalePress };
};

const useIOSPressedState = (
  isIOS: boolean,
  onPressIn: BaseButtonProps['onPressIn'],
  onPressOut: BaseButtonProps['onPressOut'],
) => {
  const [pressed, setPressed] = useState(false);

  if (!isIOS) {
    return { pressed, onPressIn, onPressOut };
  }

  return {
    pressed,
    onPressIn: (event: GestureResponderEvent) => {
      setPressed(true);
      onPressIn?.(event);
    },
    onPressOut: (event: GestureResponderEvent) => {
      setPressed(false);
      onPressOut?.(event);
    },
  };
};

const triggerRipple = (
  ripple: RippleInterface | null,
  layout: LayoutRectangle | undefined,
  rippleEdge: BaseButtonProps['rippleEdge'],
  event: GestureResponderEvent,
) => {
  if (!ripple || !layout) {
    return;
  }
  if (rippleEdge) {
    ripple.createRippleFromPosition(rippleEdge, layout);
    return;
  }
  const { locationX, locationY } = event.nativeEvent;
  ripple.startRipple(locationX, locationY);
};

type HandlerOptions = Pick<
  BaseButtonProps,
  | 'disabled'
  | 'rippleEdge'
  | 'onLayout'
  | 'onPress'
  | 'onLongPress'
  | 'onPressIn'
  | 'onPressOut'
  | 'hitSlop'
  | 'scaleAnimationValue'
  | 'disableScaleAnimation'
  | 'scaleAnimationDuration'
> & { isIOS: boolean; style: StyleProp<ViewStyle> };

export const useBaseButton = ({
  disabled,
  rippleEdge,
  onLayout,
  onPress,
  onLongPress,
  onPressIn,
  onPressOut,
  hitSlop,
  isIOS,
  style,
  ...scaleOptions
}: HandlerOptions) => {
  const rippleRef = useRef<RippleInterface>(null);
  const [layoutRectangle, setLayoutRectangle] = useState<LayoutRectangle>();
  const { scaleValue, scalePress } = useScaleAnimation(scaleOptions);
  const press = useIOSPressedState(isIOS, onPressIn, onPressOut);

  const handlePress = (event: GestureResponderEvent) => {
    if (typeof onPress !== 'function' || disabled) {
      return;
    }
    if (!isIOS) {
      scalePress();
    }
    triggerRipple(rippleRef.current, layoutRectangle, rippleEdge, event);
    onPress(event);
  };

  const handleLongPress = (event: GestureResponderEvent) => {
    if (!onLongPress || disabled) {
      return;
    }
    triggerRipple(rippleRef.current, layoutRectangle, rippleEdge, event);
    onLongPress(event);
  };

  const handleLayout = useCallback(
    (event: LayoutChangeEvent) => {
      setLayoutRectangle(event.nativeEvent.layout);
      if (typeof onLayout === 'function') {
        onLayout(event);
      }
    },
    [onLayout],
  );

  const resolvedHitSlop = hitSlop ?? getMinTouchTargetHitSlop(layoutRectangle?.width, layoutRectangle?.height);
  const wrapperStyle = isIOS
    ? [style, press.pressed && !disabled && { opacity: IOS_PRESSED_OPACITY }]
    : [{ transform: [{ scale: scaleValue }] }, style];

  return {
    rippleRef,
    handlePress,
    handleLongPress,
    handleLayout,
    hitSlop: resolvedHitSlop,
    wrapperStyle,
    onPressIn: press.onPressIn,
    onPressOut: press.onPressOut,
  };
};
