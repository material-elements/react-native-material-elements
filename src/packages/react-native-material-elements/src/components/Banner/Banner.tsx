import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Animated, Platform, Pressable, View } from 'react-native';
import { useReducedMotion, useThemedProps } from '../../hooks';
import { useAnnounceForAccessibility } from '../../hooks/useAnnounceForAccessibility';
import { IOS_DISABLED_OPACITY, IOS_PRESSED_OPACITY, useDesign, useIOSColors, useThemeColorsSelector } from '../../libraries';
import { generateElementStyles } from '../../utils';
import { Text } from '../Typography';
import { BannerProps } from './Banner.types';
import { BANNER_GLYPHS, getBannerPalette, styles } from './Banner.styles';

const ENTER_OFFSET = -8;
const BANNER_CLOSE_HIT_SLOP = { top: 12, bottom: 12, left: 12, right: 12 };
const BANNER_ACTION_HIT_SLOP = { top: 6, bottom: 6 };

export const Banner = React.forwardRef<View, BannerProps>(
  (
    {
      title,
      message,
      children,
      type = 'info',
      icon,
      actions,
      dismissible,
      onClose,
      visible,
      animationDuration = 200,
      design,
      style,
      sx,
      titleStyle,
      messageStyle,
      testID = 'banner-test-id',
      ...props
    },
    ref,
  ) => {
    const themeColors = useThemeColorsSelector();
    const iosColors = useIOSColors();
    const isIOS = useDesign(design) === 'ios';
    const { icon: themedIcon } = useThemedProps({ icon: icon || undefined });

    const isControlled = visible !== undefined;
    const [dismissed, setDismissed] = useState(false);
    const isShown = isControlled ? visible : !dismissed;
    const [mounted, setMounted] = useState(isShown);
    const progress = useRef(new Animated.Value(isShown ? 1 : 0)).current;
    const isFirstRun = useRef(true);
    const reduceMotion = useReducedMotion();
    const duration = reduceMotion ? 0 : animationDuration;
    const announcement = [title, message].filter((part): part is string => typeof part === 'string').join('. ');
    useAnnounceForAccessibility(announcement, mounted && isShown);

    useEffect(() => {
      if (isFirstRun.current) {
        isFirstRun.current = false;
        return;
      }

      const toValue = isShown ? 1 : 0;
      if (isShown) {
        setMounted(true);
      }

      if (duration <= 0) {
        progress.setValue(toValue);
        setMounted(isShown);
        return;
      }

      Animated.timing(progress, { toValue, duration, useNativeDriver: true }).start(({ finished }) => {
        if (finished && !isShown) {
          setMounted(false);
        }
      });
    }, [isShown, duration, progress]);

    const palette = useMemo(
      () => getBannerPalette({ type, isIOS, colors: themeColors, iosColors }),
      [type, isIOS, themeColors, iosColors],
    );

    const close = useCallback(() => {
      if (!isControlled) {
        setDismissed(true);
      }
      onClose?.();
    }, [isControlled, onClose]);

    if (!mounted) {
      return null;
    }

    const hasClose = dismissible ?? !!onClose;
    const pressedStyle = ({ pressed }: { pressed: boolean }) => isIOS && pressed && { opacity: IOS_PRESSED_OPACITY };

    const renderIcon = () => {
      if (icon === false) {
        return null;
      }
      if (themedIcon) {
        return <View style={styles.customIcon}>{themedIcon}</View>;
      }
      return (
        <View style={[styles.iconContainer, { backgroundColor: palette.accent }]} testID={`${testID}-icon`}>
          <Text style={styles.iconGlyph}>{BANNER_GLYPHS[type]}</Text>
        </View>
      );
    };

    return (
      <Animated.View
        ref={ref}
        testID={testID}
        accessibilityRole="alert"
        accessibilityLiveRegion="polite"
        {...props}
        style={[
          palette.container,
          sx && generateElementStyles(sx),
          style,
          {
            opacity: progress,
            transform: [{ translateY: progress.interpolate({ inputRange: [0, 1], outputRange: [ENTER_OFFSET, 0] }) }],
          },
        ]}>
        <View style={styles.row}>
          {renderIcon()}
          <View style={styles.content}>
            {title ? (
              <Text accessibilityRole="header" style={[palette.title, styles.title, titleStyle]}>
                {title}
              </Text>
            ) : null}
            {message ? <Text style={[palette.message, messageStyle]}>{message}</Text> : null}
            {children}
          </View>
          {hasClose ? (
            <Pressable
              testID={`${testID}-close`}
              accessibilityRole="button"
              accessibilityLabel="Dismiss"
              hitSlop={BANNER_CLOSE_HIT_SLOP}
              onPress={close}
              android_ripple={Platform.OS === 'android' && !isIOS ? { borderless: true } : undefined}
              style={state => [styles.close, palette.close, pressedStyle(state)]}>
              <Text style={palette.closeGlyph}>✕</Text>
            </Pressable>
          ) : null}
        </View>
        {actions?.length ? (
          <View style={[styles.actions, palette.actions]}>
            {actions.map(({ label, onPress, disabled, testID: actionTestID }, index) => (
              <Pressable
                key={`${label}-${index}`}
                testID={actionTestID ?? `${testID}-action-${index}`}
                accessibilityRole="button"
                accessibilityState={{ disabled: !!disabled }}
                hitSlop={BANNER_ACTION_HIT_SLOP}
                disabled={disabled}
                onPress={onPress}
                android_ripple={isIOS ? undefined : { color: `${palette.accent}33` }}
                style={state => [
                  styles.action,
                  palette.actionButton,
                  pressedStyle(state),
                  disabled && isIOS && { opacity: IOS_DISABLED_OPACITY },
                  disabled && !isIOS && { opacity: 0.5 },
                ]}>
                <Text style={palette.action}>{label}</Text>
              </Pressable>
            ))}
          </View>
        ) : null}
      </Animated.View>
    );
  },
);

Banner.displayName = 'Banner';
