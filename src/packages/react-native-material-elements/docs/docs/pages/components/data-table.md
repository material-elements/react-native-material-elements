# DataTable

The `DataTable` component shows rows of data in sortable columns, with optional row selection, a pagination footer and horizontal scrolling for wide tables. It is meant for small to medium data sets that are already in memory (for bigger ones use `manualSorting` and a paged `data`, or a `FlatList`).

## Import

```tsx
import { DataTable } from 'react-native-material-elements';
```

## Usage

```tsx
import React from 'react';
import { DataTable, DataTableColumn } from 'react-native-material-elements';

type Person = { id: number; name: string; age: number; city: string };

const columns: DataTableColumn<Person>[] = [
  { key: 'name', title: 'Name', sortable: true },
  { key: 'age', title: 'Age', sortable: true, align: 'end', width: 80 },
  { key: 'city', title: 'City' },
];

export const Example = ({ people }: { people: Person[] }) => <DataTable columns={columns} data={people} />;
```

Pressing a sortable header sorts the rows ascending, then descending, then back to the original order.

## Props

`DataTable<T>` is generic over the row type. It accepts every prop of React Native's `View` except `children`. The `ref` points to the container view.

| Property               | Type                                                               | Default        | Description                                                                                                                      |
| ---------------------- | ------------------------------------------------------------------ | -------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `columns`              | `DataTableColumn<T>[]`                                             | -              | Columns of the table, see [DataTableColumn](#datatablecolumn).                                                                   |
| `data`                 | `T[]`                                                              | -              | Rows of the table.                                                                                                               |
| `keyExtractor?`        | `(row: T, index: number) => string \| number`                      | `row.id`       | Unique key of a row. Defaults to the `id` property of the row when it is a string or a number, otherwise to the index in `data`. |
| `sort?`                | `{ key: string; direction: 'asc' \| 'desc' } \| null`              | -              | Sorted column and direction. Makes the sort controlled, `null` is unsorted.                                                      |
| `defaultSort?`         | `{ key: string; direction: 'asc' \| 'desc' } \| null`              | `null`         | Sort applied initially when the sort is uncontrolled.                                                                            |
| `onSortChange?`        | `(sort: DataTableSort \| null) => void`                            | -              | Called when the user presses a sortable header. Cycles ascending, descending and `null`.                                         |
| `manualSorting?`       | `boolean`                                                          | `false`        | Leaves the sorting of `data` to the caller (for example a server) and only reports `onSortChange`.                               |
| `selectable?`          | `boolean`                                                          | `false`        | Adds a checkbox column and a header checkbox that selects every row of the current page.                                         |
| `selectedKeys?`        | `(string \| number)[]`                                             | -              | Keys of the selected rows. Makes the selection controlled.                                                                       |
| `defaultSelectedKeys?` | `(string \| number)[]`                                             | `[]`           | Keys selected initially when the selection is uncontrolled.                                                                      |
| `onSelectionChange?`   | `(keys: (string \| number)[], rows: T[]) => void`                  | -              | Called with the keys and the rows of the new selection.                                                                          |
| `onRowPress?`          | `(row: T, index: number) => void`                                  | -              | Called when a row is pressed. Rows become pressable (`accessibilityRole="button"`) when it is provided.                          |
| `pageSize?`            | `number`                                                           | -              | Number of rows per page. Providing it adds the pagination footer.                                                                |
| `page?`                | `number`                                                           | -              | Current page, starting at `1`. Makes the page controlled. Out of range values are clamped.                                       |
| `defaultPage?`         | `number`                                                           | `1`            | Page shown initially when the page is uncontrolled.                                                                              |
| `onPageChange?`        | `(page: number) => void`                                           | -              | Called when the user picks another page.                                                                                         |
| `rangeLabel?`          | `(range: { start: number; end: number; total: number }) => string` | `1–5 of 12`    | Text of the range shown in the footer.                                                                                           |
| `emptyText?`           | `ReactNode`                                                        | `'No data'`    | Content shown when there are no rows.                                                                                            |
| `dense?`               | `boolean`                                                          | `false`        | Smaller rows.                                                                                                                    |
| `style?`               | `StyleProp<ViewStyle>`                                             | -              | Styles of the table container.                                                                                                   |
| `sx?`                  | [Styles](/utils/base-styles)                                       | -              | Additional styles of the container using the base styles.                                                                        |
| `headerStyle?`         | `StyleProp<ViewStyle>`                                             | -              | Styles of the header row.                                                                                                        |
| `rowStyle?`            | `StyleProp<ViewStyle>`                                             | -              | Styles of every body row.                                                                                                        |
| `cellStyle?`           | `StyleProp<ViewStyle>`                                             | -              | Styles of every cell (headers included).                                                                                         |
| `cellTextStyle?`       | `StyleProp<TextStyle>`                                             | -              | Styles of the text of the body cells.                                                                                            |
| `testID?`              | `string`                                                           | `'data-table'` | `testID` of the container. See [Test IDs](#test-ids).                                                                            |
| `design?`              | `'material' \| 'ios'`                                              | `'material'`   | Visual language of the table. Takes precedence over the `ThemeProvider` `design`.                                                |

### DataTableColumn

| Property              | Type                                                   | Default   | Description                                                                                                                               |
| --------------------- | ------------------------------------------------------ | --------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `key`                 | `string`                                               | -         | Unique key of the column. It is the property of the row shown in the cells, unless `render` is provided.                                  |
| `title`               | `string`                                               | -         | Text of the column header.                                                                                                                |
| `align?`              | `'start' \| 'center' \| 'end'`                         | `'start'` | Alignment of the header and the cells. `start` and `end` follow the layout direction.                                                     |
| `width?`              | `number`                                               | -         | Fixed width. Columns without a width share the remaining space and are at least `120` wide.                                               |
| `sortable?`           | `boolean`                                              | `false`   | Makes the header pressable to sort by this column.                                                                                        |
| `sortComparator?`     | `(a: T, b: T) => number`                               | -         | Custom comparison. The default compares numbers, dates, booleans and text (numeric aware, case insensitive). Empty cells are always last. |
| `render?`             | `(value: unknown, row: T, index: number) => ReactNode` | -         | Custom cell content. Strings and numbers are rendered with the cell text style, other nodes as is.                                        |
| `accessibilityLabel?` | `string`                                               | -         | Accessibility label of the header, defaults to the title.                                                                                 |

## Design: Material vs iOS

| Aspect        | Material                                                | iOS                                                           |
| ------------- | ------------------------------------------------------- | ------------------------------------------------------------- |
| Container     | Surface with a `1` px theme gray border and `8` radius. | Elevated background with `14` radius and hairline separators. |
| Header        | Gray `100` background, `14` px semibold titles.         | Secondary background, `13` pt semibold secondary label.       |
| Sorted header | Theme primary color with an arrow.                      | System blue with an arrow.                                    |
| Rows          | `52` tall (`40` dense), hairline separators.            | `44` tall (`36` dense), hairline separators.                  |
| Selected row  | Theme primary `50` background.                          | Tertiary fill background.                                     |
| Checkbox      | Square with theme primary check.                        | Round with system blue check.                                 |

## Examples

### Selection

```tsx
const [selected, setSelected] = useState<(string | number)[]>([]);

<DataTable columns={columns} data={people} selectable selectedKeys={selected} onSelectionChange={keys => setSelected(keys)} />;
```

### Pagination

```tsx
<DataTable columns={columns} data={people} pageSize={10} onPageChange={page => console.log(page)} />
```

### Server side sorting

```tsx
const [sort, setSort] = useState<DataTableSort | null>(null);
const { rows } = useRows(sort);

<DataTable columns={columns} data={rows} manualSorting sort={sort} onSortChange={next => setSort(next)} />;
```

### Custom cells

```tsx
const columns: DataTableColumn<Order>[] = [
  { key: 'id', title: 'Order', width: 90 },
  { key: 'total', title: 'Total', align: 'end', render: value => `$${Number(value).toFixed(2)}` },
  { key: 'status', title: 'Status', render: (_value, row) => <StatusChip status={row.status} /> },
];
```

## Test IDs

With the default `testID`: `data-table-header` (header row), `data-table-header-<column key>`, `data-table-sort-<column key>` (sort arrow), `data-table-row-<row key>`, `data-table-cell-<row key>-<column key>`, `data-table-select-all`, `data-table-select-<row key>`, `data-table-empty`, `data-table-footer`, `data-table-range` and `data-table-pagination`.

## Notes

- The table has `role="grid"`. Sortable headers are buttons that announce their state ("Name, sorted ascending"), plain headers have the `header` role, the selection checkboxes have `accessibilityRole="checkbox"` with `checked` (`'mixed'` for the header when only some rows are selected). Consumer accessibility props win.
- The table scrolls horizontally when the columns are wider than the container, the header scrolls with the rows.
- Alignment and padding use start and end edges, so the table mirrors in right-to-left languages.
- The pagination footer shows the range and reuses [Pagination](/components/pagination) for the page buttons, which are hidden when there is a single page. The header checkbox only selects the rows of the current page, selected rows on other pages are kept.
- Rows are not virtualized, use pagination or a `FlatList` for thousands of rows.
- `DataTable` has no animation.
