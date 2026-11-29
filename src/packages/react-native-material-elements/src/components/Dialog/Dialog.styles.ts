import { DimensionValue, StyleSheet, TextStyle, ViewStyle } from 'react-native';
import { IOSColors, iosFont, iosFontFamily, iosRadius } from '../../libraries/themes/design';
import { DialogActionsContainerStylesInterface, DialogContainerStylesInterface } from './Dialog.types';

export const IOS_DIALOG_WIDTH = 270;

const iosFontStyle: TextStyle = iosFontFamily ? { fontFamily: iosFontFamily } : {};

export const styles = StyleSheet.create({
  dialogRootContainer: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dialogContainer: {
    paddingBottom: 8,
    zIndex: 100,
  },
  dialogContent: {
    paddingHorizontal: 15,
    paddingBottom: 15,
    paddingTop: 10,
  },
  dialogActions: {
    paddingTop: 5,
    display: 'flex',
    alignItems: 'center',
    flexDirection: 'row',
  },
  dialogActionsContainer: {
    paddingHorizontal: 10,
    flexDirection: 'row',
    display: 'flex',
    alignItems: 'center',
  },
  dialogTitle: {
    paddingTop: 15,
    paddingLeft: 15,
    paddingRight: 15,
    paddingBottom: 8,
  },
  iosDialogActionsContainer: {
    flex: 1,
    paddingHorizontal: 0,
    alignItems: 'stretch',
  },
  iosDialogActionsStacked: {
    flexDirection: 'column',
  },
});

export const dialogContainerStyles = ({
  colors,
  fullWidth,
  maxWidth,
  borderRadius,
}: DialogContainerStylesInterface): ViewStyle => {
  let width: DimensionValue;

  switch (maxWidth) {
    case 'xs':
      width = '25%';
      break;
    case 'sm':
      width = '35%';
      break;
    case 'md':
      width = '50%';
      break;
    case 'lg':
      width = '70%';
      break;
    case 'xl':
      width = '85%';
      break;
    default:
      width = '90%';
  }

  const mW = fullWidth ? '100%' : width;

  return {
    backgroundColor: colors.gray[800],
    maxWidth: mW,
    borderRadius,
  };
};

export const dialogActionsContainerStyles = ({ align }: DialogActionsContainerStylesInterface): ViewStyle => {
  let justifyContent: ViewStyle['justifyContent'];

  switch (align) {
    case 'left':
      justifyContent = 'flex-start';
      break;
    case 'center':
      justifyContent = 'center';
      break;
    case 'right':
    default:
      justifyContent = 'flex-end';
      break;
  }

  return { justifyContent };
};

export const iosDialogContainerStyles = ({
  colors,
  fullWidth,
  borderRadius,
}: {
  colors: IOSColors;
  fullWidth?: boolean;
  borderRadius?: number;
}): ViewStyle => ({
  backgroundColor: colors.elevatedBackground,
  width: fullWidth ? '100%' : IOS_DIALOG_WIDTH,
  maxWidth: '100%',
  borderRadius: borderRadius ?? iosRadius.lg,
  overflow: 'hidden',
  paddingBottom: 0,
});

export const iosDialogTitleStyles = (colors: IOSColors): TextStyle => ({
  ...iosFontStyle,
  color: colors.label,
  fontSize: iosFont.headline,
  fontWeight: '600',
  textAlign: 'center',
  paddingTop: 20,
  paddingLeft: 16,
  paddingRight: 16,
  paddingBottom: 4,
});

export const iosDialogContentTextStyles = (colors: IOSColors): TextStyle => ({
  ...iosFontStyle,
  color: colors.label,
  fontSize: iosFont.footnote,
  lineHeight: 18,
  textAlign: 'center',
});

export const iosDialogContentStyles: ViewStyle = {
  paddingHorizontal: 16,
  paddingTop: 0,
  paddingBottom: 20,
};

export const iosDialogActionsStyles = (colors: IOSColors): ViewStyle => ({
  borderTopWidth: StyleSheet.hairlineWidth,
  borderTopColor: colors.separator,
  paddingTop: 0,
  alignItems: 'stretch',
  justifyContent: 'flex-start',
});

export const iosDialogActionStyles = (colors: IOSColors, stacked: boolean, index: number): ViewStyle => ({
  minHeight: 44,
  justifyContent: 'center',
  ...(!stacked && { flex: 1 }),
  ...(index > 0 && {
    borderColor: colors.separator,
    ...(stacked ? { borderTopWidth: StyleSheet.hairlineWidth } : { borderLeftWidth: StyleSheet.hairlineWidth }),
  }),
});
