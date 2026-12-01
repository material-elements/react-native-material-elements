import { StyleSheet, TextStyle, ViewStyle } from 'react-native';
import { IOSColors, iosFont, iosFontFamily } from '../../libraries';
import { Theme } from '../../libraries/types';
import { TimelineStatus } from './Timeline.types';

export const RAIL_WIDTH = 28;

export const styles = StyleSheet.create({
  item: {
    flexDirection: 'row',
  },
  rail: {
    width: RAIL_WIDTH,
    alignItems: 'center',
  },
  marker: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  connector: {
    flex: 1,
    marginVertical: 4,
  },
  content: {
    flex: 1,
    marginStart: 12,
    gap: 2,
  },
});

interface PaletteArgs {
  colors: Theme;
  iosColors: IOSColors;
  isIOS: boolean;
}

interface StatusArgs extends PaletteArgs {
  status: TimelineStatus;
}

export const getStatusColor = ({ colors, iosColors, isIOS, status }: StatusArgs): string => {
  const palette = isIOS
    ? {
        default: iosColors.gray2,
        primary: iosColors.blue,
        success: iosColors.green,
        warning: iosColors.orange,
        error: iosColors.red,
      }
    : {
        default: colors.gray[400],
        primary: colors.primary[600],
        success: colors.green[600],
        warning: colors.orange[500],
        error: colors.red[600],
      };

  return palette[status];
};

export const getMarkerStyles = ({ hasIcon, color, isIOS }: { hasIcon: boolean; color: string; isIOS: boolean }): ViewStyle => {
  const size = hasIcon ? RAIL_WIDTH : isIOS ? 10 : 12;

  return { width: size, height: size, borderRadius: size / 2, backgroundColor: color, marginTop: hasIcon ? 0 : 4 };
};

export const getConnectorStyles = ({ colors, iosColors, isIOS }: PaletteArgs): ViewStyle =>
  isIOS
    ? { width: StyleSheet.hairlineWidth * 2, backgroundColor: iosColors.separator }
    : { width: 2, borderRadius: 1, backgroundColor: colors.gray[300] };

export const getItemSpacingStyles = ({ isLast }: { isLast: boolean }): ViewStyle => ({
  paddingBottom: isLast ? 0 : 20,
});

export const getTitleStyles = ({ colors, iosColors, isIOS }: PaletteArgs): TextStyle =>
  isIOS
    ? { color: iosColors.label, fontSize: iosFont.body, fontWeight: '600', fontFamily: iosFontFamily }
    : { color: colors.gray[900], fontSize: 16, fontWeight: '500' };

export const getDescriptionStyles = ({ colors, iosColors, isIOS }: PaletteArgs): TextStyle =>
  isIOS
    ? { color: iosColors.secondaryLabel, fontSize: iosFont.subhead, fontFamily: iosFontFamily }
    : { color: colors.gray[600], fontSize: 14 };

export const getTimestampStyles = ({ colors, iosColors, isIOS }: PaletteArgs): TextStyle =>
  isIOS
    ? { color: iosColors.tertiaryLabel, fontSize: iosFont.footnote, fontFamily: iosFontFamily }
    : { color: colors.gray[500], fontSize: 12 };
