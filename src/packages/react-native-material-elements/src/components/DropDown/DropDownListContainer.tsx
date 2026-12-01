import React, { useCallback, useMemo } from 'react';
import { Animated, FlatList, ListRenderItem, StyleSheet } from 'react-native';
import { useReducedMotion } from '../../hooks';
import { useDesign, useIOSColors, useThemeColorsSelector } from '../../libraries';
import { Portal } from '../Portal';
import { styles } from './DropDown.styles';
import { DropDownData, DropDownListContainerProps } from './DropDown.types';
import { getListContainerStyles, getListScrollStyles } from './DropDownListContainer.utils';
import { DropDownListHeading, DropDownListSearch } from './DropDownListParts';
import { DropDownListItem } from './DropDownListItem';
import { useDropDownList } from './useDropDownList';

const keyExtractor = (item: DropDownData) => item.id;

export const DropDownListContainer = ({
  style,
  open,
  data,
  collapsable,
  onClose,
  inputLayoutRectangle,
  dropDownContainerRect,
  onItemClicked,
  selectedListItems,
  showSelectedItem,
  listItemEndAdornment,
  activeItemColor,
  listItemTextProps,
  listItemMinHeight,
  displaySelectedAdornment,
  disableTextPadding,
  listItemStartAdornment,
  multiselect,
  search,
  searchPlaceholder,
  searchProps,
  searchContainerProps,
  maxHeight,
  listItemTestId,
  heading,
  subHeading,
  headingProps,
  subHeadingProps,
  design,
  ...props
}: DropDownListContainerProps) => {
  const themeColors = useThemeColorsSelector();
  const reducedMotion = useReducedMotion();
  const isIOS = useDesign(design) === 'ios';
  const iosColors = useIOSColors();
  const { flatListRef, filteredData, itemOnPressHandler, searchHandler } = useDropDownList({
    data,
    open,
    onClose,
    onItemClicked,
    multiselect,
    selectedListItems,
    reducedMotion,
  });

  const selectedIds = useMemo(() => new Set(selectedListItems?.map(selectedItem => selectedItem.id)), [selectedListItems]);

  const renderListItem: ListRenderItem<DropDownData> = useCallback(
    ({ item }) => (
      <DropDownListItem
        item={item}
        selected={selectedIds.has(item.id)}
        onPress={itemOnPressHandler}
        showSelectedItem={showSelectedItem}
        listItemEndAdornment={listItemEndAdornment}
        listItemStartAdornment={listItemStartAdornment}
        activeItemColor={activeItemColor}
        listItemTextProps={listItemTextProps}
        listItemMinHeight={listItemMinHeight}
        displaySelectedAdornment={displaySelectedAdornment}
        disableTextPadding={disableTextPadding}
        multiselect={multiselect}
        listItemTestId={listItemTestId}
        design={design}
      />
    ),
    [
      selectedIds,
      itemOnPressHandler,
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
    ],
  );

  return (
    <Portal
      animationType={reducedMotion ? 'none' : 'fade'}
      visible={open}
      onClose={onClose}
      modalContainerProps={{ style: [styles.dropDownModal] }}>
      <Animated.View
        style={StyleSheet.flatten([
          styles.listContainer,
          getListContainerStyles({
            isIOS,
            themeColors,
            iosColors,
            maxHeight,
            top: dropDownContainerRect.pageY + inputLayoutRectangle.height,
          }),
          style,
        ])}
        accessibilityRole="menu"
        accessibilityViewIsModal
        importantForAccessibility="yes"
        {...props}>
        <DropDownListHeading
          heading={heading}
          subHeading={subHeading}
          headingProps={headingProps}
          subHeadingProps={subHeadingProps}
          isIOS={isIOS}
          iosColors={iosColors}
        />
        <DropDownListSearch
          search={search}
          searchPlaceholder={searchPlaceholder}
          searchProps={searchProps}
          searchContainerProps={searchContainerProps}
          design={design}
          isIOS={isIOS}
          iosColors={iosColors}
          themeColors={themeColors}
          onSearch={searchHandler}
        />
        <FlatList
          ref={flatListRef}
          style={getListScrollStyles(isIOS)}
          data={filteredData ?? data}
          renderItem={renderListItem}
          keyExtractor={keyExtractor}
          collapsable={collapsable}
          nestedScrollEnabled
          overScrollMode="always"
          keyboardShouldPersistTaps="handled"
          scrollEnabled={true}
        />
      </Animated.View>
    </Portal>
  );
};

DropDownListContainer.displayName = 'DropDownListContainer';
