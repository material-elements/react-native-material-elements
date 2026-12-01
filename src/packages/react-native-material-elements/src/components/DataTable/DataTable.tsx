import React, { useMemo } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { useDesign, useIOSColors, useThemeColorsSelector } from '../../libraries';
import { generateElementStyles } from '../../utils';
import { DataTableFooter } from './DataTableFooter';
import { DataTableHeader } from './DataTableHeader';
import { DataTableRow } from './DataTableRow';
import { getContainerStyles, getSecondaryTextStyles, styles } from './DataTable.styles';
import { DataTableProps } from './DataTable.types';
import { getRange, isPrimitive, omitStateProps } from './DataTable.utils';
import { useDataTable } from './useDataTable';

const DataTableInner = <T extends object>(props: DataTableProps<T>, ref: React.ForwardedRef<View>) => {
  const {
    columns,
    selectable = false,
    onRowPress,
    pageSize,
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
    ...rest
  } = props;
  const viewProps = omitStateProps(rest);
  const colors = useThemeColorsSelector();
  const iosColors = useIOSColors();
  const isIOS = useDesign(design) === 'ios';
  const styleArgs = useMemo(() => ({ colors, iosColors, isIOS }), [colors, iosColors, isIOS]);
  const table = useDataTable(props);
  const { visibleEntries, selectedKeys, page, total } = table;
  const rowOffset = pageSize ? (page - 1) * pageSize : 0;

  return (
    <View
      role={viewProps.accessibilityRole ? undefined : 'grid'}
      {...viewProps}
      ref={ref}
      testID={testID}
      style={[styles.container, getContainerStyles(styleArgs), style, sx && generateElementStyles(sx)]}>
      <ScrollView horizontal showsHorizontalScrollIndicator contentContainerStyle={styles.scrollContent}>
        <View style={styles.table}>
          <DataTableHeader
            columns={columns}
            sort={table.sort}
            testID={testID}
            selectable={selectable}
            headerChecked={table.headerChecked}
            hasVisibleRows={visibleEntries.length > 0}
            styleArgs={styleArgs}
            colors={colors}
            iosColors={iosColors}
            headerStyle={headerStyle}
            cellStyle={cellStyle}
            onSortPress={table.handleSortPress}
            onToggleAll={table.toggleAll}
          />
          {visibleEntries.length === 0 ? (
            <View testID={`${testID}-empty`} accessibilityLiveRegion="polite" style={styles.empty}>
              {isPrimitive(emptyText) ? <Text style={getSecondaryTextStyles(styleArgs)}>{String(emptyText)}</Text> : emptyText}
            </View>
          ) : (
            visibleEntries.map((entry, position) => (
              <DataTableRow
                key={entry.key}
                entry={entry}
                rowNumber={rowOffset + position + 1}
                last={position === visibleEntries.length - 1}
                selected={selectedKeys.includes(entry.key)}
                selectable={selectable}
                dense={dense}
                columns={columns}
                testID={testID}
                styleArgs={styleArgs}
                colors={colors}
                iosColors={iosColors}
                rowStyle={rowStyle}
                cellStyle={cellStyle}
                cellTextStyle={cellTextStyle}
                onRowPress={onRowPress}
                onToggleRow={table.toggleRow}
              />
            ))
          )}
        </View>
      </ScrollView>
      {!!pageSize && total > 0 && (
        <DataTableFooter
          testID={testID}
          range={getRange(total, pageSize, page, visibleEntries.length)}
          pageCount={table.pageCount}
          page={page}
          design={design}
          styleArgs={styleArgs}
          rangeLabel={rangeLabel}
          onPageChange={table.handlePageChange}
        />
      )}
    </View>
  );
};

const DataTableBase = React.forwardRef(DataTableInner);
DataTableBase.displayName = 'DataTable';

export const DataTable = DataTableBase as <T extends object>(
  props: DataTableProps<T> & { ref?: React.Ref<View> },
) => React.ReactElement | null;
