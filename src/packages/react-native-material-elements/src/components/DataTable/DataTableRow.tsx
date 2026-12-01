import React from 'react';
import { Pressable, StyleProp, Text, TextStyle, View, ViewStyle } from 'react-native';
import { IOS_PRESSED_OPACITY, IOSColors } from '../../libraries';
import { Theme } from '../../libraries/types';
import { DataTableCheckbox } from './DataTableCheckbox';
import { DataTableStyleArgs, getCellTextStyles, getColumnStyles, getRowStyles, styles } from './DataTable.styles';
import { DataTableColumn, DataTableKey } from './DataTable.types';
import { DataTableEntry, getCellValue, isPrimitive } from './DataTable.utils';

interface DataTableCellProps<T extends object> {
  column: DataTableColumn<T>;
  entry: DataTableEntry<T>;
  testID: string;
  styleArgs: DataTableStyleArgs;
  cellStyle?: StyleProp<ViewStyle>;
  cellTextStyle?: StyleProp<TextStyle>;
}

const DataTableCellBase = <T extends object>({
  column,
  entry,
  testID,
  styleArgs,
  cellStyle,
  cellTextStyle,
}: DataTableCellProps<T>) => {
  const value = getCellValue(entry.row, column.key);
  const content = column.render ? column.render(value, entry.row, entry.sourceIndex) : value;

  return (
    <View testID={`${testID}-cell-${entry.key}-${column.key}`} style={[...getColumnStyles(column), cellStyle]}>
      {isPrimitive(content) ? (
        <Text style={[getCellTextStyles(styleArgs), cellTextStyle]}>{String(content)}</Text>
      ) : (
        (content as React.ReactNode)
      )}
    </View>
  );
};

const DataTableCell = React.memo(DataTableCellBase) as typeof DataTableCellBase;

interface DataTableRowProps<T extends object> {
  entry: DataTableEntry<T>;
  rowNumber: number;
  last: boolean;
  selected: boolean;
  selectable: boolean;
  dense: boolean;
  columns: DataTableColumn<T>[];
  testID: string;
  styleArgs: DataTableStyleArgs;
  colors: Theme;
  iosColors: IOSColors;
  rowStyle?: StyleProp<ViewStyle>;
  cellStyle?: StyleProp<ViewStyle>;
  cellTextStyle?: StyleProp<TextStyle>;
  onRowPress?: (row: T, index: number) => void;
  onToggleRow: (key: DataTableKey) => void;
}

const DataTableRowBase = <T extends object>({
  entry,
  rowNumber,
  last,
  selected,
  selectable,
  dense,
  columns,
  testID,
  styleArgs,
  colors,
  iosColors,
  rowStyle,
  cellStyle,
  cellTextStyle,
  onRowPress,
  onToggleRow,
}: DataTableRowProps<T>) => {
  const { isIOS } = styleArgs;
  const rowStyles = [styles.row, getRowStyles({ ...styleArgs, dense, selected, last }), rowStyle];
  const children = (
    <>
      {selectable && (
        <View style={styles.selectionCell}>
          <DataTableCheckbox
            testID={`${testID}-select-${entry.key}`}
            accessibilityLabel={`Select row ${rowNumber}`}
            checked={selected}
            isIOS={isIOS}
            colors={colors}
            iosColors={iosColors}
            onPress={() => onToggleRow(entry.key)}
          />
        </View>
      )}
      {columns.map(column => (
        <DataTableCell
          key={column.key}
          column={column}
          entry={entry}
          testID={testID}
          styleArgs={styleArgs}
          cellStyle={cellStyle}
          cellTextStyle={cellTextStyle}
        />
      ))}
    </>
  );

  if (onRowPress) {
    return (
      <Pressable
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
    <View testID={`${testID}-row-${entry.key}`} style={rowStyles}>
      {children}
    </View>
  );
};

export const DataTableRow = React.memo(DataTableRowBase) as typeof DataTableRowBase;
