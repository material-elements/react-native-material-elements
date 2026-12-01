import { ColorValue, StyleSheet } from 'react-native';
import { IOS_PRESSED_OPACITY } from '../../libraries';

const MATERIAL_PRESSED_OPACITY = 0.7;

export const styles = StyleSheet.create({
  underline: {
    textDecorationLine: 'underline',
  },
});

interface LinkStyleArgs {
  underline?: boolean;
  isIOS: boolean;
  linkColor: ColorValue;
  active: boolean;
}

export const getLinkStyles = ({ underline, isIOS, linkColor, active }: LinkStyleArgs) => [
  (underline ?? !isIOS) && [styles.underline, { textDecorationColor: linkColor }],
  active && { opacity: isIOS ? IOS_PRESSED_OPACITY : MATERIAL_PRESSED_OPACITY },
];
