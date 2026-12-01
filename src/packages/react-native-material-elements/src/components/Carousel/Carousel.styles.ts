import { StyleSheet, ViewStyle } from 'react-native';
import { IOSColors } from '../../libraries';
import { Theme } from '../../libraries/types';

export const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  indicator: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dot: {
    borderRadius: 4,
  },
});

type DotArgs = { colors: Theme; iosColors: IOSColors; isIOS: boolean; active: boolean; color?: string };

const MATERIAL_DOT = 8;
const MATERIAL_ACTIVE_DOT_WIDTH = 24;
const IOS_DOT = 7;

export const getIndicatorStyles = ({ isIOS }: Pick<DotArgs, 'isIOS'>): ViewStyle => ({
  gap: isIOS ? 9 : 8,
  paddingTop: isIOS ? 10 : 12,
  paddingBottom: isIOS ? 2 : 4,
});

export const getDotStyles = ({ colors, iosColors, isIOS, active, color }: DotArgs): ViewStyle => {
  if (isIOS) {
    return {
      width: IOS_DOT,
      height: IOS_DOT,
      borderRadius: IOS_DOT / 2,
      backgroundColor: active ? color ?? iosColors.label : iosColors.gray3,
    };
  }

  return {
    width: active ? MATERIAL_ACTIVE_DOT_WIDTH : MATERIAL_DOT,
    height: MATERIAL_DOT,
    borderRadius: MATERIAL_DOT / 2,
    backgroundColor: active ? color ?? colors.primary[500] : colors.gray[400],
  };
};

export const getPageStyles = (width: number): ViewStyle => ({ width });
