import React, { useCallback } from 'react';
import { LayoutChangeEvent, Pressable, StyleProp, View, ViewStyle } from 'react-native';
import { IOS_PRESSED_OPACITY } from '../../libraries';
import { Design } from '../../libraries/themes/design';
import { Text } from '../Typography';
import { getDisabledStyle, getLabelStyles, getTabStyles, styles } from './Tabs.styles';
import { TabsItem, TabsProps } from './Tabs.types';

const MATERIAL_SCROLLABLE_MIN_WIDTH = 90;

type TabBadgeProps = {
  badge?: number;
  badgeMax: number;
  testID: string;
  floating: boolean;
  color: string;
  design?: Design;
};

const TabBadge = ({ badge, badgeMax, testID, floating, color, design }: TabBadgeProps) => {
  if (!badge) {
    return null;
  }
  return (
    <View
      testID={testID}
      style={[styles.badge, floating ? styles.badgeFloating : styles.badgeInline, { backgroundColor: color }]}>
      <Text design={design} style={styles.badgeText}>
        {badge > badgeMax ? `${badgeMax}+` : badge}
      </Text>
    </View>
  );
};

const resolveIcon = (icon: TabsItem['icon'], color: string, selected: boolean) =>
  typeof icon === 'function' ? icon({ color, selected }) : icon;

const getWidthStyle = (scrollable: boolean, isIOS: boolean): StyleProp<ViewStyle> => {
  if (!scrollable) {
    return styles.tabFill;
  }
  return !isIOS && { minWidth: MATERIAL_SCROLLABLE_MIN_WIDTH };
};

type TabStyleArgs = {
  isIOS: boolean;
  scrollable: boolean;
  stacked: boolean;
  tabDisabled: boolean;
  pressed: boolean;
  tabStyle?: StyleProp<ViewStyle>;
};

const getPressableStyle = ({ isIOS, scrollable, stacked, tabDisabled, pressed, tabStyle }: TabStyleArgs) => [
  styles.tab,
  getWidthStyle(scrollable, isIOS),
  getTabStyles({ isIOS, stacked }),
  tabDisabled && getDisabledStyle(isIOS),
  isIOS && pressed && { opacity: IOS_PRESSED_OPACITY },
  tabStyle,
];

export type TabsTabProps = Pick<TabsProps, 'iconPosition' | 'tabStyle' | 'labelStyle' | 'design'> & {
  item: TabsItem;
  index: number;
  selected: boolean;
  groupDisabled: boolean;
  scrollable: boolean;
  isIOS: boolean;
  testID: string;
  badgeMax: number;
  badgeColor: string;
  activeColor: string;
  inactiveColor: string;
  onSelect: (item: TabsItem, index: number) => void;
  onTabLayout: (index: number, event: LayoutChangeEvent) => void;
};

type TabContentProps = Pick<
  TabsTabProps,
  'item' | 'index' | 'selected' | 'isIOS' | 'testID' | 'badgeMax' | 'badgeColor' | 'labelStyle' | 'design'
> & {
  icon: React.ReactNode;
  color: string;
  stacked: boolean;
};

const TabContent = ({
  item,
  index,
  selected,
  isIOS,
  testID,
  badgeMax,
  badgeColor,
  labelStyle,
  design,
  icon,
  color,
  stacked,
}: TabContentProps) => {
  const hasIcon = Boolean(icon);
  const hasLabel = !!item.label;
  const renderBadge = (floating: boolean) => (
    <TabBadge
      badge={item.badge}
      badgeMax={badgeMax}
      testID={`${testID}-badge-${index}`}
      floating={floating}
      color={badgeColor}
      design={design}
    />
  );

  return (
    <View style={[styles.tabInner, !stacked && styles.tabInnerStart]}>
      {hasIcon && (
        <View style={[styles.iconWrapper, !stacked && hasLabel && styles.iconWrapperStart]}>
          {icon}
          {renderBadge(true)}
        </View>
      )}
      {hasLabel && (
        <Text design={design} numberOfLines={1} style={[getLabelStyles({ isIOS, selected, color, stacked }), labelStyle]}>
          {item.label}
        </Text>
      )}
      {!hasIcon && renderBadge(false)}
    </View>
  );
};

const TabsTabComponent = ({
  groupDisabled,
  scrollable,
  activeColor,
  inactiveColor,
  iconPosition,
  tabStyle,
  onSelect,
  onTabLayout,
  ...contentProps
}: TabsTabProps) => {
  const { item, index, selected, isIOS, testID } = contentProps;
  const tabDisabled = groupDisabled || !!item.disabled;
  const color = selected ? activeColor : inactiveColor;
  const icon = resolveIcon(item.icon, color, selected);
  const stacked = Boolean(icon) && !!item.label && iconPosition === 'top';

  const handlePress = useCallback(() => onSelect(item, index), [onSelect, item, index]);
  const handleLayout = useCallback((event: LayoutChangeEvent) => onTabLayout(index, event), [onTabLayout, index]);
  const getStyle = useCallback(
    ({ pressed }: { pressed: boolean }) => getPressableStyle({ isIOS, scrollable, stacked, tabDisabled, pressed, tabStyle }),
    [isIOS, scrollable, stacked, tabDisabled, tabStyle],
  );

  return (
    <Pressable
      testID={item.testID ?? `${testID}-tab-${index}`}
      accessibilityRole="tab"
      accessibilityLabel={item.accessibilityLabel ?? item.label}
      accessibilityState={{ selected, disabled: tabDisabled }}
      disabled={tabDisabled}
      onPress={handlePress}
      onLayout={handleLayout}
      android_ripple={isIOS ? undefined : { color: `${activeColor}1F` }}
      style={getStyle}>
      <TabContent {...contentProps} icon={icon} color={color} stacked={stacked} />
    </Pressable>
  );
};

export const TabsTab = React.memo(TabsTabComponent);
