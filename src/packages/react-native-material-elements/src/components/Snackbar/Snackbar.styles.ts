import { ColorValue, DimensionValue, StyleSheet, TextStyle, ViewStyle } from 'react-native';
import { green, gray } from '../../libraries';
import { getIOSShadow, IOSColors, iosFont, iosFontFamily, iosRadius } from '../../libraries/themes/design';
import { getVariant, isAndroid, isIso, isLargeScreen } from '../../utils';
import { SnackbarContainerStylesInterface, SnackBarLabelStyles, SnackbarRootContainerStylesInterface } from './Snackbar.types';

export const styles = StyleSheet.create({
  snackbarRootContainer: {
    paddingStart: 16,
    paddingEnd: 16,
    paddingTop: 10,
    paddingBottom: 10,
    position: 'absolute',
    zIndex: 9999,
    elevation: 1000,
  },
  snackbar: {
    minHeight: 50,
    borderRadius: 10,
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    end: 0,
    start: 0,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1,
  },
  snackbarLabelWrapper: {
    flex: 1,
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    height: '100%',
    paddingEnd: 5,
    paddingVertical: 5,
  },
  adornment: {
    paddingStart: 14,
  },
  snackbarLabelContainer: {
    flex: 1,
    height: '100%',
    display: 'flex',
    justifyContent: 'center',
  },
  snackbarOptionContainer: {
    height: '100%',
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    flex: 0.2,
  },
  buttonLabel: { color: green[500], fontWeight: 600, fontSize: 14 },
  actionButtonContainer: { width: '100%' },
  icon: {
    width: 20,
    height: 20,
  },
});

export const snackbarRootContainerStyle = ({
  horizontal,
  opacityValue,
  translateY,
}: SnackbarRootContainerStylesInterface): ViewStyle => {
  const isLeftPosition = horizontal === 'left';
  let width: DimensionValue;

  if (isLargeScreen && isIso) {
    width = '40%';
  } else if (isLargeScreen && isAndroid) {
    width = '30%';
  } else {
    width = '100%';
  }

  return {
    width,
    opacity: opacityValue,
    transform: [{ translateY }],
    ...(isLeftPosition && { start: 0 }),
    ...(!isLeftPosition && { end: 0 }),
  };
};

export const snackbarContainerStyles = ({ colors, variant }: SnackbarContainerStylesInterface): ViewStyle => {
  return {
    backgroundColor: variant ? getVariant({ variant: variant, colors }) : gray[900],
  };
};

export const snackBarLabelStyles = ({ variant }: SnackBarLabelStyles): TextStyle => {
  let textColor: ColorValue;

  if (variant === 'warning') {
    textColor = gray[900];
  } else {
    textColor = gray[50];
  }

  return { color: textColor };
};

export const iosSnackbarContainerStyles = (colors: IOSColors): ViewStyle => ({
  backgroundColor: colors.elevatedBackground,
  borderRadius: iosRadius.lg,
  minHeight: 44,
  overflow: 'visible',
  ...getIOSShadow('md'),
});

export const iosSnackbarLabelStyles = (colors: IOSColors): TextStyle => ({
  color: colors.label,
  fontSize: iosFont.subhead,
  fontWeight: '400',
  ...(iosFontFamily && { fontFamily: iosFontFamily }),
});

export const iosSnackbarActionLabelStyles = (colors: IOSColors): TextStyle => ({
  color: colors.blue,
  fontSize: iosFont.subhead,
  fontWeight: '600',
});
