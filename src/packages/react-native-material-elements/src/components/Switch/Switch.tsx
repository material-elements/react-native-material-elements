import React, { useEffect, useRef, useState } from 'react';
import { Animated, I18nManager, LayoutChangeEvent, StyleSheet, TouchableWithoutFeedback, View, ViewStyle } from 'react-native';
import {
  Design,
  getIOSShadow,
  IOS_DISABLED_OPACITY,
  useDesign,
  useIOSColors,
  useThemeColorsSelector,
  useThemeSwitchConfigSelector,
} from '../../libraries';
import { BaseStyles } from '../../libraries/style/styleTypes';
import { DefaultVariationOptions, generateElementStyles, getVariant, VariantTypes, VariationThemeConfig } from '../../utils';
import { getIOSSwitchSizes, getSwitchSizes } from './utils';
import { ThemedIconProp, useReducedMotion, useThemedProps } from '../../hooks';
import { getMinTouchTargetHitSlop } from '../Button/touchTarget';

export type SwitchThemeConfig = {
  colors?: VariationThemeConfig<DefaultVariationOptions>;
};

/**
 * Define a union type for the possible size of a switch component
 */
export type SwitchSize = 'small' | 'medium' | 'large';

export type SwitchType = 'ios' | 'android';

export interface SwitchProps extends Omit<React.ComponentPropsWithoutRef<typeof TouchableWithoutFeedback>, 'onPress' | 'style'> {
  /**
   * Callback function that is called when the switch is toggled.
   */
  onToggle?: () => void;

  /**
   * Duration of the toggle animation in milliseconds.
   * Controls how long the animation takes to transition from one state to another. Defaults to 200ms.
   */
  toggleDuration?: number;

  /**
   * Override root toggle duration config
   */
  overrideRootToggleDuration?: boolean;

  /**
   * Duration of the toggle wrapper animation in milliseconds.
   * Controls how long the animation takes to transition from one state to another. Defaults to 200ms.
   */
  toggleWrapperBgDuration?: number;

  /**
   * Override root toggle bg duration config
   */
  overrideRootToggleBgDuration?: boolean;

  /**
   * Active background color of the switch component
   */
  wrapperDefaultBgColor?: string;

  /**
   * Default background color of the switch component
   */
  wrapperActiveBgColor?: string;

  /**
   * Custom styles for the thumb (the movable part) of the switch.
   * Accepts a style object to customize the appearance of the thumb.
   */
  thumbStyles?: ViewStyle;

  /**
   * Custom styles for the switch container.
   * Accepts a style object to customize the appearance of the switch container.
   */
  style?: ViewStyle;

  /**
   * Additional styles that can be applied to the switch component.
   * This property allows for the inclusion of any base styles, making the component more flexible.
   */
  sx?: BaseStyles;

  /**
   * including 'primary', 'secondary', 'success', 'error', 'info', or 'warning'.
   */
  variant?: VariantTypes;

  /**
   * including 'small', 'medium', 'large',
   */
  size?: SwitchSize;

  /**
   * testID for the switch container
   */
  containerTestID?: string;

  /**
   * testID for the switch thumb
   */
  thumbTestID?: string;

  /**
   * Active state of the switch
   */
  isActive?: boolean;

  /**
   * Switch type
   */
  type?: SwitchType;

  /**
   * Thumb icon
   */
  thumbIcon?: ThemedIconProp;

  /**
   * Visual language of the switch. `ios` renders the native iOS switch (51x31 green track, white thumb with shadow) on every platform.
   * Takes precedence over the ThemeProvider `design`.
   */
  design?: Design;
}

