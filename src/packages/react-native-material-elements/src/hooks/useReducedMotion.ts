import { useEffect, useRef, useState } from 'react';
import { AccessibilityInfo } from 'react-native';

/**
 * Returns `true` when the user enabled "Reduce Motion" in the OS accessibility settings.
 * Components should skip or shorten animations (use `duration: 0`) when it is `true`.
 */
export const useReducedMotion = (): boolean => {
  const [reduceMotion, setReduceMotion] = useState(false);
  const current = useRef(false);

  useEffect(() => {
    let mounted = true;

    // Skip no-op updates so the (default) "motion allowed" case never re-renders consumers.
    const update = (enabled: boolean) => {
      if (mounted && enabled !== current.current) {
        current.current = enabled;
        setReduceMotion(enabled);
      }
    };

    AccessibilityInfo.isReduceMotionEnabled?.()
      .then(update)
      .catch(() => undefined);

    const subscription = AccessibilityInfo.addEventListener?.('reduceMotionChanged', update);

    return () => {
      mounted = false;
      subscription?.remove?.();
    };
  }, []);

  return reduceMotion;
};
