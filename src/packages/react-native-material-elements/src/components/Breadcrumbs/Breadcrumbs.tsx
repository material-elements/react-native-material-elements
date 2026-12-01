import React, { useCallback, useMemo, useRef, useState } from 'react';
import { ScrollView } from 'react-native';
import { useDesign, useIOSColors, useThemeColorsSelector } from '../../libraries';
import { generateElementStyles } from '../../utils';
import { getBreadcrumbsPalette, styles } from './Breadcrumbs.styles';
import { BreadcrumbsProps } from './Breadcrumbs.types';
import { BreadcrumbCollapseRow, BreadcrumbItemRow } from './BreadcrumbRows';
import { assignRef, getBreadcrumbEntries } from './utils';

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
        assignRef(ref, node);
      },
      [ref],
    );

    const expand = useCallback(() => {
      setExpanded(true);
      onExpand?.();
    }, [onExpand]);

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
          const rowProps = {
            palette,
            labelStyle,
            isIOS,
            separator,
            separatorStyle,
            show: position < entries.length - 1,
            testID: `${testID}-separator-${position}`,
          };

          if (entry.type === 'collapse') {
            return <BreadcrumbCollapseRow key="collapse" itemTestID={`${testID}-collapsed`} onExpand={expand} {...rowProps} />;
          }

          const { item, index } = entry;
          return (
            <BreadcrumbItemRow
              key={`${index}-${item.label}`}
              item={item}
              itemTestID={item.testID ?? `${testID}-item-${index}`}
              isCurrent={index === items.length - 1}
              currentLabelStyle={currentLabelStyle}
              {...rowProps}
            />
          );
        })}
      </ScrollView>
    );
  },
);

Breadcrumbs.displayName = 'Breadcrumbs';
