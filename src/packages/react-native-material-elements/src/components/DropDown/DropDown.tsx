import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Animated,
  ColorValue,
  FlatList,
  GestureResponderEvent,
  LayoutChangeEvent,
  LayoutRectangle,
  StyleSheet,
  TouchableOpacity,
  TouchableOpacityProps,
  useColorScheme,
  View,
  ViewProps,
} from 'react-native';
import {
  Design,
  gray,
  iosFont,
  iosFontFamily,
  iosRadius,
  useDesign,
  useIOSColors,
  useThemeColorsSelector,
} from '../../libraries';
import { MeasureElementRect } from '../../types';
import { Box } from '../Box';
import { ListItem, ListItemText } from '../List';
import { Portal } from '../Portal';
import { IconInput, TextField } from '../TextField';
import { BoxProps, ListItemTextProps, TextFieldProps, TextFiledVariation, TextProps } from '../types';
import { Text } from '../Typography';
import { styles } from './DropDown.styles';

export type SelectedItemsType = Array<Pick<DropDownData, 'id'>>;

/**
 * Defines the structure of data to be displayed in the dropdown.
 */
export interface DropDownData {
  /**
   * Unique identifier for the dropdown item.
   * */
  id: string;

  /**
   * The display title for the dropdown item.
   * */
  title: string;
}

/**
 * Props for the container that renders the list of dropdown items.
 */
export interface DropDownListContainerProps extends ViewProps {
  data: DropDownData[];
  /**
   * Whether the dropdown is open.
   * */
  open?: boolean;

  /**
   * Maximum height of the dropdown container when open.
   * */
  maxHeight?: number;

  /**
   * Callback triggered when the dropdown closes.
   * */
  onClose?: () => void;

  /**
   * Layout rectangle for the input element.
   * */
  inputLayoutRectangle: LayoutRectangle;

  /**
   * The measured dimensions of the dropdown container element.
   * */
  dropDownContainerRect: MeasureElementRect;

  /**
   * Callback triggered when an item is clicked.
   * */
  onItemClicked?: (item: DropDownData) => void;

  /**
   * The currently selected dropdown item, if any.
   * */
  selectedListItems?: SelectedItemsType | null;

  /**
   * Whether to show the selected item in the dropdown list.
   * */
  showSelectedItem?: boolean;

  /**
   * React node to be displayed at the end of each list item.
   * */
  listItemEndAdornment?: React.ReactNode;

  /**
   * React node to be displayed at the start of each list item.
   * */
  listItemStartAdornment?: React.ReactNode;

  /**
   * Color to apply to the active/selected dropdown item.
   * */
  activeItemColor?: ColorValue;

  /**
   * Props for styling the text inside list items.
   * */
  listItemTextProps?: Pick<ListItemTextProps, 'disablePadding' | 'alignItems'>;

  /**
   * Minimum height for each list item in the dropdown.
   * */
  listItemMinHeight?: number;

  /**
   * Whether to display an adornment for the selected item.
   * */
  displaySelectedAdornment?: boolean;

  /**
   * Remove padding from the list item text component.
   */
  disableTextPadding?: boolean;

  /**
   * Allow to select the multiple list items
   */
  multiselect?: boolean;

  /**
   * Optional boolean prop to enable or disable the search functionality
   */
  search?: boolean;

  /**
   * This will appear inside the search input field when it is empty.
   */
  searchPlaceholder?: string;

  /**
   * You can use this to customize the input, such as handling events, styles, or icons.
   */
  searchProps?: TextFieldProps;

  /**
   * The 'children' prop is omitted to prevent accidental overrides of the search input itself.
   */
  searchContainerProps?: Omit<BoxProps, 'children'>;

  /**
   * Dropdown list item test id
   */
  listItemTestId?: string;

  /**
   * Drop down heading
   */
  heading?: string;

  /**
   * Heading props
   */
  headingProps?: Omit<TextProps, 'children'>;

