import React from 'react';
import { Text, View } from 'react-native';
import { Design } from '../../libraries';
import { Pagination } from '../Pagination';
import { DataTableStyleArgs, getSecondaryTextStyles, styles } from './DataTable.styles';
import { DataTableProps } from './DataTable.types';

interface DataTableFooterProps {
  testID: string;
  range: { start: number; end: number; total: number };
  pageCount: number;
  page: number;
  design?: Design;
  styleArgs: DataTableStyleArgs;
  rangeLabel?: DataTableProps<object>['rangeLabel'];
  onPageChange: (page: number) => void;
}

export const DataTableFooter = ({
  testID,
  range,
  pageCount,
  page,
  design,
  styleArgs,
  rangeLabel,
  onPageChange,
}: DataTableFooterProps) => (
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
        onPageChange={(_event, nextPage) => onPageChange(nextPage)}
      />
    )}
  </View>
);
