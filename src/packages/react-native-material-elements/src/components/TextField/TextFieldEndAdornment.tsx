import React from 'react';
import { ActivityIndicatorProps } from 'react-native';
import { Design, useDesign } from '../../libraries';
import { ActivityIndicator } from '../ActivityIndicator';
import { Box } from '../Box';
import { BoxProps } from '../types';

export interface TextFieldEndAdornmentProps {
  loading?: boolean;
  endAdornment?: React.ReactNode;
  showLoadingIndicatorWhenFocused?: boolean;
  loadingIndicatorProps?: ActivityIndicatorProps;
  isFocused?: boolean;
  endAdornmentContainerProps?: Omit<BoxProps, 'children'>;
  testID?: string;
  design?: Design;
}

const TextFieldEndAdornment: React.FC<TextFieldEndAdornmentProps> = ({
  loading,
  endAdornment,
  showLoadingIndicatorWhenFocused,
  isFocused,
  loadingIndicatorProps,
  endAdornmentContainerProps,
  testID,
  design,
}) => {
  const isIOS = useDesign(design) === 'ios';
  const showLoader = !!loading && (!showLoadingIndicatorWhenFocused || !!isFocused);
  const element = endAdornment || (showLoader ? <ActivityIndicator design={design} {...loadingIndicatorProps} /> : null);

  if (!element) {
    return null;
  }

  return (
    <Box sx={isIOS ? { ms: 8 } : { me: 8, ms: 8 }} {...endAdornmentContainerProps} testID={testID}>
      {element}
    </Box>
  );
};

export default TextFieldEndAdornment;
