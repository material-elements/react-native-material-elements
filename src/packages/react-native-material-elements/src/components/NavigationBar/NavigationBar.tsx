import React, { useEffect, useRef, useState } from 'react';
import { Animated, Easing, Pressable, Text, View } from 'react-native';
import { useReducedMotion } from '../../hooks';
import { IOS_PRESSED_OPACITY, useDesign, useIOSColors, useThemeColorsSelector } from '../../libraries';
import { generateElementStyles } from '../../utils';
import {
  getBarColors,
  getContainerStyles,
  getDisabledStyle,
  getIconSlotStyles,
  getItemStyles,
  getLabelStyles,
  INDICATOR_HEIGHT,
  INDICATOR_TINT_OPACITY,
  styles,
} from './NavigationBar.styles';
import { NavigationBarIcon, NavigationBarItem, NavigationBarProps } from './NavigationBar.types';

const INDICATOR_DURATION = 200;

const resolveIcon = (icon: NavigationBarIcon | undefined, color: string, selected: boolean) =>
  typeof icon === 'function' ? icon({ color, selected }) : icon;

interface ItemViewProps {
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
  onPress: () => void;
}

const NavigationBarItemView = ({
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
}: ItemViewProps) => {
  const progress = useRef(new Animated.Value(selected ? 1 : 0)).current;

  useEffect(() => {
    Animated.timing(progress, {
      toValue: selected ? 1 : 0,
      duration: reduceMotion ? 0 : INDICATOR_DURATION,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, [selected, reduceMotion, progress]);

  const color = selected ? activeColor : inactiveColor;
  const icon = resolveIcon(selected ? item.activeIcon ?? item.icon : item.icon, color, selected);
  const hasBadge = !!item.badge || !!item.badgeDot;
  const badgeText = item.badge && item.badge > badgeMax ? `${badgeMax}+` : item.badge;
  const accessibilityLabel = item.accessibilityLabel ?? (item.badge ? `${item.label}, ${badgeText}` : item.label);

  return (
    <Pressable
      testID={item.testID ?? `${testID}-item-${index}`}
      accessibilityRole="tab"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ selected, disabled }}
      disabled={disabled}
      onPress={onPress}
      android_ripple={isIOS ? undefined : { color: 'rgba(0,0,0,0.12)' }}
      style={({ pressed }) => [
        styles.item,
        getItemStyles({ isIOS, showLabel }),
        disabled && getDisabledStyle(isIOS),
        isIOS && pressed && { opacity: IOS_PRESSED_OPACITY },
        itemStyle,
      ]}>
      {(!!icon || hasBadge) && (
        <View style={[styles.iconSlot, getIconSlotStyles(isIOS)]}>
          {!isIOS && (
            <Animated.View
              testID={`${testID}-indicator-${index}`}
              pointerEvents="none"
              style={[
                styles.indicator,
                {
                  borderRadius: INDICATOR_HEIGHT / 2,
                  backgroundColor: indicatorColor ?? activeColor,
                  opacity: progress.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0, indicatorColor ? 1 : INDICATOR_TINT_OPACITY],
                  }),
                  transform: [{ scaleX: progress.interpolate({ inputRange: [0, 1], outputRange: [0.3, 1] }) }],
                },
              ]}
            />
          )}
          {icon}
          {hasBadge && (
            <View
              testID={`${testID}-badge-${index}`}
              importantForAccessibility="no-hide-descendants"
              accessibilityElementsHidden
              style={[styles.badge, !item.badge && styles.badgeDot, { backgroundColor: badgeColor }]}>
              {!!item.badge && <Text style={styles.badgeText}>{badgeText}</Text>}
            </View>
          )}
        </View>
      )}
      {showLabel && (
        <Text numberOfLines={1} style={[getLabelStyles({ isIOS, selected, color }), labelStyle]}>
          {item.label}
        </Text>
      )}
    </Pressable>
  );
};

export const NavigationBar = React.forwardRef<View, NavigationBarProps>(
  (
    {
      items,
      value,
      defaultValue,
      onChange,
      labelVisibility = 'always',
      activeColor,
      inactiveColor,
      indicatorColor,
      badgeMax = 99,
      disabled = false,
      style,
      sx,
      itemStyle,
      labelStyle,
      design,
      testID = 'navigation-bar',
      ...props
    },
    ref,
  ) => {
    const colors = useThemeColorsSelector();
    const iosColors = useIOSColors();
    const isIOS = useDesign(design) === 'ios';
    const reduceMotion = useReducedMotion();
    const [internalValue, setInternalValue] = useState(defaultValue ?? items[0]?.value ?? 0);

    const currentValue = value !== undefined ? value : internalValue;
    const barColors = getBarColors({ colors, iosColors, isIOS });

    const handlePress = (item: NavigationBarItem, index: number) => {
      const itemValue = item.value ?? index;
      if (itemValue === currentValue) {
        return;
      }
      setInternalValue(itemValue);
      onChange?.(itemValue, index, item);
    };

    return (
      <View
        accessibilityRole="tablist"
        {...props}
        ref={ref}
        testID={testID}
        style={[getContainerStyles({ colors, iosColors, isIOS }), style, sx && generateElementStyles(sx)]}>
        {items.map((item, index) => {
          const selected = (item.value ?? index) === currentValue;
          const showLabel = isIOS || labelVisibility === 'always' || (labelVisibility === 'selected' && selected);

          return (
            <NavigationBarItemView
              key={item.value ?? index}
              item={item}
              index={index}
              testID={testID}
              selected={selected}
              disabled={disabled || !!item.disabled}
              isIOS={isIOS}
              showLabel={showLabel}
              activeColor={activeColor ?? barColors.active}
              inactiveColor={inactiveColor ?? barColors.inactive}
              indicatorColor={indicatorColor}
              badgeColor={barColors.badge}
              badgeMax={badgeMax}
              reduceMotion={reduceMotion}
              itemStyle={itemStyle}
              labelStyle={labelStyle}
              onPress={() => handlePress(item, index)}
            />
          );
        })}
      </View>
    );
  },
);

NavigationBar.displayName = 'NavigationBar';
