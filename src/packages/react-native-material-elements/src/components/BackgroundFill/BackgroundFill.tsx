import React from 'react';
import { Image, ImageProps, View, ViewProps, ViewStyle } from 'react-native';
import { useRestyle } from '../../hooks';
import { StyledProps } from '../../libraries/style/styleTypes';
import { Design } from '../../libraries/themes/design';
import { styles } from './BackgroundFill.styles';

export interface BackgroundFillProps extends ViewProps, StyledProps {
  image?: ImageProps;
  overlay?: boolean;
  overlayStyle?: ViewStyle;
  contentContainerStyle?: ViewStyle;
  /**
   * Visual language used by the components. BackgroundFill is purely structural so it has no visual effect,
   * the prop is accepted and not forwarded to the native view.
   */
  design?: Design;
}

export const BackgroundFill = React.forwardRef<View, BackgroundFillProps>(
  ({ style, image, overlay, overlayStyle, children, contentContainerStyle, design: _design, ...props }, ref) => {
    const { style: imageStyles, ...restImageProps } = image || {};
    const { getStyleFromProps } = useRestyle(restImageProps);

    return (
      <View style={[styles.container, getStyleFromProps(), style]} {...props} ref={ref}>
        {children ? <View style={[styles.contentContainer, contentContainerStyle]}>{children}</View> : null}
        {overlay ? <View style={[styles.overlay, overlayStyle]} /> : null}
        {image ? <Image style={[styles.image, imageStyles]} {...restImageProps} /> : null}
      </View>
    );
  },
);
