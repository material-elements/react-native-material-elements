import React from 'react';
import { ActivityIndicator, Pressable, View } from 'react-native';
import { IOS_PRESSED_OPACITY } from '../../libraries';
import { styles } from './SearchBar.styles';
import { ClearIcon } from './SearchBarIcons';

// the clear icon is 16-18px, 14px on each side reaches the 44x44 minimum touch target
const CLEAR_BUTTON_HIT_SLOP = 14;

interface SearchBarTrailingProps {
  testID: string;
  loading: boolean;
  hasText: boolean;
  disabled: boolean;
  isIOS: boolean;
  iconColor: string;
  clearBackground?: string;
  crossColor: string;
  onClear: () => void;
}

export const SearchBarTrailing = ({
  testID,
  loading,
  hasText,
  disabled,
  isIOS,
  iconColor,
  clearBackground,
  crossColor,
  onClear,
}: SearchBarTrailingProps) => {
  if (!loading && !hasText) {
    return null;
  }

  return (
    <View style={styles.trailing}>
      {loading && (
        <ActivityIndicator
          testID={`${testID}-loading`}
          size="small"
          color={iconColor}
          accessibilityRole="progressbar"
          accessibilityLabel="Loading"
        />
      )}
      {hasText && !disabled && (
        <Pressable
          testID={`${testID}-clear-button`}
          accessibilityRole="button"
          accessibilityLabel="Clear text"
          hitSlop={CLEAR_BUTTON_HIT_SLOP}
          onPress={onClear}
          style={({ pressed }) => isIOS && pressed && { opacity: IOS_PRESSED_OPACITY }}>
          <ClearIcon color={iconColor} backgroundColor={clearBackground} crossColor={crossColor} />
        </Pressable>
      )}
    </View>
  );
};
