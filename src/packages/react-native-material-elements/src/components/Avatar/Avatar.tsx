import React from 'react';
import { ImageStyle, Image as RnImage, StyleSheet, View } from 'react-native';
import { useDesign, useIOSColors } from '../../libraries';
import { iosRadius } from '../../libraries/themes/design';
import { generateElementStyles } from '../../utils';
import { Box } from '../Box';
import { Image } from '../Image';
import { ImageProps } from '../types';

export interface AvatarProps extends ImageProps {}

export const Avatar = React.forwardRef<RnImage, AvatarProps>(({ size, design, style, sx, ...props }, ref) => {
  const isIOS = useDesign(design) === 'ios';
  const iosColors = useIOSColors();

  return (
    <View>
      <Box style={styles.container}>
        {isIOS ? (
          <Image
            ref={ref}
            size={size}
            design={design}
            style={[
              { backgroundColor: iosColors.gray5 },
              styles.iosImage,
              sx && (generateElementStyles(sx) as ImageStyle),
              style,
            ]}
            {...props}
          />
        ) : (
          <Image ref={ref} size={size} style={style} sx={sx} {...props} />
        )}
      </Box>
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    alignSelf: 'flex-start',
  },
  iosImage: {
    borderRadius: iosRadius.pill,
    overflow: 'hidden',
  },
});

Avatar.displayName = 'Avatar';
