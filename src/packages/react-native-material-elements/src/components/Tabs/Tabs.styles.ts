import { StyleSheet, TextStyle, ViewStyle } from 'react-native';
import { IOS_DISABLED_OPACITY, IOSColors, iosFontFamily } from '../../libraries';
import { Theme } from '../../libraries/types';

export const MATERIAL_INDICATOR_HEIGHT = 3;

export const styles = StyleSheet.create({
  content: {
    flexDirection: 'row',
    flexGrow: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  tab: {
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  tabFill: {
    flex: 1,
  },
  tabInner: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabInnerStart: {
    flexDirection: 'row',
  },
  iconWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrapperStart: {
    marginRight: 8,
  },
  indicator: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    height: MATERIAL_INDICATOR_HEIGHT,
    borderTopLeftRadius: MATERIAL_INDICATOR_HEIGHT,
    borderTopRightRadius: MATERIAL_INDICATOR_HEIGHT,
  },
  badge: {
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    paddingHorizontal: 4,
  },
  badgeFloating: {
    position: 'absolute',
    top: -6,
    left: '60%',
  },
  badgeInline: {
    marginLeft: 6,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '600',
    lineHeight: 12,
  },
});

type ColorArgs = { colors: Theme; iosColors: IOSColors };

export const getTabColors = ({ colors, iosColors, isIOS }: ColorArgs & { isIOS: boolean }) =>
  isIOS
    ? { active: iosColors.blue, inactive: iosColors.gray, badge: iosColors.red }
    : { active: colors.primary[500], inactive: colors.gray[600], badge: colors.red[600] };

export const getContainerStyles = ({ colors, iosColors, isIOS }: ColorArgs & { isIOS: boolean }): ViewStyle =>
  isIOS
    ? {
        backgroundColor: iosColors.elevatedBackground,
        borderTopWidth: StyleSheet.hairlineWidth,
        borderTopColor: iosColors.separator,
      }
    : { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.gray[300] };

export const getTabStyles = ({ isIOS, stacked }: { isIOS: boolean; stacked: boolean }): ViewStyle =>
  isIOS
    ? { minHeight: 49, paddingTop: 6, paddingBottom: 4, paddingHorizontal: 8 }
    : { minHeight: stacked ? 64 : 48, paddingVertical: 8, paddingHorizontal: 16 };

export const getLabelStyles = ({
  isIOS,
  selected,
  color,
  stacked,
}: {
  isIOS: boolean;
  selected: boolean;
  color: string;
  stacked: boolean;
}): TextStyle =>
  isIOS
    ? { color, fontSize: 10, fontWeight: '500', fontFamily: iosFontFamily, marginTop: stacked ? 2 : 0 }
    : { color, fontSize: 14, fontWeight: selected ? '600' : '500', marginTop: stacked ? 4 : 0 };

export const getDisabledStyle = (isIOS: boolean): ViewStyle => ({ opacity: isIOS ? IOS_DISABLED_OPACITY : 0.38 });
