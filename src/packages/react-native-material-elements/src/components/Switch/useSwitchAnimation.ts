import { useEffect, useRef } from 'react';
import { Animated } from 'react-native';
import { SwitchProps } from './Switch.types';

const SCALE_DURATION = 150;

type DurationArgs = Pick<SwitchProps, 'toggleDuration' | 'toggleWrapperBgDuration'> & {
  overrideToggle?: boolean;
  overrideBg?: boolean;
  themeToggleDuration?: number;
  themeBgDuration?: number;
};

export const getToggleDuration = ({ overrideToggle = false, toggleDuration = 220, themeToggleDuration }: DurationArgs) =>
  overrideToggle ? toggleDuration : themeToggleDuration ?? toggleDuration;

export const getBgDuration = ({
  overrideBg = false,
  toggleDuration = 220,
  toggleWrapperBgDuration = 200,
  themeBgDuration,
}: DurationArgs) => (overrideBg ? toggleDuration : themeBgDuration ?? toggleWrapperBgDuration);

type UseSwitchAnimationArgs = Pick<SwitchProps, 'isActive' | 'size' | 'type'> & {
  reduceMotion: boolean;
  toggleDuration: number;
  bgDuration: number;
};

export const useSwitchAnimation = ({
  isActive,
  size,
  type,
  reduceMotion,
  toggleDuration,
  bgDuration,
}: UseSwitchAnimationArgs) => {
  const thumbPosition = useRef(new Animated.Value(0)).current;
  const trackColorProgress = useRef(new Animated.Value(0)).current;
  const thumbStretch = useRef(new Animated.Value(0)).current;

  // The animation only restarts when the state changes, so the latest durations are read from a ref.
  const latest = useRef({ reduceMotion, toggleDuration, bgDuration });
  latest.current = { reduceMotion, toggleDuration, bgDuration };

  useEffect(() => {
    const { reduceMotion: reduced, toggleDuration: toggle, bgDuration: bg } = latest.current;
    const toValue = isActive ? 1 : 0;
    const scaleDuration = reduced ? 0 : SCALE_DURATION;

    Animated.parallel([
      Animated.timing(thumbPosition, { toValue, duration: reduced ? 0 : toggle, useNativeDriver: true }),
      Animated.timing(trackColorProgress, { toValue, duration: reduced ? 0 : bg, useNativeDriver: true }),
      Animated.sequence([
        Animated.timing(thumbStretch, { toValue: 1, duration: scaleDuration, useNativeDriver: true }),
        Animated.timing(thumbStretch, { toValue: 0, duration: scaleDuration, useNativeDriver: true }),
      ]),
    ]).start();
  }, [isActive, size, type, thumbPosition, trackColorProgress, thumbStretch]);

  return { thumbPosition, trackColorProgress, thumbStretch };
};
