import React, { useCallback, useMemo } from 'react';
import { useColorScheme } from 'react-native';
import { gray, iosFont, iosFontFamily, useDesign, useIOSColors, useThemeColorsSelector } from '../../libraries';
import { ListItem, ListItemText } from '../List';
import { Text } from '../Typography';
import { styles } from './DropDown.styles';
import { DropDownData, DropDownListContainerProps } from './DropDown.types';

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

    let startAdornment: React.ReactNode;
    let endAdornment: React.ReactNode;

    if (displaySelectedAdornment) {
      startAdornment = isSelected ? listItemStartAdornment : null;
      endAdornment = isSelected ? listItemEndAdornment : null;
    } else {
      startAdornment = listItemStartAdornment;
      endAdornment = listItemEndAdornment;
    }

    if (isIOS && isSelected && !listItemEndAdornment) {
      endAdornment = (
        <Text accessible={false} style={[styles.iosCheckmark, { color: iosColors.blue, fontFamily: iosFontFamily }]}>
          ✓
        </Text>
      );
    }

    let listItemTextColor: string;

    if (isIOS) {
      listItemTextColor = iosColors.label;
    } else if (colorScheme === 'dark') {
      listItemTextColor = themeColors.gray[900];
    } else if (isSelected) {
      listItemTextColor = gray[50];
    } else {
      listItemTextColor = gray[900];
    }

    const itemStyle = useMemo(() => ({ minHeight: listItemMinHeight }), [listItemMinHeight]);
    const pressHandler = useCallback(() => onPress(item), [onPress, item]);

    return (
      <ListItem
        bottomSpacingType="small"
        startAdornment={startAdornment}
        design={design}
        selectedColor={isIOS ? activeItemColor : activeItemColor ?? gray[600]}
        selected={isSelected}
        onPress={pressHandler}
        endAdornment={endAdornment}
        actionType="root"
        style={itemStyle}
        testID={listItemTestId}
        accessibilityRole={multiselect ? 'checkbox' : 'menuitem'}
        accessibilityLabel={item.title}
        accessibilityState={multiselect ? { selected: isSelected, checked: isSelected } : { selected: isSelected }}>
        <ListItemText
          design={design}
          secondaryLabelStyles={isIOS ? { color: listItemTextColor, fontSize: iosFont.body } : { color: listItemTextColor }}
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
