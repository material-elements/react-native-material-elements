import React from 'react';
import { Animated, TouchableWithoutFeedback, View } from 'react-native';
import { useDesign, useIOSColors, useThemeColorsSelector, useThemeSwitchConfigSelector } from '../../libraries';
import { useReducedMotion, useThemedProps } from '../../hooks';
import { getMinTouchTargetHitSlop } from '../Button/touchTarget';
import {
  getActiveTrackColor,
  getContainerStyle,
  getInactiveTrackColor,
  getThumbAnimationStyle,
  getThumbStyle,
  getThumbTranslateRange,
} from './Switch.helpers';
import { styles } from './Switch.styles';
import { SwitchProps } from './Switch.types';
import { getBgDuration, getToggleDuration, useSwitchAnimation } from './useSwitchAnimation';
import { useSwitchLayout } from './useSwitchLayout';

export * from './Switch.types';

export const Switch = React.forwardRef<View, SwitchProps>(
  (
    {
      onToggle,
      wrapperActiveBgColor,
      wrapperDefaultBgColor,
      thumbStyles,
      style,
      sx,
      containerTestID,
      thumbTestID,
      variant = 'primary',
      size = 'medium',
      type = 'ios',
      overrideRootToggleBgDuration,
      toggleWrapperBgDuration,
      toggleDuration,
      overrideRootToggleDuration,
      isActive = false,
      thumbIcon,
      design,
      accessibilityState,
      hitSlop,
      ...props
    },
    ref,
  ) => {
    const isIOS = useDesign(design) === 'ios';
    const iosColors = useIOSColors();
    const themeColors = useThemeColorsSelector();
    const switchThemeConfig = useThemeSwitchConfigSelector();
    const reduceMotion = useReducedMotion();
    const { thumbIcon: thumbThemedIcon } = useThemedProps({ thumbIcon });
    const { containerSize, thumbWidth, handleContainerLayout, handleThumbLayout } = useSwitchLayout();

    const { thumbPosition, trackColorProgress, thumbStretch } = useSwitchAnimation({
      isActive,
      size,
      type,
      reduceMotion,
      toggleDuration: getToggleDuration({
        overrideToggle: overrideRootToggleDuration,
        toggleDuration,
        themeToggleDuration: switchThemeConfig?.toggleDuration,
      }),
      bgDuration: getBgDuration({
        overrideBg: overrideRootToggleBgDuration,
        toggleDuration,
        toggleWrapperBgDuration,
        themeBgDuration: switchThemeConfig?.toggleWrapperBgDuration,
      }),
    });

    const trackColorArgs = { isIOS, iosColors, themeColors, themeConfig: switchThemeConfig };
    const backgroundColor = trackColorProgress.interpolate({
      inputRange: [0, 1],
      outputRange: [
        getInactiveTrackColor(wrapperDefaultBgColor, trackColorArgs),
        getActiveTrackColor(wrapperActiveBgColor, variant, trackColorArgs),
      ],
    });
    const thumbRange = getThumbTranslateRange({
      isAndroidSwitch: type === 'android' && !isIOS,
      containerWidth: containerSize.width,
      thumbWidth,
    });

    return (
      <View ref={ref}>
        <TouchableWithoutFeedback
          onPress={onToggle}
          accessibilityRole="switch"
          accessibilityState={{ checked: isActive, disabled: !!props.disabled, ...accessibilityState }}
          hitSlop={hitSlop ?? getMinTouchTargetHitSlop(containerSize.width, containerSize.height)}
          {...props}>
          <Animated.View
            style={getContainerStyle({
              size,
              type,
              style,
              sx,
              disabled: props.disabled,
              isIOS,
              backgroundColor,
              themeConfig: switchThemeConfig,
            })}
            onLayout={handleContainerLayout}
            testID={containerTestID}>
            <Animated.View
              style={getThumbStyle({
                size,
                thumbStyles,
                isIOS,
                animationStyle: getThumbAnimationStyle({ thumbPosition, thumbStretch, range: thumbRange }),
                themeConfig: switchThemeConfig,
              })}
              onLayout={handleThumbLayout}
              testID={thumbTestID}>
              {thumbThemedIcon && <View style={styles.thumbIconContainer}>{thumbThemedIcon}</View>}
            </Animated.View>
          </Animated.View>
        </TouchableWithoutFeedback>
      </View>
    );
  },
);
Switch.displayName = 'Switch';
