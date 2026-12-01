import React from 'react';
import { I18nManager, Insets, Pressable, StyleProp, TextStyle, View } from 'react-native';
import { useThemedProps } from '../../hooks';
import { Text } from '../Typography';
import { BreadcrumbsPalette, styles } from './Breadcrumbs.styles';
import { BreadcrumbItem } from './Breadcrumbs.types';
import { getDefaultSeparator } from './utils';

const ITEM_HIT_SLOP: Insets = { top: 8, bottom: 8, left: 8, right: 8 };

interface SeparatorProps {
  show: boolean;
  testID: string;
  isIOS: boolean;
  palette: BreadcrumbsPalette;
  separator?: React.ReactNode;
  separatorStyle?: StyleProp<TextStyle>;
}

const Separator: React.FC<SeparatorProps> = ({ show, testID, isIOS, palette, separator, separatorStyle }) =>
  show ? (
    <Text testID={testID} accessible={false} importantForAccessibility="no" style={[palette.separator, separatorStyle]}>
      {separator ?? getDefaultSeparator(isIOS, I18nManager.isRTL)}
    </Text>
  ) : null;

const BreadcrumbIcon = ({ icon }: { icon: BreadcrumbItem['icon'] }) => {
  const { icon: themedIcon } = useThemedProps({ icon });
  return themedIcon ? <View style={styles.icon}>{themedIcon}</View> : null;
};

interface RowBaseProps extends SeparatorProps {
  palette: BreadcrumbsPalette;
  labelStyle?: StyleProp<TextStyle>;
}

const pressedStyle = (palette: BreadcrumbsPalette, pressed: boolean) => pressed && palette.pressed;

interface CollapseRowProps extends RowBaseProps {
  itemTestID: string;
  onExpand: () => void;
}

export const BreadcrumbCollapseRow = React.memo<CollapseRowProps>(({ itemTestID, onExpand, ...rest }) => (
  <>
    <Pressable
      testID={itemTestID}
      accessibilityRole="button"
      accessibilityLabel="Show hidden breadcrumbs"
      accessibilityHint="Expands the collapsed breadcrumbs"
      hitSlop={ITEM_HIT_SLOP}
      onPress={onExpand}
      style={({ pressed }) => [styles.item, rest.palette.item, pressedStyle(rest.palette, pressed)]}>
      <Text style={[rest.palette.link, rest.labelStyle]}>…</Text>
    </Pressable>
    <Separator {...rest} />
  </>
));

BreadcrumbCollapseRow.displayName = 'BreadcrumbCollapseRow';

interface ItemRowProps extends RowBaseProps {
  item: BreadcrumbItem;
  itemTestID: string;
  isCurrent: boolean;
  currentLabelStyle?: StyleProp<TextStyle>;
}

const ItemContent: React.FC<Pick<ItemRowProps, 'item' | 'isCurrent' | 'palette' | 'labelStyle' | 'currentLabelStyle'>> = ({
  item,
  isCurrent,
  palette,
  labelStyle,
  currentLabelStyle,
}) => (
  <>
    <BreadcrumbIcon icon={item.icon} />
    <Text style={[isCurrent ? palette.current : palette.link, labelStyle, isCurrent && currentLabelStyle]}>{item.label}</Text>
  </>
);

export const BreadcrumbItemRow = React.memo<ItemRowProps>(({ item, itemTestID, isCurrent, currentLabelStyle, ...rest }) => {
  const accessibilityLabel = item.accessibilityLabel ?? item.label;
  const content = (
    <ItemContent
      item={item}
      isCurrent={isCurrent}
      palette={rest.palette}
      labelStyle={rest.labelStyle}
      currentLabelStyle={currentLabelStyle}
    />
  );

  return (
    <>
      {isCurrent || !item.onPress ? (
        <View
          testID={itemTestID}
          accessible
          accessibilityRole="text"
          accessibilityLabel={accessibilityLabel}
          accessibilityState={{ selected: isCurrent }}
          style={[styles.item, rest.palette.item]}>
          {content}
        </View>
      ) : (
        <Pressable
          testID={itemTestID}
          accessibilityRole="link"
          accessibilityLabel={accessibilityLabel}
          accessibilityState={{ selected: false }}
          hitSlop={ITEM_HIT_SLOP}
          onPress={item.onPress}
          style={({ pressed }) => [styles.item, rest.palette.item, pressedStyle(rest.palette, pressed)]}>
          {content}
        </Pressable>
      )}
      <Separator {...rest} />
    </>
  );
});

BreadcrumbItemRow.displayName = 'BreadcrumbItemRow';
