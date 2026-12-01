import React from 'react';
import { StyleProp, Text, TextStyle, View } from 'react-native';
import { useThemedProps } from '../../hooks';
import { useDesign, useIOSColors, useThemeColorsSelector } from '../../libraries';
import { generateElementStyles } from '../../utils';
import {
  getConnectorStyles,
  getDescriptionStyles,
  getItemSpacingStyles,
  getMarkerStyles,
  getStatusColor,
  getTimestampStyles,
  getTitleStyles,
  styles,
} from './Timeline.styles';
import { TimelineItem, TimelineProps } from './Timeline.types';

type Palette = Parameters<typeof getTitleStyles>[0];

interface TimelineRowProps
  extends Pick<TimelineProps, 'itemStyle' | 'connectorStyle' | 'titleStyle' | 'descriptionStyle' | 'timestampStyle'> {
  item: TimelineItem;
  isLast: boolean;
  palette: Palette;
  testID: string;
}

const isTextNode = (node: React.ReactNode): node is string | number => typeof node === 'string' || typeof node === 'number';

const getAccessibilityLabel = ({ title, description, timestamp, accessibilityLabel }: TimelineItem) =>
  accessibilityLabel ?? [title, description, timestamp].filter(isTextNode).join(', ');

const TimelineText = ({ node, style, testID }: { node: React.ReactNode; style: StyleProp<TextStyle>; testID: string }) => {
  if (node === undefined || node === null || node === false || node === '') {
    return null;
  }

  return isTextNode(node) ? (
    <Text testID={testID} style={style}>
      {node}
    </Text>
  ) : (
    <View testID={testID}>{node}</View>
  );
};

const TimelineRow = ({
  item,
  isLast,
  palette,
  testID,
  itemStyle,
  connectorStyle,
  titleStyle,
  descriptionStyle,
  timestampStyle,
}: TimelineRowProps) => {
  const { icon } = useThemedProps({ icon: item.icon });
  const color = getStatusColor({ ...palette, status: item.status ?? 'default' });

  return (
    <View
      testID={testID}
      accessible
      accessibilityLabel={getAccessibilityLabel(item)}
      style={[styles.item, getItemSpacingStyles({ isLast }), itemStyle]}>
      <View style={styles.rail}>
        <View
          testID={`${testID}-marker`}
          style={[styles.marker, getMarkerStyles({ hasIcon: !!icon, color, isIOS: palette.isIOS })]}>
          {icon}
        </View>
        {!isLast && (
          <View testID={`${testID}-connector`} style={[styles.connector, getConnectorStyles(palette), connectorStyle]} />
        )}
      </View>
      <View style={styles.content}>
        <TimelineText node={item.title} testID={`${testID}-title`} style={[getTitleStyles(palette), titleStyle]} />
        <TimelineText
          node={item.description}
          testID={`${testID}-description`}
          style={[getDescriptionStyles(palette), descriptionStyle]}
        />
        <TimelineText
          node={item.timestamp}
          testID={`${testID}-timestamp`}
          style={[getTimestampStyles(palette), timestampStyle]}
        />
      </View>
    </View>
  );
};

export const Timeline = React.forwardRef<View, TimelineProps>(
  (
    {
      items,
      style,
      sx,
      itemStyle,
      connectorStyle,
      titleStyle,
      descriptionStyle,
      timestampStyle,
      design,
      testID = 'timeline',
      ...props
    },
    ref,
  ) => {
    const colors = useThemeColorsSelector();
    const iosColors = useIOSColors();
    const isIOS = useDesign(design) === 'ios';
    const palette = { colors, iosColors, isIOS };

    return (
      <View accessibilityRole="list" {...props} ref={ref} testID={testID} style={[style, sx && generateElementStyles(sx)]}>
        {items.map((item, index) => (
          <TimelineRow
            key={item.key ?? index}
            item={item}
            isLast={index === items.length - 1}
            palette={palette}
            testID={`${testID}-item-${item.testID ?? index}`}
            itemStyle={itemStyle}
            connectorStyle={connectorStyle}
            titleStyle={titleStyle}
            descriptionStyle={descriptionStyle}
            timestampStyle={timestampStyle}
          />
        ))}
      </View>
    );
  },
);

Timeline.displayName = 'Timeline';
