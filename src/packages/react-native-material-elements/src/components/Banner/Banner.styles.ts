import { StyleSheet, TextStyle, ViewStyle } from 'react-native';
import { IOSColors, iosFont, iosFontFamily, iosRadius } from '../../libraries';
import { Theme } from '../../libraries/types';
import { BannerType } from './Banner.types';

export const BANNER_GLYPHS: Record<BannerType, string> = { info: 'i', success: '✓', warning: '!', error: '✕' };

const materialColorKeys = { info: 'lightBlue', success: 'green', warning: 'orange', error: 'red' } as const;

export const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'flex-start' },
  content: { flex: 1 },
  iconContainer: {
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  iconGlyph: { color: '#FFFFFF', fontSize: 13, fontWeight: '700', lineHeight: 16 },
  customIcon: { marginRight: 12 },
  close: { marginLeft: 8, alignItems: 'center', justifyContent: 'center' },
  actions: { flexDirection: 'row', flexWrap: 'wrap' },
  action: { alignItems: 'center', justifyContent: 'center' },
  title: { fontWeight: '600' },
});

export interface BannerPalette {
  container: ViewStyle;
  accent: string;
  title: TextStyle;
  message: TextStyle;
  action: TextStyle;
  actionButton: ViewStyle;
  actions: ViewStyle;
  close: ViewStyle;
  closeGlyph: TextStyle;
}

interface PaletteArgs {
  type: BannerType;
  isIOS: boolean;
  colors: Theme;
  iosColors: IOSColors;
}

export const getBannerPalette = ({ type, isIOS, colors, iosColors }: PaletteArgs): BannerPalette => {
  if (isIOS) {
    const tint = { info: iosColors.blue, success: iosColors.green, warning: iosColors.orange, error: iosColors.red }[type];
    return {
      accent: tint,
      container: { backgroundColor: `${tint}1F`, borderRadius: iosRadius.lg, paddingHorizontal: 14, paddingVertical: 12 },
      title: { color: iosColors.label, fontSize: iosFont.subhead, lineHeight: 20, fontFamily: iosFontFamily },
      message: { color: iosColors.secondaryLabel, fontSize: iosFont.footnote, lineHeight: 18, fontFamily: iosFontFamily },
      action: { color: iosColors.blue, fontSize: iosFont.subhead, fontWeight: '600', fontFamily: iosFontFamily },
      actionButton: { paddingVertical: 4, marginRight: 20 },
      actions: { marginTop: 8 },
      close: { width: 22, height: 22, borderRadius: 11, backgroundColor: iosColors.secondaryFill },
      closeGlyph: { color: iosColors.secondaryLabel, fontSize: 10, fontWeight: '700' },
    };
  }

  const shades = colors[materialColorKeys[type]];
  return {
    accent: shades[600],
    container: {
      backgroundColor: shades[50],
      borderBottomWidth: StyleSheet.hairlineWidth * 2,
      borderBottomColor: shades[200],
      paddingHorizontal: 16,
      paddingTop: 14,
      paddingBottom: 8,
    },
    title: { color: colors.gray[900], fontSize: 16, lineHeight: 24, fontWeight: '500' },
    message: { color: colors.gray[700], fontSize: 14, lineHeight: 20 },
    action: { color: shades[700], fontSize: 14, fontWeight: '500' },
    actionButton: { minHeight: 40, paddingHorizontal: 12, borderRadius: 20, marginLeft: 8 },
    actions: { justifyContent: 'flex-end', marginTop: 8 },
    close: { width: 24, height: 24, borderRadius: 12 },
    closeGlyph: { color: colors.gray[700], fontSize: 14, fontWeight: '600' },
  };
};
