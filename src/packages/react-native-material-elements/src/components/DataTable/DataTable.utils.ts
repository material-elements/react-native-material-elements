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
