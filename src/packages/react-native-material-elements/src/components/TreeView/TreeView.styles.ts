import { StyleSheet, TextStyle, ViewStyle } from 'react-native';
import { IOS_DISABLED_OPACITY, IOSColors, iosFont, iosFontFamily, iosRadius } from '../../libraries';
import { Theme } from '../../libraries/types';

export const MATERIAL_DISABLED_OPACITY = 0.38;
export const ROW_MIN_HEIGHT = 44;
export const TOGGLE_WIDTH = 28;
export const DEFAULT_INDENTATION = 20;
export const CHEVRON_DURATION = 200;

export const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: ROW_MIN_HEIGHT,
  },
  toggle: {
    width: TOGGLE_WIDTH,
    alignSelf: 'stretch',
    alignItems: 'center',
    justifyContent: 'center',
  },
  chevron: {
    width: 8,
    height: 8,
    borderRightWidth: 2,
    borderBottomWidth: 2,
    borderRadius: 1,
    transform: [{ rotate: '45deg' }],
  },
  content: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'stretch',
    paddingEnd: 12,
  },
  icon: {
    marginEnd: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    flexShrink: 1,
  },
});

type ColorArgs = { colors: Theme; iosColors: IOSColors; isIOS: boolean };

export const getRowStyles = ({
  level,
  indentation,
  selected,
  disabled,
  isIOS,
  colors,
  iosColors,
}: ColorArgs & { level: number; indentation: number; selected: boolean; disabled: boolean }): ViewStyle => ({
  paddingStart: 4 + level * indentation,
  borderRadius: isIOS ? iosRadius.sm : 8,
  backgroundColor: selected ? (isIOS ? iosColors.tertiaryFill : colors.primary[100]) : 'transparent',
  opacity: disabled ? (isIOS ? IOS_DISABLED_OPACITY : MATERIAL_DISABLED_OPACITY) : 1,
});

export const getLabelStyles = ({ selected, isIOS, colors, iosColors }: ColorArgs & { selected: boolean }): TextStyle =>
  isIOS
    ? {
        color: selected ? iosColors.blue : iosColors.label,
        fontSize: iosFont.body,
        fontFamily: iosFontFamily,
      }
    : {
        color: selected ? colors.primary[800] : colors.gray[900],
        fontSize: 16,
        fontWeight: selected ? '500' : '400',
      };

export const getChevronColor = ({ isIOS, colors, iosColors }: ColorArgs) => (isIOS ? iosColors.tertiaryLabel : colors.gray[600]);
