import { useCallback, useEffect, useRef, useState } from 'react';
import { PopoverProps } from './Tooltip.types';

type UseOverlayOpenArgs = Required<Pick<PopoverProps, 'defaultOpen' | 'enterDelay' | 'leaveDelay' | 'disabled'>> &
  Pick<PopoverProps, 'open' | 'onOpenChange'>;

export const useOverlayOpen = ({ open, defaultOpen, onOpenChange, enterDelay, leaveDelay, disabled }: UseOverlayOpenArgs) => {
  const timerRef = useRef<ReturnType<typeof setTimeout>>();
  const [innerOpen, setInnerOpen] = useState(defaultOpen);

  const isControlled = open !== undefined;
  const isOpen = (isControlled ? open : innerOpen) && !disabled;

  useEffect(
    () => () => {
      if (timerRef.current !== undefined) {
        clearTimeout(timerRef.current);
      }
    },
    [],
  );

  const requestOpen = useCallback(
    (next: boolean) => {
      if (timerRef.current !== undefined) {
        clearTimeout(timerRef.current);
      }
      const apply = () => {
        if (!isControlled) {
          setInnerOpen(next);
        }
        onOpenChange?.(next);
      };
      const delay = next ? enterDelay : leaveDelay;

      if (delay > 0) {
        timerRef.current = setTimeout(apply, delay);
      } else {
        apply();
      }
    },
    [isControlled, onOpenChange, enterDelay, leaveDelay],
  );

  return { isOpen: !!isOpen, requestOpen };
};
