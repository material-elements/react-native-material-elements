import { IOSColors } from '../../libraries';
import { Theme } from '../../libraries/types';
import { styles } from './DropDown.styles';
import { DropDownData } from './DropDown.types';

interface ListContainerStylesArgs {
  isIOS: boolean;
  themeColors: Theme;
  iosColors: IOSColors;
  maxHeight?: number;
  top: number;
}

export const getListContainerStyles = ({ isIOS, themeColors, iosColors, maxHeight, top }: ListContainerStylesArgs) =>
  isIOS
    ? {
        ...styles.iosListContainer,
        backgroundColor: iosColors.elevatedBackground,
        borderColor: iosColors.separator,
        maxHeight,
        top,
      }
    : {
        backgroundColor: themeColors.gray[100],
        borderWidth: 0.2,
        borderColor: themeColors.gray[500],
        maxHeight,
        top,
      };

export const getListScrollStyles = (isIOS: boolean) =>
  isIOS ? [styles.listContainerScrollView, styles.iosListScrollView] : [styles.listContainerScrollView];

export const filterDropDownData = (data: DropDownData[] | undefined, searchString: string): DropDownData[] | null => {
  if (!searchString || !Array.isArray(data) || !data.length) {
    return null;
  }
  const query = searchString.toLowerCase();
  return data.filter(item => item.title.toLowerCase().includes(query));
};
