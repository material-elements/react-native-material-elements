import { StyleSheet, TextStyle, ViewStyle } from 'react-native';
import { IOS_DISABLED_OPACITY, IOSColors, iosFontFamily } from '../../libraries';
import { Theme } from '../../libraries/types';

export const MATERIAL_BAR_HEIGHT = 80;
export const IOS_BAR_HEIGHT = 49;
export const INDICATOR_WIDTH = 64;
export const INDICATOR_HEIGHT = 32;
export const INDICATOR_TINT_OPACITY = 0.2;
export const MATERIAL_DISABLED_OPACITY = 0.38;

export const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
  },
  item: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconSlot: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  indicator: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    start: 0,
    end: 0,
  },
  badge: {
    position: 'absolute',
    top: -4,
    end: -8,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    paddingHorizontal: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeDot: {
    top: -2,
    end: -2,
    minWidth: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
    paddingHorizontal: 0,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '600',
    lineHeight: 12,
  },
});

type ColorArgs = { colors: Theme; iosColors: IOSColors; isIOS: boolean };

export const getBarColors = ({ colors, iosColors, isIOS }: ColorArgs) =>
  isIOS
    ? { active: iosColors.blue, inactive: iosColors.gray, badge: iosColors.red }
    : { active: colors.primary[500], inactive: colors.gray[700], badge: colors.red[600] };

export const getContainerStyles = ({ colors, iosColors, isIOS }: ColorArgs): ViewStyle =>
  isIOS
    ? {
        minHeight: IOS_BAR_HEIGHT,
        backgroundColor: iosColors.elevatedBackground,
        borderTopWidth: StyleSheet.hairlineWidth,
        borderTopColor: iosColors.separator,
      }
    : {
        minHeight: MATERIAL_BAR_HEIGHT,
        backgroundColor: colors.white[50],
        borderTopWidth: StyleSheet.hairlineWidth,
        borderTopColor: colors.gray[200],
      };

export const getItemStyles = ({ isIOS, showLabel }: { isIOS: boolean; showLabel: boolean }): ViewStyle =>
  isIOS
    ? { paddingTop: 6, paddingBottom: 4, paddingHorizontal: 4 }
    : { paddingTop: 12, paddingBottom: showLabel ? 16 : 12, paddingHorizontal: 4 };

export const getIconSlotStyles = (isIOS: boolean): ViewStyle =>
  isIOS ? { minHeight: 28, minWidth: 28 } : { width: INDICATOR_WIDTH, height: INDICATOR_HEIGHT };

export const getLabelStyles = ({ isIOS, selected, color }: { isIOS: boolean; selected: boolean; color: string }): TextStyle =>
  isIOS
    ? { color, fontSize: 10, fontWeight: '500', fontFamily: iosFontFamily, marginTop: 2 }
    : { color, fontSize: 12, fontWeight: selected ? '700' : '500', marginTop: 4 };

export const getDisabledStyle = (isIOS: boolean): ViewStyle => ({
  opacity: isIOS ? IOS_DISABLED_OPACITY : MATERIAL_DISABLED_OPACITY,
});
