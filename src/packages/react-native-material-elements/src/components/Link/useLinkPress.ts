import { useCallback, useState } from 'react';
import { GestureResponderEvent, Linking } from 'react-native';
import { LinkProps } from './Link.types';

type UseLinkPressParams = Pick<LinkProps, 'href' | 'onPress' | 'onOpenError' | 'onPressIn' | 'onPressOut'>;

export const useLinkPress = ({ href, onPress, onOpenError, onPressIn, onPressOut }: UseLinkPressParams) => {
  const [pressed, setPressed] = useState(false);

  const handlePress = useCallback(
    async (event: GestureResponderEvent) => {
      if (onPress) {
        onPress(event);
        return;
      }
      try {
        await Linking.openURL(href as string);
      } catch (error) {
        onOpenError?.(error);
      }
    },
    [onPress, href, onOpenError],
  );

  const handlePressIn = useCallback(
    (event: GestureResponderEvent) => {
      setPressed(true);
      onPressIn?.(event);
    },
    [onPressIn],
  );

  const handlePressOut = useCallback(
    (event: GestureResponderEvent) => {
      setPressed(false);
      onPressOut?.(event);
    },
    [onPressOut],
  );

  return { pressed, handlePress, handlePressIn, handlePressOut };
};