  /**
   * Drop down sub heading
   */
  subHeading?: string;

  /**
   * Heading props
   */
  subHeadingProps?: Omit<TextProps, 'children'>;

  /**
   * Visual design of the component. `ios` renders a rounded iOS menu with a checkmark on the selected item on every platform.
   * Defaults to the `design` of the ThemeProvider, then `material`.
   */
  design?: Design;
}

/**
 * Props for the dropdown component itself.
 * Extends from `View` and omits some props from `DropDownListContainerProps`.
 */
export interface DropDownProps
  extends React.ComponentPropsWithRef<typeof View>,
    Omit<DropDownListContainerProps, 'open' | 'inputLayoutRectangle' | 'dropDownContainerRect' | 'onItemClicked'> {
  /**
   * React node to be displayed at the start of the input field (e.g., an icon).
   * */
  inputStartAdornment?: React.ReactNode;

  /**
   * React node to be displayed at the end of the input field (e.g., an icon).
   * */
  inputEndAdornment?: React.ReactNode;

  /**
   * Placeholder text for the input field when no value is selected.
   * */
  placeholder?: string;

  /**
   * Props for customizing the dropdown list container.
   * */
  listContainerProps?: Omit<DropDownListContainerProps, 'open' | 'onClose' | 'inputLayoutRectangle' | 'dropDownContainerRect'>;

  /**
   * Variation type for the input field, allows different styles or icons.
   * */
  variation?: TextFiledVariation | 'icon';

  /**
   * Callback triggered when the dropdown input field is clicked.
   * */
  onDropDownClicked?: (event: GestureResponderEvent) => void;

  /**
   * Drop down input test id
   */
  dropDownInputTestId?: string;

  /**
   * Test if for input wrapper touchable opacity component.
   */
  inputWrapperTouchableOpacityTestId?: string;

  /**
   * Input wrapper touchable opacity props.
   */
  inputWrapperTouchableOpacityProps?: TouchableOpacityProps;

  /**
   * Used for customizing the dropdown list selection
   */
  multiselectMessage?: string;

  /**
   * Callback triggered when an item is clicked.
   * */
  onItemClicked?: (item: SelectedItemsType) => void;
}

