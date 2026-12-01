import React, { forwardRef } from 'react';
import { View } from 'react-native';
import { GridProps } from './Grid.types';
import { GridContainerView, GridItemView } from './GridViews';

export * from './Grid.types';

export const Grid = forwardRef<View, GridProps>((props, ref) => {
  if (props.item) {
    return <GridItemView {...props} ref={ref} />;
  }
  if (props.container) {
    return <GridContainerView {...props} ref={ref} />;
  }
  console.warn('Grid container or grid item is not defined');
  return null;
});
