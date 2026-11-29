import React, { useMemo } from 'react';
import { Animated, StyleSheet, View } from 'react-native';
import { useAnnounceForAccessibility } from '../../hooks/useAnnounceForAccessibility';
import { useDesign, useIOSColors, useThemeColorsSelector } from '../../libraries';
import { Design, IOSColors } from '../../libraries/themes/design';
import { Theme } from '../../libraries/themes/theme';
import { generateElementStyles } from '../../utils';
import { Text } from '../Typography';
import {
  getToastOffset,
  iosAccent,
  iosMessageStyle,
  iosTitleStyle,
  iosToastStyle,
  materialAccent,
  materialMessageStyle,
  materialTitleStyle,
  materialToastStyle,
  styles,
  TOAST_GLYPHS,
} from './Toast.styles';
import { ToastProps, ToastType } from './Toast.types';
import { useToastController } from './useToastController';

interface ToastIconProps {
  type: ToastType;
  design: Design;
  colors: Theme;
  iosColors: IOSColors;
  testID: string;
}

const ToastIcon: React.FC<ToastIconProps> = ({ type, design, colors, iosColors, testID }) => {
  const isIOS = design === 'ios';
  const background = isIOS ? iosAccent(type, iosColors) : materialAccent(type, colors);
  const glyphColor = !isIOS && type === 'warning' ? colors.gray[900] : '#FFFFFF';

  return (
    <View testID={testID} style={[styles.icon, { backgroundColor: background }]}>
      <Text design={design} style={[styles.glyph, { color: glyphColor }]}>
        {TOAST_GLYPHS[type]}
      </Text>
    </View>
  );
};

/**
 * Host of the toasts shown with `toast.show`. Mount it once near the root of the app, after the rest of the UI.
 */
export const Toast: React.FC<ToastProps> = ({
  position: positionProp,
  duration = 3000,
  swipeToDismiss = true,
  extraSpace = 0,
  style,
  sx,
  testID = 'toast',
  design: designProp,
  ...props
}) => {
  const design = useDesign(designProp);
  const colors = useThemeColorsSelector();
  const iosColors = useIOSColors();
  const isIOS = design === 'ios';
  const sxStyle = useMemo(() => (sx ? generateElementStyles(sx) : undefined), [sx]);

  const { options, position, progress, dragY, panHandlers } = useToastController({
    defaultPosition: positionProp ?? (isIOS ? 'top' : 'bottom'),
    defaultDuration: duration,
    defaultSwipe: swipeToDismiss,
  });

  useAnnounceForAccessibility(options ? [options.title, options.message].filter(Boolean).join('. ') : undefined);

  if (!options) {
    return null;
  }

  const { type = 'info', title, message, icon } = options;
  const slide = progress.interpolate({ inputRange: [0, 1], outputRange: [position === 'top' ? -60 : 60, 0] });
  const hasTitle = Boolean(title);

  return (
    <Animated.View
      testID={`${testID}-container`}
      pointerEvents="box-none"
      style={[
        styles.container,
        getToastOffset(position, extraSpace),
        { opacity: progress, transform: [{ translateY: Animated.add(slide, dragY) }] },
      ]}>
      <View
        testID={testID}
        accessibilityRole="alert"
        accessibilityLiveRegion="polite"
        style={StyleSheet.flatten([
          styles.toast,
          isIOS ? [styles.iosToast, iosToastStyle(iosColors)] : [styles.materialToast, materialToastStyle(colors)],
          style,
          sxStyle,
        ])}
        {...props}
        {...panHandlers}>
        {icon === undefined ? (
          <ToastIcon type={type} design={design} colors={colors} iosColors={iosColors} testID={`${testID}-icon`} />
        ) : (
          icon
        )}
        <View style={styles.textWrapper}>
          {hasTitle ? (
            <Text
              design={design}
              variation="h5"
              testID={`${testID}-title`}
              style={isIOS ? iosTitleStyle(iosColors) : materialTitleStyle(colors)}>
              {title}
            </Text>
          ) : null}
          <Text
            design={design}
            variation="body2"
            testID={`${testID}-message`}
            style={isIOS ? iosMessageStyle(iosColors, hasTitle) : materialMessageStyle(colors)}>
            {message}
          </Text>
        </View>
      </View>
    </Animated.View>
  );
};