export const DropDown = ({
  inputEndAdornment,
  inputStartAdornment,
  listContainerProps,
  style,
  data,
  collapsable,
  onDropDownClicked,
  onItemClicked,
  selectedListItems,
  listItemEndAdornment,
  activeItemColor,
  listItemTextProps,
  listItemStartAdornment,
  multiselectMessage,
  searchPlaceholder,
  searchProps,
  searchContainerProps,
  dropDownInputTestId,
  inputWrapperTouchableOpacityTestId,
  inputWrapperTouchableOpacityProps,
  maxHeight = 200,
  search = false,
  multiselect = false,
  disableTextPadding = false,
  displaySelectedAdornment = false,
  listItemMinHeight = 20,
  showSelectedItem = true,
  variation = 'outlined',
  placeholder = 'Drop down',
  heading,
  subHeading,
  headingProps,
  subHeadingProps,
  design,
  ...props
}: DropDownProps) => {
  const containerRef = useRef<View>(null);
  const [open, setOpen] = useState<boolean>(false);
  const [selectedItems, setSelectedItems] = useState<SelectedItemsType>([]);
  const [inputRect, setInputRect] = useState<LayoutRectangle | null>(null);
  const [dropDownContainerRect, setDropDownContainerRect] = useState<MeasureElementRect | null>(null);

  const dropDownCloseHandler = () => {
    setOpen(false);
  };

  const dropDownClickHandler = (event: GestureResponderEvent) => {
    if (!!onDropDownClicked && typeof onDropDownClicked === 'function') {
      onDropDownClicked(event);
    }
    if (containerRef?.current) {
      containerRef.current.measure((x, y, width, height, pageX, pageY) => {
        setDropDownContainerRect({ x, y, width, height, pageX, pageY });
      });
    }
    setOpen(!open);
  };

  const inputOnLayout = (event: LayoutChangeEvent) => {
    const { layout } = event.nativeEvent;
    setInputRect(layout);
  };

  const onItemClickedHandler = (item: DropDownData) => {
    let updatedSelectedItems: SelectedItemsType = [];

    if (multiselect) {
      if (selectedListItems?.length) {
        updatedSelectedItems = selectedListItems?.includes(item)
          ? selectedListItems.filter(listItem => listItem.id !== item.id)
          : [...selectedListItems, item];
      } else {
        updatedSelectedItems = selectedItems.includes(item)
          ? selectedItems.filter(listItem => listItem.id !== item.id)
          : [...selectedItems, item];
      }
    } else {
      updatedSelectedItems = [item];
    }

    if (!selectedListItems) {
      setSelectedItems(updatedSelectedItems);
    }

    if (!!onItemClicked && typeof onItemClicked === 'function') {
      onItemClicked(updatedSelectedItems);
    }
  };

  const renderInput = useCallback(() => {
    let value: string;

    if (multiselect) {
      if (selectedListItems?.length || selectedItems.length) {
        value = multiselectMessage ?? `Selected items ${selectedListItems?.length ?? selectedItems.length}`;
      } else {
        value = '';
      }
    } else if (selectedListItems?.length) {
      const firstItemId = selectedListItems[0].id;
      const findItem = data.find(element => element.id === firstItemId);
      value = findItem?.title ?? '';
    } else {
      const findItem = data.find(element => element.id === selectedItems?.[0]?.id);
      value = findItem?.title ?? '';
    }

    const commonProps: TextFieldProps = {
      placeholder,
      startAdornment: inputStartAdornment,
      endAdornment: inputEndAdornment,
      ignoreOpacityOnNonEditable: true,
      editable: false,
      value,
    };

    switch (variation) {
      case 'filled':
      case 'outlined':
        return (
          <TextField
            onLayout={inputOnLayout}
            pointerEvents="none"
            testID={dropDownInputTestId}
            variant={variation}
            design={design}
            {...commonProps}
          />
        );
      case 'icon':
        return (
          <IconInput
            onLayout={inputOnLayout}
            pointerEvents="none"
            testID={dropDownInputTestId}
            design={design}
            {...commonProps}
          />
        );
      default:
        return null;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    variation,
    placeholder,
    inputStartAdornment,
    inputEndAdornment,
    selectedItems,
    multiselectMessage,
    multiselect,
    selectedListItems,
    inputOnLayout,
    dropDownInputTestId,
    design,
  ]);

  return (
    <View collapsable={false} style={[style]} {...props} ref={containerRef}>
      <TouchableOpacity
        onPress={dropDownClickHandler}
        testID={inputWrapperTouchableOpacityTestId}
        {...inputWrapperTouchableOpacityProps}>
        {renderInput()}
      </TouchableOpacity>
      {inputRect && dropDownContainerRect && (
        <DropDownListContainer
          open={open}
          data={data}
          maxHeight={maxHeight}
          collapsable={collapsable}
          onClose={dropDownCloseHandler}
          inputLayoutRectangle={inputRect}
          dropDownContainerRect={dropDownContainerRect}
          selectedListItems={selectedListItems ?? selectedItems}
          showSelectedItem={showSelectedItem}
          activeItemColor={activeItemColor}
          listItemTextProps={listItemTextProps}
          listItemMinHeight={listItemMinHeight}
          listItemEndAdornment={listItemEndAdornment}
          displaySelectedAdornment={displaySelectedAdornment}
          disableTextPadding={disableTextPadding}
          listItemStartAdornment={listItemStartAdornment}
          multiselect={multiselect}
          onItemClicked={onItemClickedHandler}
          search={search}
          searchPlaceholder={searchPlaceholder}
          searchProps={searchProps}
          searchContainerProps={searchContainerProps}
          heading={heading}
          subHeading={subHeading}
          headingProps={headingProps}
          subHeadingProps={subHeadingProps}
          design={design}
          {...listContainerProps}
        />
      )}
    </View>
  );
};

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
  const flatListRef = useRef<FlatList>(null);
  const themeColors = useThemeColorsSelector();
  const colorScheme = useColorScheme();
  const isIOS = useDesign(design) === 'ios';
  const iosColors = useIOSColors();
  const [filteredData, setFilteredData] = useState<DropDownData[] | null>(null);

  const itemOnPressHandler = (item: DropDownData) => {
    if (!multiselect) {
      if (onClose) {
        onClose();
        setFilteredData(null);
      }
    }
    if (onItemClicked) {
      onItemClicked(item);
    }
  };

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

  const renderListItem = useCallback(
    ({ item }: { item: DropDownData }) => {
      const isSelected = Boolean(
        showSelectedItem && selectedListItems?.length && selectedListItems.some(selectedItem => selectedItem.id === item.id),
      );

      let startAdornment: React.ReactNode;
      let endAdornment: React.ReactNode;

      if (displaySelectedAdornment) {
        startAdornment = isSelected ? listItemStartAdornment : null;
      } else {
        startAdornment = listItemStartAdornment;
      }

      if (displaySelectedAdornment) {
        endAdornment = isSelected ? listItemEndAdornment : null;
      } else {
        endAdornment = listItemEndAdornment;
      }

      if (isIOS && isSelected && !listItemEndAdornment) {
        endAdornment = <Text style={[styles.iosCheckmark, { color: iosColors.blue, fontFamily: iosFontFamily }]}>✓</Text>;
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

      return (
        <ListItem
          bottomSpacingType="small"
          startAdornment={startAdornment}
          design={design}
          selectedColor={isIOS ? activeItemColor : activeItemColor ?? gray[600]}
          selected={isSelected}
          onPress={() => itemOnPressHandler(item)}
          endAdornment={endAdornment}
          actionType="root"
          style={{ minHeight: listItemMinHeight }}
          testID={listItemTestId}>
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      selectedListItems,
      showSelectedItem,
      listItemEndAdornment,
      themeColors,
      listItemTextProps,
      listItemMinHeight,
      displaySelectedAdornment,
      activeItemColor,
      disableTextPadding,
      listItemStartAdornment,
      multiselect,
      isIOS,
      iosColors,
    ],
  );

  const scrollToItem = (index: number) => {
    setTimeout(() => {
      if (flatListRef?.current) {
        flatListRef.current.scrollToIndex({ index, animated: true });
      }
    }, 200);
  };

  useEffect(() => {
    if (Boolean(selectedListItems) && selectedListItems?.length && data?.length && open) {
      const index = (data as unknown as Array<DropDownData>).findIndex(item => item.id === selectedListItems?.[0].id);
      scrollToItem(index);
    }
  }, [selectedListItems, data, open]);

  const iosHeadingStyle = { color: iosColors.secondaryLabel, fontSize: iosFont.footnote, fontFamily: iosFontFamily };

  return (
    <Portal animationType="fade" visible={open} onClose={onClose} modalContainerProps={{ style: [styles.dropDownModal] }}>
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
        {...props}>
        {(heading || subHeading) && (
          <Box paddingHorizontal={8} paddingVertical={5}>
            {heading && (
              <Text variation="h5" style={isIOS ? iosHeadingStyle : undefined} {...headingProps}>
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
              {...searchProps}
            />
          </Box>
        )}
        <FlatList
          ref={flatListRef}
          style={isIOS ? [styles.listContainerScrollView, styles.iosListScrollView] : [styles.listContainerScrollView]}
          data={filteredData ?? data}
          renderItem={renderListItem}
          keyExtractor={item => item.id}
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

DropDown.displayName = 'Drop down';
DropDownListContainer.displayName = 'DropDownListContainer';
