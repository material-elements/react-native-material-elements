import React, { useEffect, useRef } from 'react';
import { Animated, Easing, Pressable, Text, View } from 'react-native';
import { IOS_PRESSED_OPACITY } from '../../libraries';
import {
  getDisabledStyle,
  getIconSlotStyles,
  getItemStyles,
  getLabelStyles,
  INDICATOR_HEIGHT,
  INDICATOR_TINT_OPACITY,
  styles,
} from './NavigationBar.styles';
import { NavigationBarItem, NavigationBarProps } from './NavigationBar.types';
import { getItemPresentation } from './NavigationBar.utils';

const INDICATOR_DURATION = 200;

const useIndicatorProgress = (selected: boolean, reduceMotion: boolean) => {
  const progress = useRef(new Animated.Value(selected ? 1 : 0)).current;

  useEffect(() => {
    Animated.timing(progress, {
      toValue: selected ? 1 : 0,
      duration: reduceMotion ? 0 : INDICATOR_DURATION,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, [selected, reduceMotion, progress]);

  return progress;
};

interface IndicatorProps {
  testID: string;
  progress: Animated.Value;
  color: string;
  hasCustomColor: boolean;
}

const NavigationBarIndicator = ({ testID, progress, color, hasCustomColor }: IndicatorProps) => (
  <Animated.View
    testID={testID}
    pointerEvents="none"
    style={[
      styles.indicator,
      {
        borderRadius: INDICATOR_HEIGHT / 2,
        backgroundColor: color,
        opacity: progress.interpolate({
          inputRange: [0, 1],
          outputRange: [0, hasCustomColor ? 1 : INDICATOR_TINT_OPACITY],
        }),
        transform: [{ scaleX: progress.interpolate({ inputRange: [0, 1], outputRange: [0.3, 1] }) }],
      },
    ]}
  />
);

interface BadgeProps {
  testID: string;
  color: string;
  text: string | number | undefined;
  isDot: boolean;
}

const NavigationBarBadge = ({ testID, color, text, isDot }: BadgeProps) => (
  <View
    testID={testID}
    importantForAccessibility="no-hide-descendants"
    accessibilityElementsHidden
    style={[styles.badge, isDot && styles.badgeDot, { backgroundColor: color }]}>
    {!isDot && <Text style={styles.badgeText}>{text}</Text>}
  </View>
);

interface IconSlotProps {
  testID: string;
  index: number;
  isIOS: boolean;
  icon: React.ReactNode;
  progress: Animated.Value;
  indicatorColor?: string;
  activeColor: string;
  hasBadge: boolean;
  badgeColor: string;
  badgeText: string | number | undefined;
  isBadgeDot: boolean;
}

const NavigationBarIconSlot = ({
  testID,
  index,
  isIOS,
  icon,
  progress,
  indicatorColor,
  activeColor,
  hasBadge,
  badgeColor,
  badgeText,
  isBadgeDot,
}: IconSlotProps) => (
  <View style={[styles.iconSlot, getIconSlotStyles(isIOS)]}>
    {!isIOS && (
      <NavigationBarIndicator
        testID={`${testID}-indicator-${index}`}
        progress={progress}
        color={indicatorColor ?? activeColor}
        hasCustomColor={!!indicatorColor}
      />
    )}
    {icon}
    {hasBadge && (
      <NavigationBarBadge testID={`${testID}-badge-${index}`} color={badgeColor} text={badgeText} isDot={isBadgeDot} />
    )}
  </View>
);

export interface NavigationBarItemViewProps {
  item: NavigationBarItem;
  index: number;
  testID: string;
  selected: boolean;
  disabled: boolean;
  isIOS: boolean;
  showLabel: boolean;
  activeColor: string;
  inactiveColor: string;
  indicatorColor?: string;
  badgeColor: string;
  badgeMax: number;
  reduceMotion: boolean;
  itemStyle: NavigationBarProps['itemStyle'];
  labelStyle: NavigationBarProps['labelStyle'];
  onPress: (item: NavigationBarItem, index: number) => void;
}

const NavigationBarItemViewComponent = ({
  item,
  index,
  testID,
  selected,
  disabled,
  isIOS,
  showLabel,
  activeColor,
  inactiveColor,
  indicatorColor,
  badgeColor,
  badgeMax,
  reduceMotion,
  itemStyle,
  labelStyle,
  onPress,
}: NavigationBarItemViewProps) => {
  const progress = useIndicatorProgress(selected, reduceMotion);

  const { color, icon, hasBadge, badgeText, accessibilityLabel } = getItemPresentation({
    item,
    selected,
    activeColor,
    inactiveColor,
    badgeMax,
  });

  return (
    <Pressable
      testID={item.testID ?? `${testID}-item-${index}`}
      accessibilityRole="tab"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ selected, disabled }}
      disabled={disabled}
      onPress={() => onPress(item, index)}
      android_ripple={isIOS ? undefined : { color: 'rgba(0,0,0,0.12)' }}
      style={({ pressed }) => [
        styles.item,
        getItemStyles({ isIOS, showLabel }),
        disabled && getDisabledStyle(isIOS),
        isIOS && pressed && { opacity: IOS_PRESSED_OPACITY },
        itemStyle,
      ]}>
      {(!!icon || hasBadge) && (
        <NavigationBarIconSlot
          testID={testID}
          index={index}
          isIOS={isIOS}
          icon={icon}
          progress={progress}
          indicatorColor={indicatorColor}
          activeColor={activeColor}
          hasBadge={hasBadge}
          badgeColor={badgeColor}
          badgeText={badgeText}
          isBadgeDot={!item.badge}
        />
      )}
      {showLabel && (
        <Text numberOfLines={1} style={[getLabelStyles({ isIOS, selected, color }), labelStyle]}>
          {item.label}
        </Text>
      )}
    </Pressable>
  );
};

export const NavigationBarItemView = React.memo(NavigationBarItemViewComponent);
