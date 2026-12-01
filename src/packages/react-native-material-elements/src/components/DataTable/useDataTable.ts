import { useCallback, useMemo, useRef, useState } from 'react';
import { DataTableColumn, DataTableKey, DataTableProps, DataTableSort } from './DataTable.types';
import {
  getHeaderChecked,
  getNextSort,
  resolvePagination,
  sortEntries,
  toDataTableEntries,
  toggleAllKeys,
  toggleKey,
} from './DataTable.utils';

type SortParams<T extends object> = Pick<DataTableProps<T>, 'sort' | 'defaultSort' | 'onSortChange'>;

const useDataTableSort = <T extends object>({ sort: sortProp, defaultSort = null, onSortChange }: SortParams<T>) => {
  const [internalSort, setInternalSort] = useState<DataTableSort | null>(defaultSort);
  const sort = sortProp !== undefined ? sortProp : internalSort;

  const handleSortPress = useCallback(
    (column: DataTableColumn<T>) => {
      const next = getNextSort(sort, column.key);
      setInternalSort(next);
      onSortChange?.(next);
    },
    [sort, onSortChange],
  );

  return { sort, handleSortPress };
};

type SelectionParams<T extends object> = Pick<DataTableProps<T>, 'selectedKeys' | 'defaultSelectedKeys' | 'onSelectionChange'>;

const useDataTableSelection = <T extends object>(
  { selectedKeys: selectedKeysProp, defaultSelectedKeys, onSelectionChange }: SelectionParams<T>,
  entries: ReturnType<typeof toDataTableEntries<T>>,
  visibleKeys: DataTableKey[],
) => {
  const [internalKeys, setInternalKeys] = useState<DataTableKey[]>(defaultSelectedKeys ?? []);
  const selectedKeys = selectedKeysProp ?? internalKeys;
  const headerChecked = getHeaderChecked(visibleKeys, selectedKeys);
  const latest = useRef({ selectedKeys, entries, visibleKeys, allSelected: headerChecked === true, onSelectionChange });
  latest.current = { selectedKeys, entries, visibleKeys, allSelected: headerChecked === true, onSelectionChange };

  const commitSelection = useCallback((keys: DataTableKey[]) => {
    setInternalKeys(keys);
    latest.current.onSelectionChange?.(
      keys,
      latest.current.entries.filter(entry => keys.includes(entry.key)).map(entry => entry.row),
    );
  }, []);

  const toggleRow = useCallback(
    (key: DataTableKey) => commitSelection(toggleKey(latest.current.selectedKeys, key)),
    [commitSelection],
  );

  const toggleAll = useCallback(
    () => commitSelection(toggleAllKeys(latest.current.selectedKeys, latest.current.visibleKeys, latest.current.allSelected)),
    [commitSelection],
  );

  return { selectedKeys, headerChecked, toggleRow, toggleAll };
};

export const useDataTable = <T extends object>(props: DataTableProps<T>) => {
  const { columns, data, keyExtractor, manualSorting = false, pageSize, page: pageProp, defaultPage = 1, onPageChange } = props;
  const { sort, handleSortPress } = useDataTableSort<T>(props);
  const [internalPage, setInternalPage] = useState(defaultPage);

  const entries = useMemo(() => toDataTableEntries(data, keyExtractor), [data, keyExtractor]);
  const sortedEntries = useMemo(
    () => (manualSorting ? entries : sortEntries(entries, sort, columns)),
    [manualSorting, entries, sort, columns],
  );

  const total = sortedEntries.length;
  const { paged, pageCount, page } = resolvePagination(total, pageSize, pageProp ?? internalPage);
  const visibleEntries = useMemo(
    () => (paged && pageSize ? sortedEntries.slice((page - 1) * pageSize, page * pageSize) : sortedEntries),
    [paged, pageSize, page, sortedEntries],
  );
  const visibleKeys = useMemo(() => visibleEntries.map(entry => entry.key), [visibleEntries]);

  const selection = useDataTableSelection<T>(props, entries, visibleKeys);

  const handlePageChange = useCallback(
    (nextPage: number) => {
      setInternalPage(nextPage);
      onPageChange?.(nextPage);
    },
    [onPageChange],
  );

  return { sort, handleSortPress, ...selection, entries, visibleEntries, visibleKeys, total, page, pageCount, handlePageChange };
};
