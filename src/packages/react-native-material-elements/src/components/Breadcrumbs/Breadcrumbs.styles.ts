import { StyleSheet, TextStyle, ViewStyle } from 'react-native';
import { IOSColors, iosFont, iosFontFamily } from '../../libraries';
import { Theme } from '../../libraries/types';

export const styles = StyleSheet.create({
  content: { flexDirection: 'row', alignItems: 'center', flexGrow: 1 },
  item: { flexDirection: 'row', alignItems: 'center' },
  icon: { marginEnd: 4 },
});

interface PaletteArgs {
  isIOS: boolean;
  colors: Theme;
  iosColors: IOSColors;
}

export const getBreadcrumbsPalette = ({ isIOS, colors, iosColors }: PaletteArgs) => {
  if (isIOS) {
    return {
      item: { paddingVertical: 6, paddingHorizontal: 2 } as ViewStyle,
      link: { color: iosColors.blue, fontSize: iosFont.body, fontFamily: iosFontFamily } as TextStyle,
      current: { color: iosColors.label, fontSize: iosFont.body, fontWeight: '600', fontFamily: iosFontFamily } as TextStyle,
      separator: { color: iosColors.gray3, fontSize: 22, lineHeight: 24, marginHorizontal: 6, fontWeight: '300' } as TextStyle,
      pressed: { opacity: 0.3 } as ViewStyle,
    };
  }

  return {
    item: { paddingVertical: 6, paddingHorizontal: 6, borderRadius: 8 } as ViewStyle,
    link: { color: colors.primary[600], fontSize: 14, fontWeight: '500' } as TextStyle,
    current: { color: colors.gray[900], fontSize: 14, fontWeight: '600' } as TextStyle,
    separator: { color: colors.gray[500], fontSize: 14, marginHorizontal: 4 } as TextStyle,
    pressed: { backgroundColor: colors.gray[200] } as ViewStyle,
  };
};

export type BreadcrumbsPalette = ReturnType<typeof getBreadcrumbsPalette>;
