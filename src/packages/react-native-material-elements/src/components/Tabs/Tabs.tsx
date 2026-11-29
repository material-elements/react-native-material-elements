import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Animated, LayoutChangeEvent, Pressable, ScrollView, View } from 'react-native';
import { useReducedMotion } from '../../hooks';
import { IOS_PRESSED_OPACITY, useDesign, useIOSColors, useThemeColorsSelector } from '../../libraries';
import { Box } from '../Box';
import { Text } from '../Typography';
import { getContainerStyles, getDisabledStyle, getLabelStyles, getTabColors, getTabStyles, styles } from './Tabs.styles';
import { TabsItem, TabsProps } from './Tabs.types';

type TabLayout = { x: number; width: number };

const INDICATOR_DURATION = 220;
const MATERIAL_SCROLLABLE_MIN_WIDTH = 90;

export const Tabs = React.forwardRef<View, TabsProps>(
  (
    {
      items,
      value,
      selectedIndex,
      defaultIndex = 0,
      onChange,
      scrollable = false,
      iconPosition = 'top',
      showIndicator = true,
      indicatorColor,
      activeColor,
      inactiveColor,
      badgeMax = 99,
      disabled = false,
      style,
      sx,
      tabStyle,
      labelStyle,
      indicatorStyle,
      design,
      testID = 'tabs',
      onLayout,
      ...props
    },
    ref,
  ) => {
    const colors = useThemeColorsSelector();
    const iosColors = useIOSColors();
    const isIOS = useDesign(design) === 'ios';
    const reducedMotion = useReducedMotion();
    const [internalIndex, setInternalIndex] = useState(defaultIndex);
    const [layouts, setLayouts] = useState<Record<number, TabLayout>>({});
    const [containerWidth, setContainerWidth] = useState(0);
    const scrollRef = useRef<ScrollView>(null);
    const hasMeasured = useRef(false);
    const indicatorX = useRef(new Animated.Value(0)).current;
    const indicatorWidth = useRef(new Animated.Value(0)).current;

    const activeIndex =
      value !== undefined ? items.findIndex((item, index) => (item.value ?? index) === value) : selectedIndex ?? internalIndex;
    const activeLayout = layouts[activeIndex];
    const tabColors = getTabColors({ colors, iosColors, isIOS });
    const resolvedActiveColor = activeColor ?? tabColors.active;
    const resolvedInactiveColor = inactiveColor ?? tabColors.inactive;

    useEffect(() => {
      if (!activeLayout) {
        return;
      }
      if (!hasMeasured.current) {
        hasMeasured.current = true;
        indicatorX.setValue(activeLayout.x);
        indicatorWidth.setValue(activeLayout.width);
        return;
      }
      const duration = reducedMotion ? 0 : INDICATOR_DURATION;
      // the indicator is positioned with `left` and `width`, which are layout properties and need the JS driver.
      // `x` is the physical offset reported by onLayout, so it is already correct in RTL layouts.
      Animated.parallel([
        Animated.timing(indicatorX, { toValue: activeLayout.x, duration, useNativeDriver: false }),
        Animated.timing(indicatorWidth, { toValue: activeLayout.width, duration, useNativeDriver: false }),
      ]).start();
    }, [activeLayout, indicatorX, indicatorWidth, reducedMotion]);

    useEffect(() => {
      if (scrollable && activeLayout) {
        scrollRef.current?.scrollTo({
          x: Math.max(0, activeLayout.x + activeLayout.width / 2 - containerWidth / 2),
          animated: true,
        });
      }
    }, [scrollable, activeLayout, containerWidth]);

    const handleLayout = useCallback(
      (event: LayoutChangeEvent) => {
        setContainerWidth(event.nativeEvent.layout.width);
        onLayout?.(event);
      },
      [onLayout],
    );

    const handleTabLayout = (index: number, event: LayoutChangeEvent) => {
      const { x, width } = event.nativeEvent.layout;
      setLayouts(prev => (prev[index]?.x === x && prev[index]?.width === width ? prev : { ...prev, [index]: { x, width } }));
    };

    const handlePress = (item: TabsItem, index: number) => {
      if (index === activeIndex) {
        return;
      }
      setInternalIndex(index);
      onChange?.(item.value ?? index, index, item);
    };

    const renderBadge = (item: TabsItem, index: number, floating: boolean) => {
      if (!item.badge) {
        return null;
      }
      return (
        <View
          testID={`${testID}-badge-${index}`}
          style={[styles.badge, floating ? styles.badgeFloating : styles.badgeInline, { backgroundColor: tabColors.badge }]}>
          <Text design={design} style={styles.badgeText}>
            {item.badge > badgeMax ? `${badgeMax}+` : item.badge}
          </Text>
        </View>
      );
    };

    const renderTab = (item: TabsItem, index: number) => {
      const selected = index === activeIndex;
      const tabDisabled = disabled || !!item.disabled;
      const color = selected ? resolvedActiveColor : resolvedInactiveColor;
      const icon = typeof item.icon === 'function' ? item.icon({ color, selected }) : item.icon;
      const hasIcon = Boolean(icon);
      const stacked = hasIcon && !!item.label && iconPosition === 'top';

      return (
        <Pressable
          key={item.value ?? index}
          testID={item.testID ?? `${testID}-tab-${index}`}
          accessibilityRole="tab"
          accessibilityLabel={item.accessibilityLabel ?? item.label}
          accessibilityState={{ selected, disabled: tabDisabled }}
          disabled={tabDisabled}
          onPress={() => handlePress(item, index)}
          onLayout={event => handleTabLayout(index, event)}
          android_ripple={isIOS ? undefined : { color: `${resolvedActiveColor}1F` }}
          style={({ pressed }) => [
            styles.tab,
            scrollable ? !isIOS && { minWidth: MATERIAL_SCROLLABLE_MIN_WIDTH } : styles.tabFill,
            getTabStyles({ isIOS, stacked }),
            tabDisabled && getDisabledStyle(isIOS),
            isIOS && pressed && { opacity: IOS_PRESSED_OPACITY },
            tabStyle,
          ]}>
          <View style={[styles.tabInner, !stacked && styles.tabInnerStart]}>
            {hasIcon && (
              <View style={[styles.iconWrapper, !stacked && !!item.label && styles.iconWrapperStart]}>
                {icon}
                {renderBadge(item, index, true)}
              </View>
            )}
            {!!item.label && (
              <Text design={design} numberOfLines={1} style={[getLabelStyles({ isIOS, selected, color, stacked }), labelStyle]}>
                {item.label}
              </Text>
            )}
            {!hasIcon && renderBadge(item, index, false)}
          </View>
        </Pressable>
      );
    };

    const content = (
      <View style={styles.content}>
        {items.map(renderTab)}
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
  },
);

Tabs.displayName = 'Tabs';
