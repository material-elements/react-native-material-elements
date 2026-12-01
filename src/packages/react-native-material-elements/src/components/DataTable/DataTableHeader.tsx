import React from 'react';
import { Pressable, StyleProp, Text, View, ViewStyle } from 'react-native';
import { IOS_PRESSED_OPACITY, IOSColors } from '../../libraries';
import { Theme } from '../../libraries/types';
import { DataTableCheckbox } from './DataTableCheckbox';
import {
  DataTableStyleArgs,
  getColumnStyles,
  getHeaderRowStyles,
  getHeaderTextStyles,
  getSortHeaderAlignment,
  styles,
} from './DataTable.styles';
import { DataTableColumn, DataTableSortDirection } from './DataTable.types';

const SORT_GLYPHS = { asc: '▲', desc: '▼', none: '↕' } as const;
const SORT_LABELS = { asc: 'sorted ascending', desc: 'sorted descending' } as const;

interface DataTableHeaderCellProps<T extends object> {
  column: DataTableColumn<T>;
  sorted?: DataTableSortDirection;
  testID: string;
  styleArgs: DataTableStyleArgs;
  cellStyle?: StyleProp<ViewStyle>;
  onSortPress: (column: DataTableColumn<T>) => void;
}

const DataTableHeaderCellBase = <T extends object>({
  column,
  sorted,
  testID,
  styleArgs,
  cellStyle,
  onSortPress,
}: DataTableHeaderCellProps<T>) => {
  const title = column.accessibilityLabel ?? column.title;
  const textStyle = getHeaderTextStyles({ ...styleArgs, sorted: !!sorted });
  const titleNode = (
    <Text numberOfLines={1} style={textStyle}>
      {column.title}
    </Text>
  );

  if (!column.sortable) {
    return (
      <View testID={`${testID}-header-${column.key}`} accessibilityRole="header" style={[...getColumnStyles(column), cellStyle]}>
        {titleNode}
      </View>
    );
  }

  return (
    <Pressable
      testID={`${testID}-header-${column.key}`}
      accessibilityRole="button"
      accessibilityLabel={sorted ? `${title}, ${SORT_LABELS[sorted]}` : title}
      accessibilityState={{ selected: !!sorted }}
      onPress={() => onSortPress(column)}
      style={({ pressed }) => [
        ...getColumnStyles(column),
        cellStyle,
        styleArgs.isIOS && pressed && { opacity: IOS_PRESSED_OPACITY },
      ]}>
      <View style={[styles.sortHeader, getSortHeaderAlignment(column.align ?? 'start')]}>
        {titleNode}
        <Text
          testID={`${testID}-sort-${column.key}`}
          accessible={false}
          importantForAccessibility="no"
          style={[textStyle, !sorted && styles.unsortedGlyph]}>
          {SORT_GLYPHS[sorted ?? 'none']}
        </Text>
      </View>
    </Pressable>
  );
};

const DataTableHeaderCell = React.memo(DataTableHeaderCellBase) as typeof DataTableHeaderCellBase;

interface DataTableHeaderProps<T extends object> {
  columns: DataTableColumn<T>[];
  sort: { key: string; direction: DataTableSortDirection } | null;
  testID: string;
  selectable: boolean;
  headerChecked: boolean | 'mixed';
  hasVisibleRows: boolean;
  styleArgs: DataTableStyleArgs;
  colors: Theme;
  iosColors: IOSColors;
  headerStyle?: StyleProp<ViewStyle>;
  cellStyle?: StyleProp<ViewStyle>;
  onSortPress: (column: DataTableColumn<T>) => void;
  onToggleAll: () => void;
}

export const DataTableHeader = <T extends object>({
  columns,
  sort,
  testID,
  selectable,
  headerChecked,
  hasVisibleRows,
  styleArgs,
  colors,
  iosColors,
  headerStyle,
  cellStyle,
  onSortPress,
  onToggleAll,
}: DataTableHeaderProps<T>) => (
  <View testID={`${testID}-header`} style={[styles.row, getHeaderRowStyles(styleArgs), headerStyle]}>
    {selectable && (
      <View style={styles.selectionCell}>
        <DataTableCheckbox
          testID={`${testID}-select-all`}
          accessibilityLabel="Select all rows"
          checked={headerChecked}
          disabled={!hasVisibleRows}
          isIOS={styleArgs.isIOS}
          colors={colors}
          iosColors={iosColors}
          onPress={onToggleAll}
        />
      </View>
    )}
    {columns.map(column => (
      <DataTableHeaderCell
        key={column.key}
        column={column}
        sorted={sort?.key === column.key ? sort.direction : undefined}
        testID={testID}
        styleArgs={styleArgs}
        cellStyle={cellStyle}
        onSortPress={onSortPress}
      />
    ))}
  </View>
);
