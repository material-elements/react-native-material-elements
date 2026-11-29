import React, { forwardRef, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AccessibilityActionEvent, Animated, TouchableWithoutFeedback, View } from 'react-native';
import { useReducedMotion } from '../../hooks';
import { useDesign, useIOSColors } from '../../libraries';
import { getScaleTransform } from '../../utils';
import { Box } from '../Box';
import { createModalBackgroundStyles } from './Portal.styles';
import { ModalContainerProps } from './Portal.types';

export const ModalContainer = forwardRef<View, ModalContainerProps>(
  ({ style, sx, onClose, children, rootWrapperTestID, visible, origin = 'center', design: designProp, ...props }, ref) => {
    const animatedValue = useRef(new Animated.Value(0)).current;
    const [layout, setLayout] = useState({ width: 0, height: 0 });
    const design = useDesign(designProp);
    const iosColors = useIOSColors();
    const reduceMotion = useReducedMotion();
    const overlayColor = design === 'ios' ? iosColors.overlay : undefined;

    const styles = useMemo(() => createModalBackgroundStyles(overlayColor), [overlayColor]);

    const onPressHandler = () => {
      if (onClose) {
        onClose();
      }
    };

    const accessibilityActions = useMemo(() => (onClose ? [{ name: 'escape', label: 'Dismiss' }] : undefined), [onClose]);

    const onAccessibilityAction = useCallback(
      (event: AccessibilityActionEvent) => {
        if (event.nativeEvent.actionName === 'escape') {
          onClose?.();
        }
      },
      [onClose],
    );

    useEffect(() => {
      const toValue = visible ? 1 : 0;

      if (reduceMotion) {
        Animated.timing(animatedValue, { toValue, duration: 0, useNativeDriver: true }).start();
      } else {
        Animated.spring(animatedValue, { toValue, useNativeDriver: true }).start();
      }
    }, [animatedValue, visible, reduceMotion]);

    const scaleTransform = animatedValue.interpolate({
      inputRange: [0, 1],
      outputRange: [0.95, 1],
    });

    return (
      <TouchableWithoutFeedback onPress={onPressHandler} testID={rootWrapperTestID} accessible={false}>
        <Box
          style={[styles, style]}
          sx={sx}
          ref={ref}
          accessibilityViewIsModal
          accessibilityActions={accessibilityActions}
          onAccessibilityAction={onAccessibilityAction}
          {...props}>
          <Animated.View
            onLayout={e => setLayout(e.nativeEvent.layout)}
            style={{ transform: getScaleTransform(scaleTransform, layout, origin) }}>
            {children}
          </Animated.View>
        </Box>
      </TouchableWithoutFeedback>
    );
  },
);
