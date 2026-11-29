import React, { useCallback, useRef, useState } from 'react';
import { GestureResponderEvent, LayoutChangeEvent, LayoutRectangle, TouchableOpacity, View } from 'react-native';
import { MeasureElementRect } from '../../types';
import { DropDownProps } from './DropDown.types';
import { DropDownInput } from './DropDownInput';
import { DropDownListContainer } from './DropDownListContainer';
import { useDropDownSelection } from './useDropDownSelection';

export type { DropDownData, DropDownListContainerProps, DropDownProps, SelectedItemsType } from './DropDown.types';
export { DropDownListContainer } from './DropDownListContainer';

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
  const [inputRect, setInputRect] = useState<LayoutRectangle | null>(null);
  const [dropDownContainerRect, setDropDownContainerRect] = useState<MeasureElementRect | null>(null);
  const { selectedItems, inputValue, onItemClickedHandler } = useDropDownSelection({
    data,
    multiselect,
    selectedListItems,
    multiselectMessage,
    onItemClicked,
  });

  const dropDownCloseHandler = useCallback(() => {
    setOpen(false);
  }, []);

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

  const inputOnLayout = useCallback((event: LayoutChangeEvent) => {
    const { layout } = event.nativeEvent;
    setInputRect(layout);
  }, []);

  return (
    <View collapsable={false} style={[style]} {...props} ref={containerRef}>
      <TouchableOpacity
        onPress={dropDownClickHandler}
        testID={inputWrapperTouchableOpacityTestId}
        accessibilityRole="combobox"
        accessibilityLabel={placeholder}
        accessibilityValue={{ text: inputValue }}
        accessibilityState={{ expanded: open }}
        {...inputWrapperTouchableOpacityProps}>
        <DropDownInput
          variation={variation}
          placeholder={placeholder}
          inputStartAdornment={inputStartAdornment}
          inputEndAdornment={inputEndAdornment}
          value={inputValue}
          onLayout={inputOnLayout}
          testID={dropDownInputTestId}
          design={design}
        />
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

DropDown.displayName = 'Drop down';
