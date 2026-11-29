import { StyleSheet, ViewStyle } from 'react-native';
import { getIOSShadow, iosRadius } from '../../libraries';
import { MenuContainerStyle } from './Menu';

export const styles = StyleSheet.create({
  dropDownModal: {
    flex: 1,
    paddingHorizontal: 10,
  },
  menuContainer: {
    borderRadius: 5,
    paddingTop: 2,
    paddingBottom: 2,
    borderWidth: 0.5,
  },
  iosMenuContainer: {
    borderRadius: iosRadius.lg,
    paddingTop: 0,
    paddingBottom: 0,
    borderWidth: StyleSheet.hairlineWidth,
    ...getIOSShadow('lg'),
  },
});

export const menuContainerStyle = function ({
  theme,
  borderColor: borderC,
  width,
  height,
  fullWidth,
  backgroundColor: bg,
  iosColors,
}: MenuContainerStyle): ViewStyle {
  if (iosColors) {
    return {
      ...(width && { width }),
      ...(height && { height }),
      ...(fullWidth && { width: '100%' }),
      borderColor: borderC || iosColors.separator,
      backgroundColor: bg || iosColors.elevatedBackground,
    };
  }

  return {
    ...(width && { width }),
    ...(height && { height }),
    ...(fullWidth && { width: '100%' }),
    borderColor: borderC || theme.gray[300],
    backgroundColor: bg || theme.gray[100],
  };
};
