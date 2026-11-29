import React from 'react';
import { Animated, ImageStyle, Image as RnImage } from 'react-native';
import { useRestyle } from '../../hooks';
import { useDesign } from '../../libraries';
import { generateElementStyles } from '../../utils';
import { generateImageRadiusStyles, imageIOSStyles, imageStyles } from './Image.styles';
import { ImageProps } from './Image.types';

export const Image = React.forwardRef<RnImage, ImageProps>(
  ({ size, variation, style, sx, width, height, expandToFill = false, design, ...props }, ref) => {
    const { getStyleFromProps } = useRestyle(props);
    const isIOS = useDesign(design) === 'ios';

    return (
      <Animated.Image
        ref={ref}
        style={[
          imageStyles({ expandToFill, size, height, width }),
          ...(isIOS ? [imageIOSStyles] : []),
          variation && generateImageRadiusStyles(variation),
          sx && (generateElementStyles(sx) as ImageStyle),
          getStyleFromProps(),
          style,
        ]}
        accessibilityRole="image"
        accessible={Boolean(props.accessibilityLabel ?? props.alt) || undefined}
        {...props}
      />
    );
  },
);

Image.displayName = 'Image';
