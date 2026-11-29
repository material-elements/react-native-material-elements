import { StyleSheet, ViewStyle } from 'react-native';
import { IOSColors, IOS_DISABLED_OPACITY, iosRadius } from '../../libraries/themes/design';
import { AccordionWrapperStylesInterface } from './AccordionTypes';

export const accordionSummaryStyles = StyleSheet.create({
  accordionSummaryWrapperContainer: {
    padding: 13,
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
  },
  accordionSummaryChildWrapper: {
    width: '90%',
    display: 'flex',
    alignContent: 'center',
    flexDirection: 'row',
    alignItems: 'center',
  },
  startAdornmentContainer: {
    minWidth: '10%',
    paddingHorizontal: 6,
  },
  accordionSummaryChildrenWrapper: {
    flex: 1,
  },
  accordionSummaryExpandIconWrapper: {
    width: '10%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  accordionDetailsWrapper: {
    width: '100%',
  },
  hiddenView: {
    position: 'absolute',
    opacity: 0,
    zIndex: -1,
  },
  accordionDetailsContainer: {
    overflow: 'hidden',
  },
});

export const accordionStyles = StyleSheet.create({
  overLay: {
    width: '100%',
    position: 'absolute',
    top: 0,
    start: 0,
    height: '100%',
    zIndex: 100,
  },
});

export const accordionWrapperStyles = ({ colors, disable, square }: AccordionWrapperStylesInterface): ViewStyle => {
  return {
    width: '100%',
    backgroundColor: colors.gray[200],
    opacity: disable ? 0.5 : 1,
    ...(!square && { borderRadius: 8 }),
  };
};

export const IOS_ACCORDION_ROTATE_ANIMATION_RANGE = ['0deg', '90deg'];
export const IOS_ACCORDION_ROTATE_ANIMATION_RANGE_RTL = ['0deg', '-90deg'];

export const accordionIOSWrapperStyles = ({
  colors,
  disable,
  square,
}: Pick<AccordionWrapperStylesInterface, 'disable' | 'square'> & { colors: IOSColors }): ViewStyle => ({
  width: '100%',
  backgroundColor: colors.elevatedBackground,
  opacity: disable ? IOS_DISABLED_OPACITY : 1,
  overflow: 'hidden',
  borderRadius: square ? 0 : iosRadius.md,
});

export const accordionIOSSummaryStyles = StyleSheet.create({
  summary: {
    minHeight: 44,
    paddingVertical: 11,
    paddingHorizontal: 16,
  },
  childWrapper: {
    width: 'auto',
    flex: 1,
  },
  startAdornment: {
    minWidth: 0,
    paddingHorizontal: 0,
    paddingEnd: 12,
  },
  expandIconWrapper: {
    width: 'auto',
    paddingStart: 12,
  },
  chevron: {
    width: 9,
    height: 9,
    borderTopWidth: 2,
    borderRightWidth: 2,
    borderRadius: 1,
    transform: [{ rotate: '45deg' }],
  },
  chevronRTL: {
    transform: [{ rotate: '-135deg' }],
  },
});

export const accordionIOSSummaryContainerStyles = ({
  colors,
  pressed,
  topBorder,
  bottomBorder,
}: {
  colors: IOSColors;
  pressed: boolean;
  topBorder?: boolean;
  bottomBorder?: boolean;
}): ViewStyle => ({
  backgroundColor: pressed ? colors.gray4 : 'transparent',
  ...(topBorder && { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.separator }),
  ...(bottomBorder && { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.separator }),
});

export const accordionIOSDetailsStyles = ({ disable }: { disable?: boolean }): ViewStyle => ({
  width: '100%',
  opacity: disable ? IOS_DISABLED_OPACITY : 1,
  paddingTop: 4,
  paddingHorizontal: 16,
  paddingBottom: 16,
});
