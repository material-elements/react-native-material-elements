import { Platform, StatusBar, StyleSheet, TextStyle, ViewStyle } from 'react-native';
import { getIOSShadow, IOSColors, iosFont, iosFontFamily } from '../../libraries/themes/design';
import { Theme } from '../../libraries/themes/theme';
import { ToastPosition, ToastType } from './Toast.types';

export const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: 0,
    right: 0,
    alignItems: 'center',
    paddingHorizontal: 16,
    zIndex: 9999,
    elevation: 1000,
  },
  toast: {
    flexDirection: 'row',
    alignItems: 'center',
    maxWidth: '100%',
    minHeight: 48,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  textWrapper: { flexShrink: 1 },
  icon: { width: 22, height: 22, borderRadius: 11, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  glyph: { fontSize: 13, fontWeight: '700', lineHeight: 16, textAlign: 'center' },
  materialToast: { borderRadius: 8, elevation: 6, minWidth: 220 },
  iosToast: { borderRadius: 22, borderWidth: StyleSheet.hairlineWidth },
});

export const TOAST_GLYPHS: Record<ToastType, string> = { info: 'i', success: '✓', warning: '!', error: '✕' };

/** Distance of the toast to the screen edge, it leaves room for the status bar / notch at the top. */
export const getToastOffset = (position: ToastPosition, extraSpace: number): ViewStyle => {
  if (position === 'bottom') {
    return { bottom: 32 + extraSpace };
  }
  return { top: (Platform.OS === 'ios' ? 54 : (StatusBar.currentHeight ?? 24) + 8) + extraSpace };
};

/** Appends an alpha channel to a `#RRGGBB` color. */
const withAlpha = (color: string, alpha: string) => (/^#[0-9a-f]{6}$/i.test(color) ? `${color}${alpha}` : color);

export const materialToastStyle = (colors: Theme): ViewStyle => ({
  backgroundColor: colors.gray[900],
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 3 },
  shadowOpacity: 0.25,
  shadowRadius: 6,
});

export const materialTitleStyle = (colors: Theme): TextStyle => ({ color: colors.gray[50], fontSize: 14, fontWeight: '600' });

export const materialMessageStyle = (colors: Theme): TextStyle => ({ color: colors.gray[50], fontSize: 14 });

export const iosToastStyle = (colors: IOSColors): ViewStyle => ({
  backgroundColor: withAlpha(colors.elevatedBackground, 'EB'),
  borderColor: colors.separator,
  ...getIOSShadow('lg'),
});

export const iosTitleStyle = (colors: IOSColors): TextStyle => ({
  color: colors.label,
  fontSize: iosFont.subhead,
  fontWeight: '600',
  ...(iosFontFamily && { fontFamily: iosFontFamily }),
});

export const iosMessageStyle = (colors: IOSColors, hasTitle: boolean): TextStyle => ({
  color: hasTitle ? colors.secondaryLabel : colors.label,
  fontSize: hasTitle ? iosFont.footnote : iosFont.subhead,
  ...(iosFontFamily && { fontFamily: iosFontFamily }),
});

export const iosAccent = (type: ToastType, colors: IOSColors): string =>
  ({ info: colors.blue, success: colors.green, warning: colors.orange, error: colors.red }[type]);

export const materialAccent = (type: ToastType, colors: Theme): string =>
  ({ info: colors.lightBlue[500], success: colors.green[500], warning: colors.yellow[500], error: colors.red[500] }[type]);
