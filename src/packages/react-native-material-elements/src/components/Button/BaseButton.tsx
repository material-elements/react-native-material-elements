import React from 'react';
import { Animated, TouchableWithoutFeedback, View } from 'react-native';
import { useDesign } from '../../libraries';
import { Box } from '../Box';
import { Ripple } from '../Ripple';
import { baseButtonStyles } from './Button.styles';
import { BaseButtonProps } from './Button.types';
import { useBaseButton } from './useBaseButton';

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
      onLayout,
      onPress,
      onLongPress,
      componentWrapperProps,
      scaleAnimationValue,
      disableScaleAnimation,
      scaleAnimationDuration,
      fullWidth,
      design,
      onPressIn,
      onPressOut,
      accessibilityState,
      hitSlop,
      ...props
    },
    ref,
  ) => {
    const isIOS = useDesign(design) === 'ios';
    const button = useBaseButton({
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
      scaleAnimationValue,
      disableScaleAnimation,
      scaleAnimationDuration,
    });

    return (
      <Box>
        <Box ref={ref} sx={sx} style={[baseButtonStyles({ fullWidth }), buttonContainerStyle]}>
          <TouchableWithoutFeedback
            onPress={button.handlePress}
            onLongPress={button.handleLongPress}
            onLayout={button.handleLayout}
            disabled={disabled}
            accessibilityRole="button"
            accessibilityState={{ disabled: !!disabled, ...accessibilityState }}
            hitSlop={button.hitSlop}
            onPressIn={button.onPressIn}
            onPressOut={button.onPressOut}
            {...props}>
            <Animated.View pointerEvents="box-only" style={button.wrapperStyle} {...componentWrapperProps}>
              {children}
              {disableRipple || isIOS ? null : <Ripple ref={button.rippleRef} {...rippleProps} />}
            </Animated.View>
          </TouchableWithoutFeedback>
        </Box>
      </Box>
    );
  },
);
