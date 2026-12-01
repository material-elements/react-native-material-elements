import React, { useCallback, useState } from 'react';
import { View } from 'react-native';
import { useReducedMotion } from '../../hooks';
import { useDesign, useIOSColors, useThemeColorsSelector } from '../../libraries';
import { generateElementStyles } from '../../utils';
import { getBarColors, getContainerStyles } from './NavigationBar.styles';
import { NavigationBarItem, NavigationBarProps } from './NavigationBar.types';
import { getItemValue, shouldShowLabel } from './NavigationBar.utils';
import { NavigationBarItemView } from './NavigationBarItemView';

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

    const handlePress = useCallback(
      (item: NavigationBarItem, index: number) => {
        const itemValue = getItemValue(item, index);
        if (itemValue === currentValue) {
          return;
        }
        setInternalValue(itemValue);
        onChange?.(itemValue, index, item);
      },
      [currentValue, onChange],
    );

    return (
      <View
        accessibilityRole="tablist"
        {...props}
        ref={ref}
        testID={testID}
        style={[getContainerStyles({ colors, iosColors, isIOS }), style, sx && generateElementStyles(sx)]}>
        {items.map((item, index) => {
          const selected = getItemValue(item, index) === currentValue;

          return (
            <NavigationBarItemView
              key={item.value ?? index}
              item={item}
              index={index}
              testID={testID}
              selected={selected}
              disabled={disabled || !!item.disabled}
              isIOS={isIOS}
              showLabel={shouldShowLabel(isIOS, labelVisibility, selected)}
              activeColor={activeColor ?? barColors.active}
              inactiveColor={inactiveColor ?? barColors.inactive}
              indicatorColor={indicatorColor}
              badgeColor={barColors.badge}
              badgeMax={badgeMax}
              reduceMotion={reduceMotion}
              itemStyle={itemStyle}
              labelStyle={labelStyle}
              onPress={handlePress}
            />
          );
        })}
      </View>
    );
  },
);

NavigationBar.displayName = 'NavigationBar';
