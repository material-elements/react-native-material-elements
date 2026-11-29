import { useCallback, useState } from 'react';
import { DropDownData, DropDownProps, SelectedItemsType } from './DropDown.types';

type UseDropDownSelectionArgs = Pick<
  DropDownProps,
  'data' | 'multiselect' | 'selectedListItems' | 'multiselectMessage' | 'onItemClicked'
>;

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
    },
    [multiselect, selectedListItems, selectedItems, onItemClicked],
  );

  let inputValue: string;

  if (multiselect) {
    if (selectedListItems?.length || selectedItems.length) {
      inputValue = multiselectMessage ?? `Selected items ${selectedListItems?.length ?? selectedItems.length}`;
    } else {
      inputValue = '';
    }
  } else if (selectedListItems?.length) {
    const firstItemId = selectedListItems[0].id;
    inputValue = data.find(element => element.id === firstItemId)?.title ?? '';
  } else {
    inputValue = data.find(element => element.id === selectedItems?.[0]?.id)?.title ?? '';
  }

  return { selectedItems, inputValue, onItemClickedHandler };
};
