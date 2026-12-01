import { StyleSheet, TextStyle, ViewStyle } from 'react-native';
import { IOSColors, iosFont, iosFontFamily, iosRadius, getIOSShadow } from '../../libraries';
import { Theme } from '../../libraries/types';

export const MATERIAL_OPTION_HEIGHT = 48;
export const IOS_OPTION_HEIGHT = 44;
export const DEFAULT_LIST_MAX_HEIGHT = 240;

export const styles = StyleSheet.create({
  list: {
    marginTop: 4,
    overflow: 'hidden',
  },
  option: {
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  status: {
    justifyContent: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  clearButton: {
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  clearGlyph: {
    fontSize: 18,
    lineHeight: 20,
  },
  adornments: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});

export type StyleArgs = { colors: Theme; iosColors: IOSColors; isIOS: boolean };

export const getListStyles = ({ colors, iosColors, isIOS }: StyleArgs): ViewStyle =>
  isIOS
    ? { backgroundColor: iosColors.elevatedBackground, borderRadius: iosRadius.md, ...getIOSShadow('md') }
    : {
        backgroundColor: colors.white[50],
        borderRadius: 4,
        elevation: 4,
        shadowColor: '#000000',
        shadowOpacity: 0.2,
        shadowRadius: 4,
        shadowOffset: { width: 0, height: 2 },
      };

export const getOptionStyles = ({
  colors,
  iosColors,
  isIOS,
  selected,
  last,
}: StyleArgs & { selected: boolean; last: boolean }): ViewStyle => ({
  minHeight: isIOS ? IOS_OPTION_HEIGHT : MATERIAL_OPTION_HEIGHT,
  ...(selected && { backgroundColor: isIOS ? iosColors.tertiaryFill : colors.primary[100] }),
  ...(isIOS && !last && { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: iosColors.separator }),
});

export const getOptionTextStyles = ({ colors, iosColors, isIOS, selected }: StyleArgs & { selected: boolean }): TextStyle =>
  isIOS
    ? { color: iosColors.label, fontSize: iosFont.body, fontFamily: iosFontFamily, fontWeight: selected ? '600' : '400' }
    : { color: colors.gray[900], fontSize: 16, fontWeight: selected ? '600' : '400' };

export const getStatusTextStyles = ({ colors, iosColors, isIOS }: StyleArgs): TextStyle =>
  isIOS
    ? { color: iosColors.secondaryLabel, fontSize: iosFont.subhead, fontFamily: iosFontFamily }
    : { color: colors.gray[600], fontSize: 14 };

export const getClearColor = ({ colors, iosColors, isIOS }: StyleArgs) => (isIOS ? iosColors.gray : colors.gray[600]);
