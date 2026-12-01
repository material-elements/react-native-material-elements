import React from 'react';
import { View } from 'react-native';
import { Text } from '../Typography';
import { BannerPalette, styles } from './Banner.styles';
import { BannerProps } from './Banner.types';

type BannerContentProps = Pick<BannerProps, 'title' | 'message' | 'children' | 'titleStyle' | 'messageStyle'> & {
  palette: BannerPalette;
};

export const BannerContent: React.FC<BannerContentProps> = ({ title, message, children, titleStyle, messageStyle, palette }) => (
  <View style={styles.content}>
    {title ? (
      <Text accessibilityRole="header" style={[palette.title, styles.title, titleStyle]}>
        {title}
      </Text>
    ) : null}
    {message ? <Text style={[palette.message, messageStyle]}>{message}</Text> : null}
    {children}
  </View>
);
