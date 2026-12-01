import React, { useCallback, useMemo } from 'react';
import { useColorScheme } from 'react-native';
import { iosFontFamily, useDesign, useIOSColors, useThemeColorsSelector } from '../../libraries';
import { ListItem, ListItemText } from '../List';
import { Text } from '../Typography';
import { styles } from './DropDown.styles';
import { DropDownData, DropDownListContainerProps } from './DropDown.types';
import {
  getItemAccessibility,
  getItemSelectedColor,
  getItemTextColor,
  getSecondaryLabelStyles,
  resolveItemAdornments,
} from './DropDownListItem.utils';

export interface DropDownListItemProps
  extends Pick<
    DropDownListContainerProps,
    | 'showSelectedItem'
    | 'listItemEndAdornment'
    | 'listItemStartAdornment'
    | 'activeItemColor'
    | 'listItemTextProps'
    | 'listItemMinHeight'
    | 'displaySelectedAdornment'
    | 'disableTextPadding'
    | 'multiselect'
    | 'listItemTestId'
    | 'design'
  > {
  item: DropDownData;
  /**
   * Whether the item is part of the current selection.
   */
  selected: boolean;
  onPress: (item: DropDownData) => void;
}

const IOSCheckmark = () => {
  const iosColors = useIOSColors();

  return (
    <Text accessible={false} style={[styles.iosCheckmark, { color: iosColors.blue, fontFamily: iosFontFamily }]}>
      ✓
    </Text>
  );
};

export const DropDownListItem = React.memo(
  ({
    item,
    selected,
    onPress,
    showSelectedItem,
    listItemEndAdornment,
    listItemStartAdornment,
    activeItemColor,
    listItemTextProps,
    listItemMinHeight,
    displaySelectedAdornment,
    disableTextPadding,
    multiselect,
    listItemTestId,
    design,
  }: DropDownListItemProps) => {
    const themeColors = useThemeColorsSelector();
    const colorScheme = useColorScheme();
    const isIOS = useDesign(design) === 'ios';
    const iosColors = useIOSColors();

    const isSelected = Boolean(showSelectedItem && selected);
    const adornments = resolveItemAdornments({
      isSelected,
      displaySelectedAdornment,
      startAdornment: listItemStartAdornment,
      endAdornment: listItemEndAdornment,
    });
    const startAdornment = adornments.start;
    const endAdornment = isIOS && isSelected && !listItemEndAdornment ? <IOSCheckmark /> : adornments.end;
    const listItemTextColor = getItemTextColor({ isIOS, colorScheme, isSelected, themeColors, iosColors });

    const itemStyle = useMemo(() => ({ minHeight: listItemMinHeight }), [listItemMinHeight]);
    const pressHandler = useCallback(() => onPress(item), [onPress, item]);

    return (
      <ListItem
        bottomSpacingType="small"
        startAdornment={startAdornment}
        design={design}
        selectedColor={getItemSelectedColor(isIOS, activeItemColor)}
        selected={isSelected}
        onPress={pressHandler}
        endAdornment={endAdornment}
        actionType="root"
        style={itemStyle}
        testID={listItemTestId}
        accessibilityLabel={item.title}
        {...getItemAccessibility(multiselect, isSelected)}>
        <ListItemText
          design={design}
          secondaryLabelStyles={getSecondaryLabelStyles(isIOS, listItemTextColor)}
          disablePadding={disableTextPadding}
          secondary={item.title}
          disableLeftPadding={isSelected && Boolean(startAdornment)}
          {...listItemTextProps}
        />
      </ListItem>
    );
  },
);

DropDownListItem.displayName = 'DropDownListItem';
