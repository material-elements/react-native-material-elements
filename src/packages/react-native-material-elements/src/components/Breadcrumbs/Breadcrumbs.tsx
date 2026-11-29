import React, { useCallback, useMemo, useRef, useState } from 'react';
import { I18nManager, Insets, Pressable, ScrollView, View } from 'react-native';
import { useThemedProps } from '../../hooks';
import { useDesign, useIOSColors, useThemeColorsSelector } from '../../libraries';
import { generateElementStyles } from '../../utils';
import { Text } from '../Typography';
import { getBreadcrumbsPalette, styles } from './Breadcrumbs.styles';
import { BreadcrumbItem, BreadcrumbsProps } from './Breadcrumbs.types';
import { getBreadcrumbEntries } from './utils';

const ITEM_HIT_SLOP: Insets = { top: 8, bottom: 8, left: 8, right: 8 };

const BreadcrumbIcon = ({ icon }: { icon: BreadcrumbItem['icon'] }) => {
  const { icon: themedIcon } = useThemedProps({ icon });
  return themedIcon ? <View style={styles.icon}>{themedIcon}</View> : null;
};

export const Breadcrumbs = React.forwardRef<ScrollView, BreadcrumbsProps>(
  (
    {
      items,
      separator,
      maxItems = 8,
      itemsBeforeCollapse = 1,
      itemsAfterCollapse = 1,
      onExpand,
      design,
      style,
      sx,
      contentContainerStyle,
      labelStyle,
      currentLabelStyle,
      separatorStyle,
      onContentSizeChange,
      testID = 'breadcrumbs-test-id',
      ...props
    },
    ref,
  ) => {
    const themeColors = useThemeColorsSelector();
    const iosColors = useIOSColors();
    const isIOS = useDesign(design) === 'ios';
    const [expanded, setExpanded] = useState(false);
    const innerRef = useRef<ScrollView>(null);

    const palette = useMemo(
      () => getBreadcrumbsPalette({ isIOS, colors: themeColors, iosColors }),
      [isIOS, themeColors, iosColors],
    );
    const entries = useMemo(
      () => getBreadcrumbEntries(items, { maxItems, itemsBeforeCollapse, itemsAfterCollapse, expanded }),
      [items, maxItems, itemsBeforeCollapse, itemsAfterCollapse, expanded],
    );

    const setRefs = useCallback(
      (node: ScrollView | null) => {
        (innerRef as React.MutableRefObject<ScrollView | null>).current = node;
        if (typeof ref === 'function') {
          ref(node);
        } else if (ref) {
          ref.current = node;
        }
      },
      [ref],
    );

    const expand = () => {
      setExpanded(true);
      onExpand?.();
    };

    const pressedStyle = ({ pressed }: { pressed: boolean }) => pressed && palette.pressed;

    const renderSeparator = (key: string) => (
      <Text key={key} testID={key} accessible={false} importantForAccessibility="no" style={[palette.separator, separatorStyle]}>
        {separator ?? (isIOS ? (I18nManager.isRTL ? '‹' : '›') : '/')}
      </Text>
    );

    return (
      <ScrollView
        ref={setRefs}
        horizontal
        showsHorizontalScrollIndicator={false}
        testID={testID}
        accessibilityLabel="Breadcrumbs"
        {...props}
        onContentSizeChange={(width, height) => {
          innerRef.current?.scrollToEnd({ animated: false });
          onContentSizeChange?.(width, height);
        }}
        style={[sx && generateElementStyles(sx), style]}
        contentContainerStyle={[styles.content, contentContainerStyle]}>
        {entries.map((entry, position) => {
          const isLast = position === entries.length - 1;
          const separatorNode = isLast ? null : renderSeparator(`${testID}-separator-${position}`);

          if (entry.type === 'collapse') {
            return (
              <React.Fragment key="collapse">
                <Pressable
                  testID={`${testID}-collapsed`}
                  accessibilityRole="button"
                  accessibilityLabel="Show hidden breadcrumbs"
                  accessibilityHint="Expands the collapsed breadcrumbs"
                  hitSlop={ITEM_HIT_SLOP}
                  onPress={expand}
                  style={state => [styles.item, palette.item, pressedStyle(state)]}>
                  <Text style={[palette.link, labelStyle]}>…</Text>
                </Pressable>
                {separatorNode}
              </React.Fragment>
            );
          }

          const { item, index } = entry;
          const itemTestID = item.testID ?? `${testID}-item-${index}`;
          const isCurrent = index === items.length - 1;
          const content = (
            <>
              <BreadcrumbIcon icon={item.icon} />
              <Text style={[isCurrent ? palette.current : palette.link, labelStyle, isCurrent && currentLabelStyle]}>
                {item.label}
              </Text>
            </>
          );

          return (
            <React.Fragment key={`${index}-${item.label}`}>
              {isCurrent || !item.onPress ? (
                <View
                  testID={itemTestID}
                  accessible
                  accessibilityRole="text"
                  accessibilityLabel={item.accessibilityLabel ?? item.label}
                  accessibilityState={{ selected: isCurrent }}
                  style={[styles.item, palette.item]}>
                  {content}
                </View>
              ) : (
                <Pressable
                  testID={itemTestID}
                  accessibilityRole="link"
                  accessibilityLabel={item.accessibilityLabel ?? item.label}
                  accessibilityState={{ selected: false }}
                  hitSlop={ITEM_HIT_SLOP}
                  onPress={item.onPress}
                  style={state => [styles.item, palette.item, pressedStyle(state)]}>
                  {content}
                </Pressable>
              )}
              {separatorNode}
            </React.Fragment>
          );
        })}
      </ScrollView>
    );
  },
);

Breadcrumbs.displayName = 'Breadcrumbs';
