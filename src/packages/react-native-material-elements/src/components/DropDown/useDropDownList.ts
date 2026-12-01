import { useCallback, useEffect, useRef, useState } from 'react';
import { FlatList } from 'react-native';
import { DropDownData, DropDownListContainerProps } from './DropDown.types';
import { filterDropDownData } from './DropDownListContainer.utils';

type UseDropDownListArgs = Pick<
  DropDownListContainerProps,
  'data' | 'open' | 'onClose' | 'onItemClicked' | 'multiselect' | 'selectedListItems'
> & { reducedMotion: boolean };

export const useDropDownList = ({
  data,
  open,
  onClose,
  onItemClicked,
  multiselect,
  selectedListItems,
  reducedMotion,
}: UseDropDownListArgs) => {
  const flatListRef = useRef<FlatList<DropDownData>>(null);
  const [filteredData, setFilteredData] = useState<DropDownData[] | null>(null);

  const itemOnPressHandler = useCallback(
    (item: DropDownData) => {
      if (!multiselect && onClose) {
        onClose();
        setFilteredData(null);
      }
      onItemClicked?.(item);
    },
    [multiselect, onClose, onItemClicked],
  );

  const searchHandler = useCallback((searchString: string) => setFilteredData(filterDropDownData(data, searchString)), [data]);

  useEffect(() => {
    if (open && selectedListItems?.length && data?.length) {
      const index = data.findIndex(item => item.id === selectedListItems[0].id);
      const timeout = setTimeout(() => {
        flatListRef.current?.scrollToIndex({ index, animated: !reducedMotion });
      }, 200);

      return () => clearTimeout(timeout);
    }
  }, [selectedListItems, data, open, reducedMotion]);

  return { flatListRef, filteredData, itemOnPressHandler, searchHandler };
};
