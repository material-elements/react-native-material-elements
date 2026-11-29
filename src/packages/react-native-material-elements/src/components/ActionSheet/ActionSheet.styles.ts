import { StyleSheet, TextStyle, ViewStyle } from 'react-native';
import { IOS_DISABLED_OPACITY, IOSColors, iosFont, iosFontFamily, iosRadius } from '../../libraries/themes/design';
import { Theme } from '../../libraries/themes/theme';

export const ACTION_SHEET_SCRIM = 'rgba(0,0,0,0.32)';
const IOS_ROW_HEIGHT = 57;
const MATERIAL_DISABLED_OPACITY = 0.38;

const iosFontStyle: TextStyle = iosFontFamily ? { fontFamily: iosFontFamily } : {};

export const styles = StyleSheet.create({
  root: { flex: 1, justifyContent: 'flex-end' },
  backdrop: { ...StyleSheet.absoluteFillObject },
  materialSheet: {
    width: '100%',
    maxWidth: 640,
    alignSelf: 'center',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    overflow: 'hidden',
    elevation: 2,
  },
  materialHandle: { width: 32, height: 4, borderRadius: 2, alignSelf: 'center', marginTop: 16, marginBottom: 8 },
  materialHeader: { paddingHorizontal: 24, paddingTop: 8, paddingBottom: 12 },
  iosWrapper: { paddingHorizontal: 8, paddingBottom: 8, width: '100%', maxWidth: 640, alignSelf: 'center' },
  iosGroup: { borderRadius: iosRadius.lg, overflow: 'hidden' },
  iosCancelGroup: { marginTop: 8 },
  iosHeader: { alignItems: 'center', paddingVertical: 14, paddingHorizontal: 16 },
  row: { flexDirection: 'row', alignItems: 'center' },
  materialRow: { minHeight: 56, paddingHorizontal: 24 },
  iosRow: { minHeight: IOS_ROW_HEIGHT, justifyContent: 'center', paddingHorizontal: 16 },
  materialIcon: { marginRight: 16 },
  iosIcon: { marginRight: 8 },
  centered: { textAlign: 'center' },
});

export const materialSheetStyle = (colors: Theme): ViewStyle => ({ backgroundColor: colors.gray[50] });

export const materialHandleStyle = (colors: Theme): ViewStyle => ({ backgroundColor: colors.gray[400] });

export const materialTitleStyle = (colors: Theme): TextStyle => ({ color: colors.gray[900], fontSize: 16, fontWeight: '500' });

export const materialMessageStyle = (colors: Theme): TextStyle => ({ color: colors.gray[600], fontSize: 14, marginTop: 4 });

export const materialRowStyle = (colors: Theme, pressed: boolean, disabled: boolean, separator: boolean): ViewStyle => ({
  ...(pressed && { backgroundColor: colors.gray[200] }),
  ...(disabled && { opacity: MATERIAL_DISABLED_OPACITY }),
  ...(separator && { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.gray[300] }),
});

export const materialLabelStyle = (colors: Theme, destructive: boolean): TextStyle => ({
  color: destructive ? colors.red[500] : colors.gray[900],
  fontSize: 16,
  flexShrink: 1,
});

export const iosGroupStyle = (colors: IOSColors): ViewStyle => ({ backgroundColor: colors.elevatedBackground });

export const iosHeaderStyle = (colors: IOSColors, separator: boolean): ViewStyle =>
  separator ? { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.separator } : {};

export const iosTitleStyle = (colors: IOSColors): TextStyle => ({
  ...iosFontStyle,
  color: colors.secondaryLabel,
  fontSize: iosFont.footnote,
  fontWeight: '600',
  textAlign: 'center',
});

export const iosMessageStyle = (colors: IOSColors, hasTitle: boolean): TextStyle => ({
  ...iosFontStyle,
  color: colors.secondaryLabel,
  fontSize: iosFont.footnote,
  textAlign: 'center',
  ...(hasTitle && { marginTop: 2 }),
});

export const iosRowStyle = (colors: IOSColors, pressed: boolean, disabled: boolean, separator: boolean): ViewStyle => ({
  ...(pressed && { backgroundColor: colors.tertiaryFill }),
  ...(disabled && { opacity: IOS_DISABLED_OPACITY }),
  ...(separator && { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.separator }),
});

export const iosLabelStyle = (colors: IOSColors, destructive: boolean, bold: boolean): TextStyle => ({
  ...iosFontStyle,
  color: destructive ? colors.red : colors.blue,
  fontSize: iosFont.title3,
  fontWeight: bold ? '600' : '400',
  textAlign: 'center',
  flexShrink: 1,
});
