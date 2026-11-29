import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Animated, FlatList, ListRenderItem, StyleSheet } from 'react-native';
import { useReducedMotion } from '../../hooks';
import { iosFont, iosFontFamily, iosRadius, useDesign, useIOSColors, useThemeColorsSelector } from '../../libraries';
import { Box } from '../Box';
import { Portal } from '../Portal';
import { TextField } from '../TextField';
import { Text } from '../Typography';
import { styles } from './DropDown.styles';
import { DropDownData, DropDownListContainerProps } from './DropDown.types';
import { DropDownListItem } from './DropDownListItem';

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
  const flatListRef = useRef<FlatList<DropDownData>>(null);
  const themeColors = useThemeColorsSelector();
  const reducedMotion = useReducedMotion();
  const isIOS = useDesign(design) === 'ios';
  const iosColors = useIOSColors();
  const [filteredData, setFilteredData] = useState<DropDownData[] | null>(null);

  const selectedIds = useMemo(() => new Set(selectedListItems?.map(selectedItem => selectedItem.id)), [selectedListItems]);

  const itemOnPressHandler = useCallback(
    (item: DropDownData) => {
      if (!multiselect) {
        if (onClose) {
          onClose();
          setFilteredData(null);
        }
      }
      if (onItemClicked) {
        onItemClicked(item);
      }
    },
    [multiselect, onClose, onItemClicked],
  );

  const searchHandler = (searchString: string) => {
    if (searchString && Array.isArray(data) && data.length) {
      const newData = (data as unknown as Array<DropDownData>).filter(item =>
        item.title.toLowerCase().includes(searchString.toLowerCase()),
      );
      setFilteredData(newData);
    } else {
      setFilteredData(null);
    }
  };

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

  useEffect(() => {
    if (Boolean(selectedListItems) && selectedListItems?.length && data?.length && open) {
      const index = (data as unknown as Array<DropDownData>).findIndex(item => item.id === selectedListItems?.[0].id);
      const timeout = setTimeout(() => {
        flatListRef.current?.scrollToIndex({ index, animated: !reducedMotion });
      }, 200);

      return () => clearTimeout(timeout);
    }
  }, [selectedListItems, data, open, reducedMotion]);

  const iosHeadingStyle = { color: iosColors.secondaryLabel, fontSize: iosFont.footnote, fontFamily: iosFontFamily };

  return (
    <Portal
      animationType={reducedMotion ? 'none' : 'fade'}
      visible={open}
      onClose={onClose}
      modalContainerProps={{ style: [styles.dropDownModal] }}>
      <Animated.View
        style={StyleSheet.flatten([
          styles.listContainer,
          isIOS
            ? {
                ...styles.iosListContainer,
                backgroundColor: iosColors.elevatedBackground,
                borderColor: iosColors.separator,
                maxHeight,
                top: dropDownContainerRect.pageY + inputLayoutRectangle.height,
              }
            : {
                backgroundColor: themeColors.gray[100],
                borderWidth: 0.2,
                borderColor: themeColors.gray[500],
                maxHeight,
                top: dropDownContainerRect.pageY + inputLayoutRectangle.height,
              },
          style,
        ])}
        accessibilityRole="menu"
        accessibilityViewIsModal
        importantForAccessibility="yes"
        {...props}>
        {(heading || subHeading) && (
          <Box paddingHorizontal={8} paddingVertical={5}>
            {heading && (
              <Text variation="h5" accessibilityRole="header" style={isIOS ? iosHeadingStyle : undefined} {...headingProps}>
                {heading}
              </Text>
            )}
            {subHeading && (
              <Text variation="h6" marginTop={5} style={isIOS ? iosHeadingStyle : undefined} {...subHeadingProps}>
                {subHeading}
              </Text>
            )}
          </Box>
        )}
        {search && (
          <Box sx={{ px: 5, py: 4 }} {...searchContainerProps}>
            <TextField
              height={30}
              hideLabel
              onChangeText={searchHandler}
              placeholder={searchPlaceholder ?? 'Search'}
              design={design}
              style={[
                isIOS
                  ? { backgroundColor: iosColors.tertiaryFill, borderRadius: iosRadius.md }
                  : { backgroundColor: themeColors.gray[50] },
                styles.searchInputStyle,
              ]}
              accessibilityRole="search"
              {...searchProps}
            />
          </Box>
        )}
        <FlatList
          ref={flatListRef}
          style={isIOS ? [styles.listContainerScrollView, styles.iosListScrollView] : [styles.listContainerScrollView]}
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
