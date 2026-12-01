import { StyleSheet, TextStyle, ViewStyle } from 'react-native';
import { IOSColors, IOS_DISABLED_OPACITY, iosFont, iosFontFamily, iosRadius } from '../../libraries/themes/design';
import { ListItemContainerStylesProps, ListItemTextStylesProps, ListStylesProps } from './List.types';

export const styles = StyleSheet.create({
  flexContainer: {
    flexDirection: 'row',
    width: '100%',
  },
  listItemInnerContainer: { flex: 1 },
  headerContainer: {
    paddingStart: 10,
    paddingTop: 5,
    paddingBottom: 5,
  },
  baseButton: { display: 'flex', flexDirection: 'row', paddingTop: 2, paddingBottom: 2 },
  listItemContainer: {
    display: 'flex',
    flexDirection: 'row',
  },
  adornment: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 10,
    minWidth: '15%',
  },
  listItemIcon: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 4,
    paddingHorizontal: 8,
  },
  listItemText: {
    display: 'flex',
    justifyContent: 'center',
    flex: 1,
  },
});

export const listStyles = ({ disablePadding }: ListStylesProps): ViewStyle => {
  let baseStyles: ViewStyle = {
    display: 'flex',
    flexDirection: 'column',
  };

  if (!disablePadding) {
    return {
      ...baseStyles,
      paddingVertical: 3,
    };
  }
  return baseStyles;
};

export const listItemContainerStyles = ({
  selected,
  colors,
  selectedColor,
  showOutline,
  outlineWidth,
  outlineColor,
  showDefaultBg,
  softRadius,
}: ListItemContainerStylesProps): ViewStyle => {
  const defaultBgColor = colors.gray[50];
  const selectedBgColor = selectedColor ?? colors.gray[100];

  let baseStyles: ViewStyle = {};

  if (selected) {
    baseStyles.backgroundColor = selectedBgColor;
  } else if (showDefaultBg) {
    baseStyles.backgroundColor = defaultBgColor;
  } else {
    baseStyles.backgroundColor = 'transparent';
  }

  if (showOutline) {
    baseStyles.borderWidth = outlineWidth ?? 1;
    baseStyles.borderColor = outlineColor ?? colors.gray[400];
  }

  if (softRadius) {
    baseStyles.borderRadius = 10;
  }

  return baseStyles;
};

export const listItemTextStyles = ({ disablePadding, alignItems, disableLeftPadding }: ListItemTextStylesProps): ViewStyle => {
  let alignItemsStyle: ViewStyle['alignItems'];

  switch (alignItems) {
    case 'start':
      alignItemsStyle = 'flex-start';
      break;
    case 'middle':
      alignItemsStyle = 'center';
      break;
    case 'end':
      alignItemsStyle = 'flex-end';
      break;
    default:
      alignItemsStyle = 'flex-start';
      break;
  }

  let baseStyles: ViewStyle = {
    alignItems: alignItemsStyle,
  };

  if (!disablePadding) {
    return {
      ...baseStyles,
      ...(!disableLeftPadding && { paddingStart: 15 }),
      paddingEnd: 15,
      paddingTop: 5,
      paddingBottom: 5,
    };
  }

  return baseStyles;
};

const IOS_ROW_HEIGHT = 44;
const IOS_ROW_INSET = 16;

export const iosListStyles = StyleSheet.create({
  group: {
    borderRadius: iosRadius.md,
    overflow: 'hidden',
  },
  subheaderContainer: {
    paddingHorizontal: IOS_ROW_INSET,
    paddingTop: 0,
    paddingBottom: 6,
  },
  separator: {
    height: StyleSheet.hairlineWidth,
    marginStart: IOS_ROW_INSET,
  },
  row: {
    minHeight: IOS_ROW_HEIGHT,
    alignItems: 'center',
    paddingStart: IOS_ROW_INSET,
  },
  rowButton: {
    paddingVertical: 11,
  },
  rootRowButton: {
    paddingHorizontal: IOS_ROW_INSET,
    minHeight: IOS_ROW_HEIGHT,
  },
  rootRowContent: {
    alignItems: 'center',
  },
  startAdornment: {
    minWidth: 0,
    paddingHorizontal: 0,
    paddingEnd: 12,
  },
  endAdornment: {
    minWidth: 0,
    paddingHorizontal: 0,
    paddingStart: 8,
  },
  itemText: {
    paddingStart: 0,
    paddingEnd: 8,
    paddingVertical: 0,
  },
  itemIcon: {
    paddingVertical: 0,
    paddingHorizontal: 0,
    paddingEnd: 12,
  },
});

export const iosListGroupStyles = (colors: IOSColors): ViewStyle => ({ backgroundColor: colors.elevatedBackground });

export const iosListSubheaderTextStyles = (colors: IOSColors): TextStyle => ({
  fontFamily: iosFontFamily,
  fontSize: iosFont.footnote,
  fontWeight: '400',
  color: colors.secondaryLabel,
  textTransform: 'uppercase',
});

export const iosListSeparatorStyles = (colors: IOSColors): ViewStyle => ({ backgroundColor: colors.separator });

type IOSListItemBackgroundArgs = Pick<ListItemContainerStylesProps, 'selected' | 'selectedColor' | 'showDefaultBg'> & {
  colors: IOSColors;
  pressed?: boolean;
};

const getIOSListItemBackground = ({ colors, pressed, selected, selectedColor, showDefaultBg }: IOSListItemBackgroundArgs) => {
  if (pressed) {
    return colors.gray4;
  }
  if (selected) {
    return selectedColor ?? colors.gray5;
  }
  return showDefaultBg ? colors.elevatedBackground : 'transparent';
};

const getIOSListItemOutline = ({
  colors,
  showOutline,
  outlineWidth,
  outlineColor,
}: Pick<ListItemContainerStylesProps, 'showOutline' | 'outlineWidth' | 'outlineColor'> & { colors: IOSColors }): ViewStyle =>
  showOutline ? { borderWidth: outlineWidth ?? StyleSheet.hairlineWidth, borderColor: outlineColor ?? colors.separator } : {};

export const iosListItemContainerStyles = ({
  colors,
  disabled,
  softRadius,
  ...props
}: Pick<
  ListItemContainerStylesProps,
  'selected' | 'selectedColor' | 'showOutline' | 'outlineWidth' | 'outlineColor' | 'showDefaultBg' | 'softRadius'
> & { colors: IOSColors; pressed?: boolean; disabled?: boolean }): ViewStyle => ({
  marginBottom: 0,
  backgroundColor: getIOSListItemBackground({ colors, ...props }),
  ...getIOSListItemOutline({ colors, ...props }),
  ...(softRadius && { borderRadius: iosRadius.md }),
  ...(disabled && { opacity: IOS_DISABLED_OPACITY }),
});

export const iosListItemPrimaryTextStyles = (colors: IOSColors): TextStyle => ({
  fontFamily: iosFontFamily,
  fontSize: iosFont.body,
  fontWeight: '400',
  color: colors.label,
});

export const iosListItemSecondaryTextStyles = (colors: IOSColors): TextStyle => ({
  fontFamily: iosFontFamily,
  fontSize: iosFont.subhead,
  fontWeight: '400',
  color: colors.secondaryLabel,
});
