import React, { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { IOS_PRESSED_OPACITY, useDesign, useIOSColors, useThemeColorsSelector } from '../../libraries';
import { generateElementStyles } from '../../utils';
import { Pagination } from '../Pagination';
import { DataTableCheckbox } from './DataTableCheckbox';
import {
  getCellAlignment,
  getCellTextStyles,
  getContainerStyles,
  getHeaderRowStyles,
  getHeaderTextStyles,
  getRowStyles,
  getSecondaryTextStyles,
  getSortHeaderAlignment,
  styles,
} from './DataTable.styles';
import { DataTableColumn, DataTableKey, DataTableProps, DataTableSort } from './DataTable.types';
import { DataTableEntry, defaultKey, getCellValue, getNextSort, sortEntries } from './DataTable.utils';

const SORT_GLYPHS = { asc: '▲', desc: '▼', none: '↕' } as const;
const SORT_LABELS = { asc: 'sorted ascending', desc: 'sorted descending' } as const;

const isPrimitive = (node: unknown): node is string | number | boolean =>
  typeof node === 'string' || typeof node === 'number' || typeof node === 'boolean';

const DataTableInner = <T extends object>(
  {
    columns,
    data,
    keyExtractor,
    sort: sortProp,
    defaultSort = null,
    onSortChange,
    manualSorting = false,
    selectable = false,
    selectedKeys: selectedKeysProp,
    defaultSelectedKeys,
    onSelectionChange,
    onRowPress,
    pageSize,
    page: pageProp,
    defaultPage = 1,
    onPageChange,
    rangeLabel,
    emptyText = 'No data',
    dense = false,
    style,
    sx,
    headerStyle,
    rowStyle,
    cellStyle,
    cellTextStyle,
    design,
    testID = 'data-table',
    ...props
  }: DataTableProps<T>,
  ref: React.ForwardedRef<View>,
) => {
  const colors = useThemeColorsSelector();
  const iosColors = useIOSColors();
  const isIOS = useDesign(design) === 'ios';
  const styleArgs = { colors, iosColors, isIOS };

  const [internalSort, setInternalSort] = useState<DataTableSort | null>(defaultSort);
  const [internalKeys, setInternalKeys] = useState<DataTableKey[]>(defaultSelectedKeys ?? []);
  const [internalPage, setInternalPage] = useState(defaultPage);

  const sort = sortProp !== undefined ? sortProp : internalSort;
  const selectedKeys = selectedKeysProp ?? internalKeys;

  const entries: DataTableEntry<T>[] = data.map((row, index) => ({
    row,
    sourceIndex: index,
    key: keyExtractor ? keyExtractor(row, index) : defaultKey(row, index),
  }));
  const sortedEntries = manualSorting ? entries : sortEntries(entries, sort, columns);

  const total = sortedEntries.length;
  const pageCount = pageSize && pageSize > 0 ? Math.max(1, Math.ceil(total / pageSize)) : 1;
  const page = Math.min(Math.max(pageProp ?? internalPage, 1), pageCount);
  const visibleEntries = pageSize && pageSize > 0 ? sortedEntries.slice((page - 1) * pageSize, page * pageSize) : sortedEntries;

  const visibleKeys = visibleEntries.map(entry => entry.key);
  const selectedVisibleCount = visibleKeys.filter(key => selectedKeys.includes(key)).length;
  const allSelected = visibleKeys.length > 0 && selectedVisibleCount === visibleKeys.length;
  const headerChecked = allSelected ? true : selectedVisibleCount > 0 ? 'mixed' : false;

  const handleSortPress = (column: DataTableColumn<T>) => {
    const next = getNextSort(sort, column.key);
    setInternalSort(next);
    onSortChange?.(next);
  };

  const commitSelection = (keys: DataTableKey[]) => {
    setInternalKeys(keys);
    onSelectionChange?.(
      keys,
      entries.filter(entry => keys.includes(entry.key)).map(entry => entry.row),
    );
  };

  const toggleRow = (key: DataTableKey) => {
    commitSelection(selectedKeys.includes(key) ? selectedKeys.filter(item => item !== key) : [...selectedKeys, key]);
  };

  const toggleAll = () => {
    commitSelection(
      allSelected
        ? selectedKeys.filter(key => !visibleKeys.includes(key))
        : [...selectedKeys, ...visibleKeys.filter(key => !selectedKeys.includes(key))],
    );
  };

  const handlePageChange = (nextPage: number) => {
    setInternalPage(nextPage);
    onPageChange?.(nextPage);
  };

  const columnStyle = (column: DataTableColumn<T>) => [
    styles.cell,
    column.width === undefined ? styles.cellFlex : { width: column.width },
    getCellAlignment(column.align ?? 'start'),
  ];

  const renderHeaderCell = (column: DataTableColumn<T>) => {
    const sorted = sort?.key === column.key ? sort.direction : undefined;
    const title = column.accessibilityLabel ?? column.title;
    const titleNode = (
      <Text numberOfLines={1} style={getHeaderTextStyles({ ...styleArgs, sorted: !!sorted })}>
        {column.title}
      </Text>
    );

    if (!column.sortable) {
      return (
        <View
          key={column.key}
          testID={`${testID}-header-${column.key}`}
          accessibilityRole="header"
          style={[...columnStyle(column), cellStyle]}>
          {titleNode}
        </View>
      );
    }

    return (
      <Pressable
        key={column.key}
        testID={`${testID}-header-${column.key}`}
        accessibilityRole="button"
        accessibilityLabel={sorted ? `${title}, ${SORT_LABELS[sorted]}` : title}
        accessibilityState={{ selected: !!sorted }}
        onPress={() => handleSortPress(column)}
        style={({ pressed }) => [...columnStyle(column), cellStyle, isIOS && pressed && { opacity: IOS_PRESSED_OPACITY }]}>
        <View style={[styles.sortHeader, getSortHeaderAlignment(column.align ?? 'start')]}>
          {titleNode}
          <Text
            testID={`${testID}-sort-${column.key}`}
            accessible={false}
            importantForAccessibility="no"
            style={[getHeaderTextStyles({ ...styleArgs, sorted: !!sorted }), !sorted && styles.unsortedGlyph]}>
            {SORT_GLYPHS[sorted ?? 'none']}
          </Text>
        </View>
      </Pressable>
    );
  };

  const renderCell = (column: DataTableColumn<T>, entry: DataTableEntry<T>) => {
    const value = getCellValue(entry.row, column.key);
    const content = column.render ? column.render(value, entry.row, entry.sourceIndex) : value;

    return (
      <View key={column.key} testID={`${testID}-cell-${entry.key}-${column.key}`} style={[...columnStyle(column), cellStyle]}>
        {isPrimitive(content) ? (
          <Text style={[getCellTextStyles(styleArgs), cellTextStyle]}>{String(content)}</Text>
        ) : (
          (content as React.ReactNode)
        )}
      </View>
    );
  };

  const renderRow = (entry: DataTableEntry<T>, position: number) => {
    const selected = selectedKeys.includes(entry.key);
    const rowStyles = [
      styles.row,
      getRowStyles({ ...styleArgs, dense, selected, last: position === visibleEntries.length - 1 }),
      rowStyle,
    ];
    const children = (
      <>
        {selectable && (
          <View style={styles.selectionCell}>
            <DataTableCheckbox
              testID={`${testID}-select-${entry.key}`}
              accessibilityLabel={`Select row ${(pageSize ? (page - 1) * pageSize : 0) + position + 1}`}
              checked={selected}
              isIOS={isIOS}
              colors={colors}
              iosColors={iosColors}
              onPress={() => toggleRow(entry.key)}
            />
          </View>
        )}
        {columns.map(column => renderCell(column, entry))}
      </>
    );

    if (onRowPress) {
      return (
        <Pressable
          key={entry.key}
          testID={`${testID}-row-${entry.key}`}
          accessibilityRole="button"
          accessibilityState={{ selected }}
          onPress={() => onRowPress(entry.row, entry.sourceIndex)}
          style={({ pressed }) => [rowStyles, isIOS && pressed && { opacity: IOS_PRESSED_OPACITY }]}>
          {children}
        </Pressable>
      );
    }

    return (
      <View key={entry.key} testID={`${testID}-row-${entry.key}`} style={rowStyles}>
        {children}
      </View>
    );
  };

  const rangeStart = total === 0 || !pageSize ? 0 : (page - 1) * pageSize + 1;
  const rangeEnd = rangeStart === 0 ? 0 : rangeStart + visibleEntries.length - 1;
  const range = { start: rangeStart, end: rangeEnd, total };

  return (
    <View
      role={props.accessibilityRole ? undefined : 'grid'}
      {...props}
      ref={ref}
      testID={testID}
      style={[styles.container, getContainerStyles(styleArgs), style, sx && generateElementStyles(sx)]}>
      <ScrollView horizontal showsHorizontalScrollIndicator contentContainerStyle={styles.scrollContent}>
        <View style={styles.table}>
          <View testID={`${testID}-header`} style={[styles.row, getHeaderRowStyles(styleArgs), headerStyle]}>
            {selectable && (
              <View style={styles.selectionCell}>
                <DataTableCheckbox
                  testID={`${testID}-select-all`}
                  accessibilityLabel="Select all rows"
                  checked={headerChecked}
                  disabled={visibleKeys.length === 0}
                  isIOS={isIOS}
                  colors={colors}
                  iosColors={iosColors}
                  onPress={toggleAll}
                />
              </View>
            )}
            {columns.map(renderHeaderCell)}
          </View>
          {visibleEntries.length === 0 ? (
            <View testID={`${testID}-empty`} accessibilityLiveRegion="polite" style={styles.empty}>
              {isPrimitive(emptyText) ? <Text style={getSecondaryTextStyles(styleArgs)}>{String(emptyText)}</Text> : emptyText}
            </View>
          ) : (
            visibleEntries.map(renderRow)
          )}
        </View>
      </ScrollView>
      {!!pageSize && total > 0 && (
        <View testID={`${testID}-footer`} style={styles.footer}>
          <Text testID={`${testID}-range`} style={getSecondaryTextStyles(styleArgs)}>
            {rangeLabel ? rangeLabel(range) : `${range.start}–${range.end} of ${range.total}`}
          </Text>
          {pageCount > 1 && (
            <Pagination
              testID={`${testID}-pagination`}
              design={design}
              count={pageCount}
              activeCount={page}
              onPageChange={(_event, nextPage) => handlePageChange(nextPage)}
            />
          )}
        </View>
      )}
    </View>
  );
};

const DataTableBase = React.forwardRef(DataTableInner);
DataTableBase.displayName = 'DataTable';

export const DataTable = DataTableBase as <T extends object>(
  props: DataTableProps<T> & { ref?: React.Ref<View> },
) => React.ReactElement | null;
