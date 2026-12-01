import { ViewStyle } from 'react-native';
import { GetStackInnerContainerStylesParams } from './Stack';

export const getStackInnerContainerStyles = ({
  index,
  spacing,
  direction,
  count,
}: GetStackInnerContainerStylesParams): ViewStyle => {
  const hasNoSpacing = spacing !== undefined && spacing <= 0;

  if (count === 0 || hasNoSpacing || index === 0) {
    return {};
  }

  if (direction === 'row') {
    return { marginStart: spacing };
  }

  return count > 1 ? { marginTop: spacing } : {};
};
