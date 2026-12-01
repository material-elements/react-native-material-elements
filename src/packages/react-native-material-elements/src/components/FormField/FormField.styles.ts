import { StyleSheet, TextStyle, ViewStyle } from 'react-native';
import { IOS_DISABLED_OPACITY, IOSColors, iosFont, iosFontFamily } from '../../libraries';
import { Theme } from '../../libraries/types';
import { FormFieldOrientation } from './FormField.types';

export const styles = StyleSheet.create({
  vertical: {
    gap: 6,
  },
  horizontal: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  labelRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
  },
  horizontalLabel: {
    width: '30%',
    minWidth: 96,
    minHeight: 44,
    justifyContent: 'center',
  },
  body: {
    gap: 4,
  },
  horizontalBody: {
    flex: 1,
  },
  required: {
    marginStart: 2,
  },
});

type StyleArgs = { colors: Theme; iosColors: IOSColors; isIOS: boolean };
type ContainerArgs = { orientation: FormFieldOrientation; disabled: boolean; isIOS: boolean };

const getOpacity = ({ disabled, isIOS }: Pick<ContainerArgs, 'disabled' | 'isIOS'>) => {
  if (!disabled) {
    return 1;
  }
  return isIOS ? IOS_DISABLED_OPACITY : 0.5;
};

export const getContainerStyles = ({ orientation, disabled, isIOS }: ContainerArgs): ViewStyle[] => [
  orientation === 'horizontal' ? styles.horizontal : styles.vertical,
  { opacity: getOpacity({ disabled, isIOS }) },
];

export const getLabelStyles = ({ colors, iosColors, isIOS }: StyleArgs): TextStyle =>
  isIOS
    ? { color: iosColors.label, fontSize: iosFont.subhead, fontFamily: iosFontFamily }
    : { color: colors.gray[700], fontSize: 14, fontWeight: '500' };

export const getHelperStyles = ({ colors, iosColors, isIOS }: StyleArgs): TextStyle =>
  isIOS
    ? { color: iosColors.secondaryLabel, fontSize: iosFont.footnote, fontFamily: iosFontFamily }
    : { color: colors.gray[600], fontSize: 12 };

export const getErrorStyles = ({ colors, iosColors, isIOS }: StyleArgs): TextStyle =>
  isIOS
    ? { color: iosColors.red, fontSize: iosFont.footnote, fontFamily: iosFontFamily }
    : { color: colors.red[600], fontSize: 12 };
