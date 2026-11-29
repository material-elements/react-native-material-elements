import { StyleSheet, TextStyle, ViewStyle } from 'react-native';
import { getIOSShadow, IOSColors, iosFont, iosFontFamily } from '../../libraries/themes/design';

export const IOS_APP_BAR_HEIGHT = 44;

export const styles = StyleSheet.create({
  appBarContainer: {
    width: '100%',
    paddingVertical: 6,
    paddingHorizontal: 8,
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
  },
  appBarItemContainer: {
    padding: 4,
  },
  appBarTitle: {
    flex: 1,
    fontSize: 20,
    fontWeight: '500',
  },
  iosTitleContainer: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 72,
  },
});

export const iosAppBarStyles = (colors: IOSColors): ViewStyle => ({
  minHeight: IOS_APP_BAR_HEIGHT,
  paddingVertical: 0,
  justifyContent: 'space-between',
  // Translucent bar, the alpha suffix mimics the UINavigationBar blur material.
  backgroundColor: `${colors.elevatedBackground}F2`,
  borderBottomWidth: StyleSheet.hairlineWidth,
  borderBottomColor: colors.separator,
  ...getIOSShadow('none'),
});

export const iosAppBarItemStyles: ViewStyle = {
  minWidth: IOS_APP_BAR_HEIGHT,
  minHeight: IOS_APP_BAR_HEIGHT,
  padding: 8,
  alignItems: 'center',
  justifyContent: 'center',
};

export const iosAppBarTitleStyles = (colors: IOSColors): TextStyle => ({
  color: colors.label,
  fontSize: iosFont.headline,
  fontWeight: '600',
  textAlign: 'center',
  ...(iosFontFamily && { fontFamily: iosFontFamily }),
});
