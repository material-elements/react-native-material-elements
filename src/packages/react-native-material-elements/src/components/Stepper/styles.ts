import { StyleSheet } from 'react-native';
import { iosRadius } from '../../libraries';
import { Theme } from '../../libraries/themes/theme';

export const styles = StyleSheet.create({
  stepperContainer: {
    display: 'flex',
    alignItems: 'center',
    flexDirection: 'row',
    gap: 5,
  },
  horizontalLine: {
    width: 15,
    height: 2.4,
    borderRadius: 2,
    position: 'absolute',
  },
  verticalLine: {
    width: 2.4,
    height: 15,
    borderRadius: 2,
    position: 'absolute',
  },
  item: {
    minWidth: 35,
    height: 35,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepperOptions: {
    borderWidth: 2,
  },
  iosStepperContainer: {
    gap: 12,
  },
  iosStepper: {
    width: 94,
    height: 32,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: iosRadius.sm,
    overflow: 'hidden',
  },
  iosStepperButton: {
    flex: 1,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iosSeparator: {
    width: 1,
    height: 16,
  },
  iosHorizontalLine: {
    width: 14,
    height: 2,
    borderRadius: 1,
    position: 'absolute',
  },
  iosVerticalLine: {
    width: 2,
    height: 14,
    borderRadius: 1,
    position: 'absolute',
  },
});

export const iconStyle = (colors: Theme) => {
  return { backgroundColor: colors.gray[800] };
};
