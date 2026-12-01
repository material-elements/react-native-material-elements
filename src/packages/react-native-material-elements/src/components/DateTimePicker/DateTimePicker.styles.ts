import { StyleSheet, TextStyle } from 'react-native';
import { IOSColors, iosFont, iosFontFamily, iosRadius } from '../../libraries';
import { Theme } from '../../libraries/types';

export interface PickerPalette {
  surface: string;
  text: string;
  secondaryText: string;
  accent: string;
  onAccent: string;
  outline: string;
  /** Background of the selected row of a wheel and of the selected input */
  selection: string;
  /** Text color of the selection (month/year grids, AM/PM) */
  onSelection: string;
  fontFamily: TextStyle['fontFamily'];
}

export const getPickerPalette = (isIOS: boolean, colors: Theme, iosColors: IOSColors): PickerPalette =>
  isIOS
    ? {
        surface: iosColors.elevatedBackground,
        text: iosColors.label,
        secondaryText: iosColors.secondaryLabel,
        accent: iosColors.blue,
        onAccent: iosColors.white,
        outline: iosColors.separator,
        selection: iosColors.tertiaryFill,
        onSelection: iosColors.blue,
        fontFamily: iosFontFamily,
      }
    : {
        surface: colors.gray[50],
        text: colors.gray[900],
        secondaryText: colors.gray[700],
        accent: colors.primary[500],
        onAccent: '#FFFFFF',
        outline: colors.gray[400],
        selection: colors.primary[100],
        onSelection: colors.primary[900],
        fontFamily: undefined,
      };

export const DAY_SIZE = 36;
export const ROW_HEIGHT = 40;

export const datePickerStyles = StyleSheet.create({
  todayDay: { borderWidth: 1 },
  selectedText: { fontWeight: '600' },
  container: { padding: 12 },
  materialContainer: { borderRadius: 16, paddingHorizontal: 12, paddingBottom: 8, paddingTop: 0 },
  iosContainer: { borderRadius: iosRadius.lg, padding: 14 },
  header: { paddingHorizontal: 12, paddingTop: 16, paddingBottom: 12, borderBottomWidth: StyleSheet.hairlineWidth },
  headerTitle: { fontSize: 12, fontWeight: '500', letterSpacing: 0.5 },
  headerDate: { fontSize: 28, lineHeight: 36, marginTop: 4 },
  nav: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', minHeight: 48 },
  navTitle: { flexDirection: 'row', alignItems: 'center', paddingVertical: 8, paddingHorizontal: 4 },
  navTitleText: { fontSize: 14, fontWeight: '600' },
  iosNavTitleText: { fontSize: iosFont.headline, fontWeight: '600' },
  navArrows: { flexDirection: 'row', alignItems: 'center' },
  navArrow: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  navArrowText: { fontSize: 26, lineHeight: 30 },
  chevron: { fontSize: 12, marginStart: 6 },
  weekRow: { flexDirection: 'row' },
  weekday: { flex: 1, textAlign: 'center', fontSize: 12, fontWeight: '500', paddingVertical: 8 },
  weekRowDays: { flexDirection: 'row', height: ROW_HEIGHT, alignItems: 'center' },
  dayCell: { flex: 1, alignItems: 'center', justifyContent: 'center', height: ROW_HEIGHT },
  day: { width: DAY_SIZE, height: DAY_SIZE, borderRadius: DAY_SIZE / 2, alignItems: 'center', justifyContent: 'center' },
  dayText: { fontSize: 14 },
  iosDayText: { fontSize: 18 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', paddingVertical: 4 },
  gridCell: { width: `${100 / 3}%`, height: 48, alignItems: 'center', justifyContent: 'center' },
  gridItem: { minWidth: 72, height: 36, paddingHorizontal: 12, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  wheels: { flexDirection: 'row', alignItems: 'center' },
});

type ContainerStyleSet = typeof datePickerStyles | typeof timePickerStyles;

export const getPickerContainerStyles = ({
  isIOS,
  surface,
  disabledStyle,
  base = datePickerStyles,
}: {
  isIOS: boolean;
  surface: string;
  disabledStyle: false | { opacity: number };
  base?: ContainerStyleSet;
}) => [base.container, isIOS ? base.iosContainer : base.materialContainer, { backgroundColor: surface }, disabledStyle];

export const modalStyles = StyleSheet.create({
  confirmText: { fontWeight: '600' },
  root: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  card: { width: '100%', maxWidth: 360, overflow: 'hidden' },
  materialCard: { borderRadius: 28 },
  iosCard: { borderRadius: iosRadius.lg },
  bare: { backgroundColor: 'transparent', borderRadius: 0 },
  actions: { flexDirection: 'row', justifyContent: 'flex-end', paddingHorizontal: 12, paddingBottom: 12, paddingTop: 4 },
  iosActions: { justifyContent: 'space-between', borderTopWidth: StyleSheet.hairlineWidth, paddingTop: 0, paddingBottom: 0 },
  action: { minHeight: 40, paddingHorizontal: 12, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  iosAction: { minHeight: 48, paddingHorizontal: 20, borderRadius: 0 },
  actionText: { fontSize: 14, fontWeight: '500' },
  iosActionText: { fontSize: iosFont.body },
});

export const timePickerStyles = StyleSheet.create({
  container: { padding: 20 },
  materialContainer: { borderRadius: 16 },
  iosContainer: { borderRadius: iosRadius.lg, paddingVertical: 8, paddingHorizontal: 12 },
  title: { fontSize: 12, fontWeight: '500', letterSpacing: 0.5, marginBottom: 20 },
  inputsRow: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'center' },
  inputBlock: { alignItems: 'center' },
  input: {
    width: 96,
    height: 80,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: 'transparent',
    textAlign: 'center',
    fontSize: 48,
    paddingVertical: 0,
  },
  inputLabel: { fontSize: 12, marginTop: 4 },
  colon: { width: 24, textAlign: 'center', fontSize: 48, lineHeight: 80 },
  period: { width: 52, height: 80, marginStart: 12, borderRadius: 8, borderWidth: 1, overflow: 'hidden' },
  periodOption: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  periodDivider: { height: 1 },
  periodText: { fontSize: 14, fontWeight: '600' },
  wheelRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  wheelText: { fontSize: 22 },
  wheelColon: { fontSize: 22, fontWeight: '600', marginHorizontal: 2 },
});
