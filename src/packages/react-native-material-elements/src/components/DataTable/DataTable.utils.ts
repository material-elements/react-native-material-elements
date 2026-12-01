import { ViewProps } from 'react-native';
import { DataTableColumn, DataTableKey, DataTableSort } from './DataTable.types';

export type DataTableEntry<T> = { row: T; key: DataTableKey; sourceIndex: number };

export const getCellValue = <T extends object>(row: T, key: string): unknown => (row as Record<string, unknown>)[key];

export const defaultKey = <T extends object>(row: T, index: number): DataTableKey => {
  const { id } = row as { id?: unknown };
  return typeof id === 'string' || typeof id === 'number' ? id : index;
};

const isEmpty = (value: unknown) => value === null || value === undefined || value === '';

export const compareValues = (a: unknown, b: unknown): number => {
  if (typeof a === 'number' && typeof b === 'number') {
    return a - b;
  }
  if (a instanceof Date && b instanceof Date) {
    return a.getTime() - b.getTime();
  }
  if (typeof a === 'boolean' && typeof b === 'boolean') {
    return Number(a) - Number(b);
  }
  return String(a).localeCompare(String(b), undefined, { numeric: true, sensitivity: 'base' });
};

export const sortEntries = <T extends object>(
  entries: DataTableEntry<T>[],
  sort: DataTableSort | null,
  columns: DataTableColumn<T>[],
): DataTableEntry<T>[] => {
  const column = sort ? columns.find(item => item.key === sort.key) : undefined;
  if (!sort || !column) {
    return entries;
  }
  const modifier = sort.direction === 'asc' ? 1 : -1;

  return [...entries].sort((a, b) => {
    if (column.sortComparator) {
      return modifier * column.sortComparator(a.row, b.row) || a.sourceIndex - b.sourceIndex;
    }
    const first = getCellValue(a.row, column.key);
    const second = getCellValue(b.row, column.key);
    // empty cells are always last, whatever the direction
    if (isEmpty(first) || isEmpty(second)) {
      return Number(isEmpty(first)) - Number(isEmpty(second)) || a.sourceIndex - b.sourceIndex;
    }
    return modifier * compareValues(first, second) || a.sourceIndex - b.sourceIndex;
  });
};

export const getNextSort = (current: DataTableSort | null, key: string): DataTableSort | null => {
  if (!current || current.key !== key) {
    return { key, direction: 'asc' };
  }
  return current.direction === 'asc' ? { key, direction: 'desc' } : null;
};

export const isPrimitive = (node: unknown): node is string | number | boolean =>
  typeof node === 'string' || typeof node === 'number' || typeof node === 'boolean';

export const toDataTableEntries = <T extends object>(
  data: T[],
  keyExtractor?: (row: T, index: number) => DataTableKey,
): DataTableEntry<T>[] =>
  data.map((row, index) => ({
    row,
    sourceIndex: index,
    key: keyExtractor ? keyExtractor(row, index) : defaultKey(row, index),
  }));

export const resolvePagination = (total: number, pageSize: number | undefined, requestedPage: number) => {
  const paged = !!pageSize && pageSize > 0;
  const pageCount = paged ? Math.max(1, Math.ceil(total / pageSize)) : 1;
  const page = Math.min(Math.max(requestedPage, 1), pageCount);
  return { paged, pageCount, page };
};

export const getHeaderChecked = (visibleKeys: DataTableKey[], selectedKeys: DataTableKey[]): boolean | 'mixed' => {
  const selectedCount = visibleKeys.filter(key => selectedKeys.includes(key)).length;
  if (visibleKeys.length > 0 && selectedCount === visibleKeys.length) {
    return true;
  }
  return selectedCount > 0 ? 'mixed' : false;
};

export const toggleKey = (selectedKeys: DataTableKey[], key: DataTableKey) =>
  selectedKeys.includes(key) ? selectedKeys.filter(item => item !== key) : [...selectedKeys, key];

export const toggleAllKeys = (selectedKeys: DataTableKey[], visibleKeys: DataTableKey[], allSelected: boolean) =>
  allSelected
    ? selectedKeys.filter(key => !visibleKeys.includes(key))
    : [...selectedKeys, ...visibleKeys.filter(key => !selectedKeys.includes(key))];

export const getRange = (total: number, pageSize: number | undefined, page: number, visibleCount: number) => {
  const start = total === 0 || !pageSize ? 0 : (page - 1) * pageSize + 1;
  return { start, end: start === 0 ? 0 : start + visibleCount - 1, total };
};

const STATE_PROPS = [
  'data',
  'keyExtractor',
  'sort',
  'defaultSort',
  'onSortChange',
  'manualSorting',
  'selectedKeys',
  'defaultSelectedKeys',
  'onSelectionChange',
  'page',
  'defaultPage',
  'onPageChange',
];

export const omitStateProps = (props: object): ViewProps =>
  Object.fromEntries(Object.entries(props).filter(([name]) => !STATE_PROPS.includes(name)));
