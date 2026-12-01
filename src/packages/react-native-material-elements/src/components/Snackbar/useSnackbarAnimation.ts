import { useCallback, useEffect, useRef } from 'react';
import { Animated } from 'react-native';
import { useReducedMotion } from '../../hooks';
import { SnackbarPosition } from './Snackbar.types';
import { createSnackbarAnimation, getHiddenTranslateY, getVisibleTranslateY } from './Snackbar.utils';

const AUTO_HIDE_DELAY = 500;

type UseSnackbarAnimationArgs = {
  position: SnackbarPosition;
  extraSpace: number;
  rootHeight?: number;
  autoHide: boolean;
  configAutoHide?: boolean;
  onHidden: () => void;
};

export const useSnackbarAnimation = ({
  position,
  extraSpace,
  rootHeight,
  autoHide,
  configAutoHide,
  onHidden,
}: UseSnackbarAnimationArgs) => {
  const reduceMotion = useReducedMotion();
  const opacityValue = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(getHiddenTranslateY(position))).current;
  const autoHideRef = useRef(autoHide);

  useEffect(() => {
    autoHideRef.current = configAutoHide || autoHide;
  }, [autoHide, configAutoHide]);

  useEffect(() => {
    translateY.setValue(getHiddenTranslateY(position));
  }, [position, translateY]);

  const hideAnimation = useCallback(() => {
    createSnackbarAnimation(opacityValue, translateY, 0, getHiddenTranslateY(position, rootHeight), reduceMotion).start(
      ({ finished }) => {
        if (finished) {
          onHidden();
        }
      },
    );
  }, [opacityValue, translateY, position, rootHeight, reduceMotion, onHidden]);

  const startAnimation = useCallback(() => {
    createSnackbarAnimation(
      opacityValue,
      translateY,
      1,
      getVisibleTranslateY(position, extraSpace, rootHeight),
      reduceMotion,
    ).start(({ finished }) => {
      if (finished && autoHideRef.current) {
        setTimeout(hideAnimation, AUTO_HIDE_DELAY);
      }
    });
  }, [opacityValue, translateY, position, extraSpace, rootHeight, reduceMotion, hideAnimation]);

  return { opacityValue, translateY, startAnimation, hideAnimation };
};
