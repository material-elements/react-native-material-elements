import React from 'react';
import { StyleProp, TextStyle, ViewProps, ViewStyle } from 'react-native';
import { BaseStyles } from '../../libraries/style/styleTypes';
import { Design } from '../../libraries/themes/design';

export type DataTableKey = string | number;
export type DataTableAlign = 'start' | 'center' | 'end';
export type DataTableSortDirection = 'asc' | 'desc';

export type DataTableSort = {
  /** `key` of the sorted column. */
  key: string;
  direction: DataTableSortDirection;
};

export interface DataTableColumn<T> {
  /**
   * Unique key of the column. It is the property of the row shown in the cells, unless `render` is provided.
   */
  key: string;
  /**
   * Text of the column header.
   */
  title: string;
  /**
   * Alignment of the header and the cells. `start` and `end` follow the layout direction (RTL aware).
   */
  align?: DataTableAlign;
  /**
   * Fixed width of the column. Columns without a width share the remaining space and are at least `120` wide.
   */
  width?: number;
  /**
   * Makes the header pressable to sort the table by this column.
   */
  sortable?: boolean;
  /**
   * Custom comparison used when sorting by this column. Defaults to comparing the cell values (numbers, dates and text).
   */
  sortComparator?: (a: T, b: T) => number;
  /**
   * Custom cell content. Receives the cell value, the row and the index of the row in `data`.
   */
  render?: (value: unknown, row: T, index: number) => React.ReactNode;
  /**
   * Accessibility label of the header, defaults to the title.
   */
  accessibilityLabel?: string;
}

export interface DataTableProps<T extends object> extends Omit<ViewProps, 'children'> {
  /**
   * Columns of the table.
   */
  columns: DataTableColumn<T>[];
  /**
   * Rows of the table.
   */
  data: T[];
  /**
   * Unique key of a row. Defaults to the `id` property of the row when it is a string or a number, otherwise to the index in `data`.
   */
  keyExtractor?: (row: T, index: number) => DataTableKey;
  /**
   * Sorted column and direction. Makes the sort controlled, `null` means unsorted.
   */
  sort?: DataTableSort | null;
  /**
   * Sort applied initially when the sort is uncontrolled.
   */
  defaultSort?: DataTableSort | null;
  /**
   * Called when the user presses a sortable header. Pressing cycles ascending, descending and unsorted (`null`).
   */
  onSortChange?: (sort: DataTableSort | null) => void;
  /**
   * Leaves the sorting of `data` to the caller (for example a server) and only reports `onSortChange`.
   */
  manualSorting?: boolean;
  /**
   * Adds a checkbox column to select rows, and a header checkbox to select every row of the page.
   */
  selectable?: boolean;
  /**
   * Keys of the selected rows. Makes the selection controlled.
   */
  selectedKeys?: DataTableKey[];
  /**
   * Keys selected initially when the selection is uncontrolled.
   */
  defaultSelectedKeys?: DataTableKey[];
  /**
   * Called with the keys and the rows of the new selection.
   */
  onSelectionChange?: (keys: DataTableKey[], rows: T[]) => void;
  /**
   * Called when a row is pressed. Rows become pressable when it is provided.
   */
  onRowPress?: (row: T, index: number) => void;
  /**
   * Number of rows per page. Providing it adds a pagination footer.
   */
  pageSize?: number;
  /**
   * Current page, starting at `1`. Makes the page controlled.
   */
  page?: number;
  /**
   * Page shown initially when the page is uncontrolled.
   */
  defaultPage?: number;
  /**
   * Called when the user picks another page.
   */
  onPageChange?: (page: number) => void;
  /**
   * Text of the range shown in the pagination footer. Defaults to `1–5 of 12`.
   */
  rangeLabel?: (range: { start: number; end: number; total: number }) => string;
  /**
   * Content shown when there are no rows.
   */
  emptyText?: React.ReactNode;
  /**
   * Smaller rows.
   */
  dense?: boolean;
  /**
   * Styles of the table container.
   */
  style?: StyleProp<ViewStyle>;
  /**
   * Additional styles of the table container using the base styles.
   */
  sx?: BaseStyles;
  /**
   * Styles of the header row.
   */
  headerStyle?: StyleProp<ViewStyle>;
  /**
   * Styles of every body row.
   */
  rowStyle?: StyleProp<ViewStyle>;
  /**
   * Styles of every cell.
   */
  cellStyle?: StyleProp<ViewStyle>;
  /**
   * Styles of the text of the cells.
   */
  cellTextStyle?: StyleProp<TextStyle>;
  /**
   * Visual language of the table. Takes precedence over the ThemeProvider `design`.
   */
  design?: Design;
}
