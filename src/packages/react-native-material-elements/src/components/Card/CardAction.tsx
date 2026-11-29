import React from 'react';
import { View } from 'react-native';
import { useDesign } from '../../libraries';
import { BaseButton } from '../Button/BaseButton';
import { cardActionIOSStyles } from './Card.styles';
import { CardActionProps } from './Card.types';

export const CardAction = React.forwardRef<View, CardActionProps>(({ children, design, style, ...props }, ref) => {
  const isIOS = useDesign(design) === 'ios';

  return (
    <BaseButton ref={ref} design={design} style={isIOS ? [cardActionIOSStyles, style] : style} {...props}>
      {children}
    </BaseButton>
  );
});
