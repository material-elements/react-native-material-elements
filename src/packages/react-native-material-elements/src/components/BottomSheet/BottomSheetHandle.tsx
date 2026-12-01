import React from 'react';
import { AccessibilityActionEvent, View } from 'react-native';
import { useIOSColors, useThemeColorsSelector } from '../../libraries';
import { iosHandleStyle, materialHandleStyle, styles } from './BottomSheet.styles';

const HANDLE_ACTIONS = [{ name: 'increment' }, { name: 'decrement' }];
const HANDLE_HIT_SLOP = { top: 20, bottom: 20, left: 6, right: 6 };
const SNAP_STEPS: Record<string, number> = { increment: 1, decrement: -1 };

interface BottomSheetHandleProps {
  isIOS: boolean;
  testID: string;
  showHandle?: boolean;
  onStep: (delta: number) => void;
}

export const BottomSheetHandle: React.FC<BottomSheetHandleProps> = ({ isIOS, testID, showHandle = true, onStep }) => {
  const colors = useThemeColorsSelector();
  const iosColors = useIOSColors();

  if (!showHandle) {
    return null;
  }

  const onAccessibilityAction = ({ nativeEvent }: AccessibilityActionEvent) => {
    const step = SNAP_STEPS[nativeEvent.actionName];
    if (step) {
      onStep(step);
    }
  };

  return (
    <View
      testID={`${testID}-handle`}
      accessible
      accessibilityRole="adjustable"
      accessibilityLabel="Drag handle"
      accessibilityHint="Swipe up or down to resize the sheet"
      hitSlop={HANDLE_HIT_SLOP}
      accessibilityActions={HANDLE_ACTIONS}
      onAccessibilityAction={onAccessibilityAction}
      style={[isIOS ? styles.iosHandle : styles.materialHandle, isIOS ? iosHandleStyle(iosColors) : materialHandleStyle(colors)]}
    />
  );
};
