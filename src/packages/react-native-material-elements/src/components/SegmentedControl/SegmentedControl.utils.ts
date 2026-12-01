import { TextStyle } from 'react-native';
import { getIOSColors, iosFont, iosFontFamily, IOSColors } from '../../libraries';

type HeadingStyleArgs = {
  index: number;
  selectedIndex: number;
  isIOS: boolean;
  iosColors: IOSColors;
  segmentTextStyle?: TextStyle;
  applyIndex?: number | null;
};

const getIOSLabelStyle = (index: number, selectedIndex: number, iosColors: IOSColors): TextStyle => ({
  color: iosColors.label,
  fontSize: iosFont.footnote,
  fontWeight: index === selectedIndex ? '600' : '500',
  fontFamily: iosFontFamily,
});

export const getSegmentHeadingStyle = ({
  index,
  selectedIndex,
  isIOS,
  iosColors,
  segmentTextStyle,
  applyIndex,
}: HeadingStyleArgs): TextStyle | undefined => {
  const isRestricted = applyIndex !== null && applyIndex !== undefined;
  const customStyle = isRestricted && index !== applyIndex ? undefined : segmentTextStyle;

  return isIOS ? { ...getIOSLabelStyle(index, selectedIndex, iosColors), ...customStyle } : customStyle;
};

export const getIOSThumbColor = (iosColors: IOSColors, darkColor?: string, lightColor?: string) =>
  iosColors === getIOSColors(true) ? darkColor ?? iosColors.gray2 : lightColor ?? iosColors.white;
