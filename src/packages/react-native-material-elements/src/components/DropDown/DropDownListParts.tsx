import React from 'react';
import { iosFont, iosFontFamily, iosRadius, IOSColors } from '../../libraries';
import { Theme } from '../../libraries/types';
import { Box } from '../Box';
import { TextField } from '../TextField';
import { Text } from '../Typography';
import { styles } from './DropDown.styles';
import { DropDownListContainerProps } from './DropDown.types';

type HeadingProps = Pick<DropDownListContainerProps, 'heading' | 'subHeading' | 'headingProps' | 'subHeadingProps'> & {
  isIOS: boolean;
  iosColors: IOSColors;
};

export const DropDownListHeading = ({ heading, subHeading, headingProps, subHeadingProps, isIOS, iosColors }: HeadingProps) => {
  if (!heading && !subHeading) {
    return null;
  }
  const iosHeadingStyle = isIOS
    ? { color: iosColors.secondaryLabel, fontSize: iosFont.footnote, fontFamily: iosFontFamily }
    : undefined;

  return (
    <Box paddingHorizontal={8} paddingVertical={5}>
      {heading && (
        <Text variation="h5" accessibilityRole="header" style={iosHeadingStyle} {...headingProps}>
          {heading}
        </Text>
      )}
      {subHeading && (
        <Text variation="h6" marginTop={5} style={iosHeadingStyle} {...subHeadingProps}>
          {subHeading}
        </Text>
      )}
    </Box>
  );
};

type SearchProps = Pick<
  DropDownListContainerProps,
  'search' | 'searchPlaceholder' | 'searchProps' | 'searchContainerProps' | 'design'
> & {
  isIOS: boolean;
  iosColors: IOSColors;
  themeColors: Theme;
  onSearch: (searchString: string) => void;
};

export const DropDownListSearch = ({
  search,
  searchPlaceholder,
  searchProps,
  searchContainerProps,
  design,
  isIOS,
  iosColors,
  themeColors,
  onSearch,
}: SearchProps) => {
  if (!search) {
    return null;
  }

  return (
    <Box sx={{ px: 5, py: 4 }} {...searchContainerProps}>
      <TextField
        height={30}
        hideLabel
        onChangeText={onSearch}
        placeholder={searchPlaceholder ?? 'Search'}
        design={design}
        style={[
          isIOS
            ? { backgroundColor: iosColors.tertiaryFill, borderRadius: iosRadius.md }
            : { backgroundColor: themeColors.gray[50] },
          styles.searchInputStyle,
        ]}
        accessibilityRole="search"
        {...searchProps}
      />
    </Box>
  );
};
