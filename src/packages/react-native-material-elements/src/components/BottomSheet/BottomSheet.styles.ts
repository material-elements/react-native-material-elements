import { StyleSheet, TextStyle, ViewStyle } from 'react-native';
import { getIOSShadow, IOSColors, iosFont, iosFontFamily, iosRadius } from '../../libraries/themes/design';
import { Theme } from '../../libraries/themes/theme';

export const BOTTOM_SHEET_SCRIM = 'rgba(0,0,0,0.32)';

export const styles = StyleSheet.create({
  root: { flex: 1, justifyContent: 'flex-end' },
  wrapper: { width: '100%', maxWidth: 640, alignSelf: 'center' },
  sheet: { flex: 1, overflow: 'hidden' },
  content: { flex: 1 },
  materialSheet: { borderTopLeftRadius: 28, borderTopRightRadius: 28, elevation: 2 },
  materialHandle: { width: 32, height: 4, borderRadius: 2, alignSelf: 'center', marginTop: 16, marginBottom: 8 },
  materialTitle: { paddingHorizontal: 24, paddingTop: 8, paddingBottom: 12 },
  iosHandle: { width: 36, height: 5, borderRadius: 2.5, alignSelf: 'center', marginTop: 5, marginBottom: 8 },
  iosTitle: { paddingHorizontal: 16, paddingTop: 8, paddingBottom: 12, alignItems: 'center' },
});

export const materialSheetStyle = (colors: Theme): ViewStyle => ({ backgroundColor: colors.gray[50] });

export const materialHandleStyle = (colors: Theme): ViewStyle => ({ backgroundColor: colors.gray[400] });

export const materialTitleStyle = (colors: Theme): TextStyle => ({ color: colors.gray[900], fontSize: 22 });

export const iosSheetStyle = (colors: IOSColors): ViewStyle => ({
  backgroundColor: colors.elevatedBackground,
  borderTopLeftRadius: iosRadius.xl,
  borderTopRightRadius: iosRadius.xl,
  ...getIOSShadow('none'),
});

export const iosHandleStyle = (colors: IOSColors): ViewStyle => ({ backgroundColor: colors.gray3 });

export const iosTitleStyle = (colors: IOSColors): TextStyle => ({
  color: colors.label,
  fontSize: iosFont.headline,
  fontWeight: '600',
  textAlign: 'center',
  ...(iosFontFamily && { fontFamily: iosFontFamily }),
});
