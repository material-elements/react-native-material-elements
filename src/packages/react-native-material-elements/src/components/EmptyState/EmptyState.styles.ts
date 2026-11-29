import { StyleSheet, TextStyle, ViewStyle } from 'react-native';
import { IOSColors, iosFont, iosFontFamily } from '../../libraries';
import { Theme } from '../../libraries/types';
import { EmptyStateSize } from './EmptyState.types';

export const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    textAlign: 'center',
  },
  description: {
    textAlign: 'center',
  },
  content: {
    alignItems: 'center',
  },
  actions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

type StyleArgs = { colors: Theme; iosColors: IOSColors; isIOS: boolean; size: EmptyStateSize };

const metrics = {
  small: { padding: 16, gap: 8, title: 16, iosTitle: iosFont.headline, description: 13, iosDescription: iosFont.footnote },
  medium: { padding: 24, gap: 12, title: 20, iosTitle: iosFont.title3, description: 14, iosDescription: iosFont.subhead },
  large: { padding: 32, gap: 16, title: 24, iosTitle: iosFont.title2, description: 16, iosDescription: iosFont.callout },
};

export const getContainerStyles = ({ size }: Pick<StyleArgs, 'size'>): ViewStyle => ({
  padding: metrics[size].padding,
  gap: metrics[size].gap,
});

export const getActionsStyles = ({ size }: Pick<StyleArgs, 'size'>): ViewStyle => ({
  gap: metrics[size].gap,
  marginTop: metrics[size].gap / 2,
});

export const getTitleStyles = ({ iosColors, colors, isIOS, size }: StyleArgs): TextStyle =>
  isIOS
    ? { color: iosColors.label, fontSize: metrics[size].iosTitle, fontWeight: '600', fontFamily: iosFontFamily }
    : { color: colors.gray[900], fontSize: metrics[size].title, fontWeight: '500' };

export const getDescriptionStyles = ({ iosColors, colors, isIOS, size }: StyleArgs): TextStyle =>
  isIOS
    ? { color: iosColors.secondaryLabel, fontSize: metrics[size].iosDescription, fontFamily: iosFontFamily }
    : { color: colors.gray[600], fontSize: metrics[size].description };
