import React from 'react';
import { View } from 'react-native';
import { useAnnounceForAccessibility } from '../../hooks/useAnnounceForAccessibility';
import { useDesign } from '../../libraries';
import { AlertProps } from './Alert.types';
import { AlertIOS } from './AlertIOS';
import { AlertMaterial } from './AlertMaterial';

export const Alert = React.forwardRef<View, AlertProps>(({ design: designProp, ...props }, ref) => {
  const design = useDesign(designProp);

  useAnnounceForAccessibility([props.title, props.subTitle].filter(Boolean).join('. '));

  if (design === 'ios') {
    return <AlertIOS ref={ref} design={design} {...props} />;
  }

  return <AlertMaterial ref={ref} {...props} />;
});

Alert.displayName = 'Alert';
