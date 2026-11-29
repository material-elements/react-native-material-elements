import React from 'react';
import { ActivityIndicator } from 'react-native';
import { Theme } from '../../libraries/types';
import { Design } from '../../libraries/themes/design';
import { VariantTypes } from '../../utils';

export interface ActivityIndicatorProps extends React.ComponentPropsWithRef<typeof ActivityIndicator> {
  variant?: VariantTypes;
  switchMode?: boolean;
  /**
   * Visual design of the component. `ios` renders the iOS spinner: the native one on iOS, a drawn 12-spoke one on other platforms.
   * Takes precedence over the ThemeProvider `design`.
   */
  design?: Design;
}
export interface GetActivityIndicatorColor extends Pick<ActivityIndicatorProps, 'variant' | 'switchMode'> {
  colors: Theme;
}
