import { StyleSheet, TextStyle, ViewStyle } from 'react-native';
import { IOS_DISABLED_OPACITY, IOSColors, iosFont, iosFontFamily, iosRadius } from '../../libraries';
import { Theme } from '../../libraries/types';

type StyleArgs = { colors: Theme; iosColors: IOSColors; isIOS: boolean };

export const IOS_FIELD_HEIGHT = 36;
export const MATERIAL_FIELD_HEIGHT = 48;

export const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  field: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  iosField: {
    height: IOS_FIELD_HEIGHT,
    borderRadius: iosRadius.md,
    paddingHorizontal: 8,
  },
  materialField: {
    height: MATERIAL_FIELD_HEIGHT,
    borderRadius: MATERIAL_FIELD_HEIGHT / 2,
    paddingHorizontal: 16,
    elevation: 1,
    shadowColor: '#000000',
    shadowOpacity: 0.12,
    shadowRadius: 2,
    shadowOffset: { width: 0, height: 1 },
  },
  input: {
    flex: 1,
    paddingVertical: 0,
    marginHorizontal: 8,
  },
  trailing: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  cancelClip: {
    flexDirection: 'row',
    overflow: 'hidden',
  },
  cancelButton: {
    flexShrink: 0,
    paddingStart: 12,
    paddingVertical: 8,
  },
  searchIcon: {
    width: 16,
    height: 16,
  },
  searchIconRTL: {
    transform: [{ scaleX: -1 }],
  },
  searchIconCircle: {
    width: 11,
    height: 11,
    borderRadius: 6,
    borderWidth: 2,
  },
  searchIconHandle: {
    position: 'absolute',
    left: 8,
    top: 11,
    width: 7,
    height: 2,
    borderRadius: 1,
    transform: [{ rotate: '45deg' }],
  },
  cross: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  crossBar: {
    position: 'absolute',
  },
});

export const getFieldStyles = ({ colors, iosColors, isIOS, disabled }: StyleArgs & { disabled?: boolean }): ViewStyle => ({
  backgroundColor: isIOS ? iosColors.tertiaryFill : colors.gray[100],
  ...(disabled && { opacity: isIOS ? IOS_DISABLED_OPACITY : 0.38 }),
});

export const getInputStyles = ({ colors, iosColors, isIOS }: StyleArgs): TextStyle =>
  isIOS
    ? { color: iosColors.label, fontSize: iosFont.body, fontFamily: iosFontFamily }
    : { color: colors.gray[900], fontSize: 16 };

export const getSearchColors = ({ colors, iosColors, isIOS }: StyleArgs) =>
  isIOS
    ? {
        icon: iosColors.secondaryLabel,
        placeholder: iosColors.secondaryLabel,
        tint: iosColors.blue,
        clearBackground: iosColors.gray,
      }
    : { icon: colors.gray[700], placeholder: colors.gray[500], tint: colors.primary[500], clearBackground: undefined };

export const getCancelTextStyles = ({ isIOS, color }: { isIOS: boolean; color: string }): TextStyle =>
  isIOS ? { color, fontSize: iosFont.body, fontFamily: iosFontFamily } : { color, fontSize: 14, fontWeight: '500' };