export interface GetSwitchSizesArgs extends Pick<SwitchProps, 'size' | 'type'> {}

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
      overrideRootToggleBgDuration = false,
      toggleWrapperBgDuration = 200,
      toggleDuration = 220,
      overrideRootToggleDuration = false,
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
    const isAndroidSwitch = type === 'android' && !isIOS;

    const { thumbIcon: thumbThemedIcon } = useThemedProps({
      thumbIcon,
    });

    const animatedValue = useRef(new Animated.Value(0)).current;
    const switchWrapperBgAnimatedValue = useRef(new Animated.Value(0)).current;
    const switchScaleXAnimatedValue = useRef(new Animated.Value(0)).current;

    const reduceMotion = useReducedMotion();
    const [containerWidth, setContainerWidth] = useState(0);
    const [containerHeight, setContainerHeight] = useState(0);
    const [thumbWidth, setThumbWidth] = useState(0);

    const themeColors = useThemeColorsSelector();
    const switchThemeConfig = useThemeSwitchConfigSelector();

    const switchWrapperDefaultBgColor = wrapperDefaultBgColor ?? switchThemeConfig?.wrapperDefaultBgColor;
    const switchWrapperActiveBgColor = wrapperActiveBgColor ?? switchThemeConfig?.wrapperActiveBgColor;

    const switchToggleBgDuration = () => {
      if (overrideRootToggleBgDuration) {
        return toggleDuration;
      }
      return switchThemeConfig?.toggleWrapperBgDuration ?? toggleWrapperBgDuration;
    };

    const switchToggleDuration = () => {
      if (overrideRootToggleDuration) {
        return toggleDuration;
      }
      return switchThemeConfig?.toggleDuration ?? toggleDuration;
    };

    const { colors: themeColorScheme } = switchThemeConfig || {};

    useEffect(() => {
      Animated.parallel([
        Animated.timing(animatedValue, {
          toValue: isActive ? 1 : 0,
          duration: reduceMotion ? 0 : switchToggleDuration(),
          useNativeDriver: true,
        }),
        Animated.timing(switchWrapperBgAnimatedValue, {
          toValue: isActive ? 1 : 0,
          duration: reduceMotion ? 0 : switchToggleBgDuration(),
          useNativeDriver: true,
        }),
        Animated.sequence([
          Animated.timing(switchScaleXAnimatedValue, {
            toValue: 1,
            duration: reduceMotion ? 0 : 150,
            useNativeDriver: true,
          }),
          Animated.timing(switchScaleXAnimatedValue, {
            toValue: 0,
            duration: reduceMotion ? 0 : 150,
            useNativeDriver: true,
          }),
        ]),
      ]).start();
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isActive, size, type]);

    const handleContainerLayout = (event: LayoutChangeEvent) => {
      setContainerWidth(event.nativeEvent.layout.width);
      setContainerHeight(event.nativeEvent.layout.height);
    };

    const handleThumbLayout = (event: LayoutChangeEvent) => {
      setThumbWidth(event.nativeEvent.layout.width);
    };

    // The thumb rests on the start edge, so the translation is mirrored in RTL.
    const direction = I18nManager.isRTL ? -1 : 1;
    const outputRangeSwitchThumb: [number, number] = [
      (isAndroidSwitch ? -4 : 0) * direction || 0,
      (isAndroidSwitch ? containerWidth - thumbWidth : containerWidth - thumbWidth - 4) * direction,
    ];

    const switchThumbAnimationStyles: ViewStyle = {
      transform: [
        {
          translateX: animatedValue.interpolate({
            inputRange: [0, 1],
            outputRange: outputRangeSwitchThumb,
          }),
        },
        {
          scaleX: switchScaleXAnimatedValue.interpolate({
            inputRange: [0, 1],
            outputRange: [1, 1.1],
          }),
        },
      ],
    };

    const backgroundColorInterpolation = switchWrapperBgAnimatedValue.interpolate({
      inputRange: [0, 1],
      outputRange: [
        switchWrapperDefaultBgColor ?? (isIOS ? iosColors.fill : themeColors.gray[300]),
        switchWrapperActiveBgColor ??
          (isIOS ? iosColors.green : (getVariant({ variant, colors: themeColors, config: themeColorScheme }) as string)),
      ],
    });

    const iosSizes = isIOS ? getIOSSwitchSizes(size) : undefined;

    return (
      <View ref={ref}>
        <TouchableWithoutFeedback
          onPress={onToggle}
          accessibilityRole="switch"
          accessibilityState={{ checked: isActive, disabled: !!props.disabled, ...accessibilityState }}
          hitSlop={hitSlop ?? getMinTouchTargetHitSlop(containerWidth, containerHeight)}
          {...props}>
          <Animated.View
            style={StyleSheet.flatten([
              styles.switchContainer,
              getSwitchSizes({ size, type }).thumbContainerStyles,
              iosSizes?.thumbContainerStyles,
              isIOS && props.disabled && { opacity: IOS_DISABLED_OPACITY },
              { backgroundColor: backgroundColorInterpolation },
              switchThemeConfig?.style,
              style,
              sx && generateElementStyles(sx),
            ])}
            onLayout={handleContainerLayout}
            testID={containerTestID}>
            <Animated.View
              style={StyleSheet.flatten([
                styles.thumb,
                getSwitchSizes({ size }).thumbStyles,
                iosSizes?.thumbStyles,
                isIOS && getIOSShadow('md'),
                switchThumbAnimationStyles,
                switchThemeConfig?.thumbStyles,
                thumbStyles,
              ])}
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

const styles = StyleSheet.create({
  switchContainer: {
    borderRadius: 15,
    padding: 2,
    justifyContent: 'center',
  },
  thumb: {
    borderRadius: 13,
    backgroundColor: '#FFF',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1,
  },
  thumbIconContainer: {
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
