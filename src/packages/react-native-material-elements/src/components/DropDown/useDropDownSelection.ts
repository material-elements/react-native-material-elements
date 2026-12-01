import { useCallback, useState } from 'react';
import { DropDownData, DropDownProps, SelectedItemsType } from './DropDown.types';

type UseDropDownSelectionArgs = Pick<
  DropDownProps,
  'data' | 'multiselect' | 'selectedListItems' | 'multiselectMessage' | 'onItemClicked'
>;

const toggleItem = (items: SelectedItemsType, item: DropDownData): SelectedItemsType =>
  items.includes(item) ? items.filter(listItem => listItem.id !== item.id) : [...items, item];

const getUpdatedSelection = ({
  item,
  multiselect,
  selectedListItems,
  selectedItems,
}: Pick<UseDropDownSelectionArgs, 'multiselect' | 'selectedListItems'> & {
  item: DropDownData;
  selectedItems: SelectedItemsType;
}): SelectedItemsType => {
  if (!multiselect) {
    return [item];
  }
  return toggleItem(selectedListItems?.length ? selectedListItems : selectedItems, item);
};

const getInputValue = ({
  data,
  multiselect,
  selectedListItems,
  selectedItems,
  multiselectMessage,
}: Omit<UseDropDownSelectionArgs, 'onItemClicked'> & { selectedItems: SelectedItemsType }): string => {
  if (multiselect) {
    if (!selectedListItems?.length && !selectedItems.length) {
      return '';
    }
    return multiselectMessage ?? `Selected items ${selectedListItems?.length ?? selectedItems.length}`;
  }
  const firstId = (selectedListItems?.length ? selectedListItems : selectedItems)[0]?.id;
  return data.find(element => element.id === firstId)?.title ?? '';
};

/**
 * Keeps the internal selection of the dropdown (used when `selectedListItems` is not controlled) and derives the text
 * displayed inside the input.
 */
export const useDropDownSelection = ({
  data,
  multiselect,
  selectedListItems,
  multiselectMessage,
  onItemClicked,
}: UseDropDownSelectionArgs) => {
  const [selectedItems, setSelectedItems] = useState<SelectedItemsType>([]);

  const onItemClickedHandler = useCallback(
    (item: DropDownData) => {
      const updatedSelectedItems = getUpdatedSelection({ item, multiselect, selectedListItems, selectedItems });

      if (!selectedListItems) {
        setSelectedItems(updatedSelectedItems);
      }

      if (typeof onItemClicked === 'function') {
        onItemClicked(updatedSelectedItems);
      }
    },
    [multiselect, selectedListItems, selectedItems, onItemClicked],
  );

  const inputValue = getInputValue({ data, multiselect, selectedListItems, selectedItems, multiselectMessage });

  return { selectedItems, inputValue, onItemClickedHandler };
};
