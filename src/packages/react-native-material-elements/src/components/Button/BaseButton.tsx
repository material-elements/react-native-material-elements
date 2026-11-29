import React, { useCallback, useRef, useState } from 'react';
import {
  Animated,
  GestureResponderEvent,
  LayoutChangeEvent,
  LayoutRectangle,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import { useReducedMotion } from '../../hooks';
import { IOS_PRESSED_OPACITY, useDesign } from '../../libraries';
import { Box } from '../Box';
import { Ripple } from '../Ripple';
import { RippleInterface } from '../Ripple/Ripple.types';
import { baseButtonStyles } from './Button.styles';
import { BaseButtonProps } from './Button.types';
import { getMinTouchTargetHitSlop } from './touchTarget';

export const BaseButton = React.forwardRef<View, BaseButtonProps>(
  (
    {
      disableRipple,
      disabled,
      children,
      rippleProps,
      rippleEdge,
      style,
      sx,
      buttonContainerStyle,
      onLayout: onLayoutHandler,
      onPress: onPressHandler,
      onLongPress: onLongPressHandler,
      componentWrapperProps,
      scaleAnimationValue = 0.99,
      disableScaleAnimation = false,
      scaleAnimationDuration = 200,
      fullWidth,
      design,
      onPressIn: onPressInHandler,
      onPressOut: onPressOutHandler,
      accessibilityState,
      hitSlop,
      ...props
    },
    ref,
  ) => {
    const isIOS = useDesign(design) === 'ios';
    const rippleRef = useRef<RippleInterface>(null);
    const [buttonLayoutRectangle, setButtonLayoutRectangle] = useState<LayoutRectangle>();
    const [pressed, setPressed] = useState(false);
    const scaleValue = useRef(new Animated.Value(1)).current;
    const reduceMotion = useReducedMotion();
    const animationDuration = reduceMotion ? 0 : scaleAnimationDuration;

    const iosPressInHandler = (event: GestureResponderEvent) => {
      setPressed(true);
      onPressInHandler?.(event);
    };

    const iosPressOutHandler = (event: GestureResponderEvent) => {
      setPressed(false);
      onPressOutHandler?.(event);
    };

    const handlePressIn = () => {
      Animated.timing(scaleValue, {
        toValue: scaleAnimationValue,
        duration: animationDuration,
        useNativeDriver: true,
      }).start(handlePressOut);
    };

    const handlePressOut = () => {
      Animated.timing(scaleValue, {
        toValue: 1,
        duration: animationDuration,
        useNativeDriver: true,
      }).start();
    };

    const buttonPressHandler = (event: GestureResponderEvent) => {
      if (onPressHandler && typeof onPressHandler === 'function' && !disabled) {
        if (!disableScaleAnimation && !isIOS) {
          handlePressIn();
        }
        const { locationX, locationY } = event.nativeEvent;
        if (rippleRef.current && buttonLayoutRectangle) {
          if (rippleEdge) {
            rippleRef.current?.createRippleFromPosition(rippleEdge, buttonLayoutRectangle);
          } else {
            rippleRef.current.startRipple(locationX, locationY);
          }
        }
        onPressHandler(event);
      }
    };

    const buttonLongPressHandler = (event: GestureResponderEvent) => {
      if (onLongPressHandler && !disabled) {
        const { locationX, locationY } = event.nativeEvent;
        if (rippleRef.current && buttonLayoutRectangle) {
          if (rippleEdge) {
            rippleRef.current?.createRippleFromPosition(rippleEdge, buttonLayoutRectangle);
          } else {
            rippleRef.current.startRipple(locationX, locationY);
          }
        }
        onLongPressHandler(event);
      }
    };

    const buttonLayoutHandler = useCallback(
      (event: LayoutChangeEvent) => {
        const { layout } = event.nativeEvent;
        setButtonLayoutRectangle(layout);
        if (onLayoutHandler && typeof onLayoutHandler === 'function') {
          onLayoutHandler(event);
        }
      },
      [onLayoutHandler],
    );

    return (
      <Box>
        <Box ref={ref} sx={sx} style={[baseButtonStyles({ fullWidth }), buttonContainerStyle]}>
          <TouchableWithoutFeedback
            onPress={buttonPressHandler}
            onLongPress={buttonLongPressHandler}
            onLayout={buttonLayoutHandler}
            disabled={disabled}
            accessibilityRole="button"
            accessibilityState={{ disabled: !!disabled, ...accessibilityState }}
            hitSlop={hitSlop ?? getMinTouchTargetHitSlop(buttonLayoutRectangle?.width, buttonLayoutRectangle?.height)}
            onPressIn={isIOS ? iosPressInHandler : onPressInHandler}
            onPressOut={isIOS ? iosPressOutHandler : onPressOutHandler}
            {...props}>
            <Animated.View
              pointerEvents="box-only"
              style={
                isIOS
                  ? [style, pressed && !disabled && { opacity: IOS_PRESSED_OPACITY }]
                  : [{ transform: [{ scale: scaleValue }] }, style]
              }
              {...componentWrapperProps}>
              {children}
              {disableRipple || isIOS ? null : <Ripple ref={rippleRef} {...rippleProps} />}
            </Animated.View>
          </TouchableWithoutFeedback>
        </Box>
      </Box>
    );
  },
);
