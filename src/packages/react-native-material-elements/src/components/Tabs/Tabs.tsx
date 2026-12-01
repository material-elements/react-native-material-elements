import React, { useCallback, useState } from 'react';
import { Animated, ScrollView, View } from 'react-native';
import { useDesign, useIOSColors, useThemeColorsSelector } from '../../libraries';
import { applyDefaults } from '../../utils/applyDefaults';
import { Box } from '../Box';
import { getContainerStyles, getTabColors, styles } from './Tabs.styles';
import { TabsItem, TabsProps } from './Tabs.types';
import { TabsTab } from './TabsTab';
import { useTabsIndicator } from './useTabsIndicator';

const TABS_DEFAULTS = {
  defaultIndex: 0,
  scrollable: false,
  iconPosition: 'top',
  showIndicator: true,
  badgeMax: 99,
  disabled: false,
  testID: 'tabs',
} as const;

const getActiveIndex = (items: TabsItem[], value: TabsProps['value'], selectedIndex: number | undefined, internalIndex: number) =>
  value !== undefined ? items.findIndex((item, index) => (item.value ?? index) === value) : selectedIndex ?? internalIndex;

export const Tabs = React.forwardRef<View, TabsProps>((tabsProps, ref) => {
  const {
    items,
    value,
    selectedIndex,
    defaultIndex,
    onChange,
    scrollable,
    iconPosition,
    showIndicator,
    indicatorColor,
    activeColor,
    inactiveColor,
    badgeMax,
    disabled,
    style,
    sx,
    tabStyle,
    labelStyle,
    indicatorStyle,
    design,
    testID,
    onLayout,
    ...props
  } = applyDefaults(tabsProps, TABS_DEFAULTS);
  const colors = useThemeColorsSelector();
  const iosColors = useIOSColors();
  const isIOS = useDesign(design) === 'ios';
  const [internalIndex, setInternalIndex] = useState(defaultIndex);
  const activeIndex = getActiveIndex(items, value, selectedIndex, internalIndex);
  const { activeLayout, scrollRef, indicatorX, indicatorWidth, handleLayout, handleTabLayout } = useTabsIndicator({
    activeIndex,
    scrollable,
    onLayout,
  });
  const tabColors = getTabColors({ colors, iosColors, isIOS });
  const resolvedActiveColor = activeColor ?? tabColors.active;
  const resolvedInactiveColor = inactiveColor ?? tabColors.inactive;

  const handlePress = useCallback(
    (item: TabsItem, index: number) => {
      if (index === activeIndex) {
        return;
      }
      setInternalIndex(index);
      onChange?.(item.value ?? index, index, item);
    },
    [activeIndex, onChange],
  );

  const content = (
    <View style={styles.content}>
      {items.map((item, index) => (
        <TabsTab
          key={item.value ?? index}
          item={item}
          index={index}
          selected={index === activeIndex}
          groupDisabled={disabled}
          scrollable={scrollable}
          isIOS={isIOS}
          testID={testID}
          badgeMax={badgeMax}
          badgeColor={tabColors.badge}
          activeColor={resolvedActiveColor}
          inactiveColor={resolvedInactiveColor}
          iconPosition={iconPosition}
          tabStyle={tabStyle}
          labelStyle={labelStyle}
          design={design}
          onSelect={handlePress}
          onTabLayout={handleTabLayout}
        />
      ))}
      {!isIOS && showIndicator && activeLayout && (
        <Animated.View
          testID={`${testID}-indicator`}
          pointerEvents="none"
          style={[
            styles.indicator,
            { backgroundColor: indicatorColor ?? resolvedActiveColor, left: indicatorX, width: indicatorWidth },
            indicatorStyle,
          ]}
        />
      )}
    </View>
  );

  return (
    <Box
      ref={ref}
      testID={testID}
      accessibilityRole="tablist"
      sx={sx}
      style={[getContainerStyles({ colors, iosColors, isIOS }), style]}
      onLayout={handleLayout}
      {...props}>
      {scrollable ? (
        <ScrollView
          ref={scrollRef}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}>
          {content}
        </ScrollView>
      ) : (
        content
      )}
    </Box>
  );
});

Tabs.displayName = 'Tabs';
