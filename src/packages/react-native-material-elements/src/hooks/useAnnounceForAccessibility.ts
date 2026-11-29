import { useEffect } from 'react';
import { AccessibilityInfo, Platform } from 'react-native';

/**
 * Announces `message` to screen readers whenever it changes while `enabled` is `true`.
 * Android announces `accessibilityLiveRegion` changes on its own, so the explicit announcement is limited to iOS
 * to avoid reading the message twice.
 */
export const useAnnounceForAccessibility = (message: string | undefined, enabled = true): void => {
  useEffect(() => {
    if (enabled && message && Platform.OS === 'ios') {
      AccessibilityInfo.announceForAccessibility?.(message);
    }
  }, [message, enabled]);
};
