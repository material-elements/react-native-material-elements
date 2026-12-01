import { StyleSheet, TextStyle, ViewStyle } from 'react-native';
import { IOSColors, iosFont, iosFontFamily, iosRadius } from '../../libraries';
import { Theme } from '../../libraries/types';
import { DataTableAlign, DataTableColumn } from './DataTable.types';

export const DEFAULT_COLUMN_MIN_WIDTH = 120;
export const SELECTION_COLUMN_WIDTH = 52;

export const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
  },
  scrollContent: {
    minWidth: '100%',
  },
  table: {
    flexGrow: 1,
  },
  unsortedGlyph: {
    opacity: 0.4,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'stretch',
  },
  cell: {
    justifyContent: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  cellFlex: {
    flex: 1,
    minWidth: DEFAULT_COLUMN_MIN_WIDTH,
  },
  selectionCell: {
    width: SELECTION_COLUMN_WIDTH,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sortHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  empty: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 32,
    paddingHorizontal: 16,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  checkbox: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxGlyph: {
    fontSize: 13,
    fontWeight: '700',
    includeFontPadding: false,
  },
});

export type DataTableStyleArgs = { colors: Theme; iosColors: IOSColors; isIOS: boolean };

export const CHECKBOX_SIZE = 20;

export const getContainerStyles = ({ colors, iosColors, isIOS }: DataTableStyleArgs): ViewStyle =>
  isIOS
    ? { backgroundColor: iosColors.elevatedBackground, borderRadius: iosRadius.lg }
    : { backgroundColor: colors.white[50], borderRadius: 8, borderWidth: 1, borderColor: colors.gray[300] };

export const getHeaderRowStyles = ({ colors, iosColors, isIOS }: DataTableStyleArgs): ViewStyle => ({
  minHeight: isIOS ? 44 : 48,
  backgroundColor: isIOS ? iosColors.secondaryBackground : colors.gray[100],
  borderBottomWidth: StyleSheet.hairlineWidth,
  borderBottomColor: isIOS ? iosColors.separator : colors.gray[300],
});

export const getRowStyles = ({
  colors,
  iosColors,
  isIOS,
  dense,
  selected,
  last,
}: DataTableStyleArgs & { dense: boolean; selected: boolean; last: boolean }): ViewStyle => ({
  minHeight: isIOS ? (dense ? 36 : 44) : dense ? 40 : 52,
  ...(selected && { backgroundColor: isIOS ? iosColors.tertiaryFill : colors.primary[50] }),
  ...(!last && {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: isIOS ? iosColors.separator : colors.gray[200],
  }),
});

const ALIGNMENTS = { start: 'flex-start', center: 'center', end: 'flex-end' } as const;

export const getCellAlignment = (align: DataTableAlign): ViewStyle => ({
  alignItems: ALIGNMENTS[align] ?? 'flex-start',
});

export const getSortHeaderAlignment = (align: DataTableAlign): ViewStyle => ({
  justifyContent: ALIGNMENTS[align] ?? 'flex-start',
});

export const getColumnStyles = <T>(column: DataTableColumn<T>) => [
  styles.cell,
  column.width === undefined ? styles.cellFlex : { width: column.width },
  getCellAlignment(column.align ?? 'start'),
];

export const getHeaderTextStyles = ({ colors, iosColors, isIOS, sorted }: DataTableStyleArgs & { sorted: boolean }): TextStyle =>
  isIOS
    ? {
        color: sorted ? iosColors.blue : iosColors.secondaryLabel,
        fontSize: iosFont.footnote,
        fontWeight: '600',
        fontFamily: iosFontFamily,
      }
    : { color: sorted ? colors.primary[600] : colors.gray[800], fontSize: 14, fontWeight: '600' };

export const getCellTextStyles = ({ colors, iosColors, isIOS }: DataTableStyleArgs): TextStyle =>
  isIOS
    ? { color: iosColors.label, fontSize: iosFont.subhead, fontFamily: iosFontFamily }
    : { color: colors.gray[900], fontSize: 14 };

export const getSecondaryTextStyles = ({ colors, iosColors, isIOS }: DataTableStyleArgs): TextStyle =>
  isIOS
    ? { color: iosColors.secondaryLabel, fontSize: iosFont.footnote, fontFamily: iosFontFamily }
    : { color: colors.gray[600], fontSize: 13 };

export const getCheckboxColors = ({ colors, iosColors, isIOS }: DataTableStyleArgs) =>
  isIOS
    ? { active: iosColors.blue, border: iosColors.gray2, glyph: iosColors.white }
    : { active: colors.primary[500], border: colors.gray[600], glyph: '#FFFFFF' };

export const getCheckboxBoxStyles = ({
  isIOS,
  filled,
  palette,
}: {
  isIOS: boolean;
  filled: boolean;
  palette: ReturnType<typeof getCheckboxColors>;
}): ViewStyle => ({
  width: CHECKBOX_SIZE,
  height: CHECKBOX_SIZE,
  borderRadius: isIOS ? CHECKBOX_SIZE / 2 : 3,
  borderWidth: 2,
  borderColor: filled ? palette.active : palette.border,
  backgroundColor: filled ? palette.active : 'transparent',
});
