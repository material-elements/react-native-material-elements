import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Box, Button, Container } from '../../src/packages/react-native-material-elements';
import { DemoLabel } from '../components/DemoLabel';
import { GalleryScreen } from '../components/GalleryScreen';
import { Readout } from '../components/Readout';
import { Section } from '../components/Section';
import { useGalleryColors } from '../GalleryContext';

const SIZES = [40, 56, 72];
const MAX_WIDTHS = [undefined, 'xs', 'sm', 'md', 'lg', 'xl'] as const;

const BoxScreen = () => {
  const colors = useGalleryColors();
  const [row, setRow] = React.useState(false);
  const [sizeIndex, setSizeIndex] = React.useState(0);
  const [maxWidthIndex, setMaxWidthIndex] = React.useState(0);
  const [gutters, setGutters] = React.useState(true);
  const [outerWidth, setOuterWidth] = React.useState(0);
  const [innerWidth, setInnerWidth] = React.useState(0);

  const size = SIZES[sizeIndex];
  const maxWidth = MAX_WIDTHS[maxWidthIndex];
  const widthPercent = outerWidth ? Math.round((innerWidth / outerWidth) * 100) : 0;
  const fill = colors.chipSelected;

  return (
    <GalleryScreen id="box" title="Box">
      <Section title="Sizes, colors and radius" description="Styles come from sx, no design specific styling">
        <View style={styles.row}>
          <Box testID="box-basic" sx={{ w: 56, h: 56, bg: fill }} />
          <Box testID="box-rounded" sx={{ w: 56, h: 56, bg: fill, r: 12 }} />
          <Box testID="box-circle" sx={{ w: 56, h: 56, bg: fill, r: 28 }} />
          <Box testID="box-border" sx={{ w: 56, h: 56, bWidth: 3, bColor: fill, r: 8 }} />
          <Box testID="box-opacity" sx={{ w: 56, h: 56, bg: fill, o: 0.4, r: 8 }} />
        </View>
      </Section>

      <Section title="Shadow" description="sColor, sOffset, sOpacity, sRadius and elevation">
        <Box
          testID="box-shadow"
          sx={{
            w: 120,
            h: 64,
            bg: colors.surface,
            r: 10,
            sColor: '#000000',
            sOffset: { width: 0, height: 3 },
            sOpacity: 0.3,
            sRadius: 4,
            e: 6,
          }}
        />
      </Section>

      <Section title="Layout" description="sx and flat style props. Toggle the direction and the size">
        <Box
          testID="box-layout"
          sx={{ fDirection: row ? 'row' : 'column', gap: 8, items: 'center', p: 12, bg: colors.chip, r: 10 }}>
          <Box testID="box-layout-a" sx={{ w: size, h: size, bg: fill, r: 8 }} />
          <Box testID="box-layout-b" sx={{ w: size, h: size, bg: fill, r: 8, o: 0.7 }} />
          <Box testID="box-layout-c" sx={{ w: size, h: size, bg: fill, r: 8, o: 0.4 }} />
        </Box>
        <View style={styles.buttons}>
          <Button
            testID="box-toggle-direction"
            size="small"
            variation="outlined"
            label="Toggle direction"
            onPress={() => setRow(value => !value)}
          />
          <Button
            testID="box-next-size"
            size="small"
            variation="outlined"
            label="Next size"
            onPress={() => setSizeIndex(index => (index + 1) % SIZES.length)}
          />
        </View>
        <Readout label="Direction" value={row ? 'row' : 'column'} testID="box-direction" />
        <Readout label="Child size" value={size} testID="box-size" />
      </Section>

      <Section title="Spacing and nesting" description="Padding, margin, flex and justify content">
        <Box testID="box-nested" sx={{ p: 12, bg: colors.chip, r: 10 }}>
          <Box sx={{ fDirection: 'row', content: 'space-between', mb: 8 }}>
            <Box sx={{ w: 40, h: 40, bg: fill, r: 6 }} />
            <Box sx={{ w: 40, h: 40, bg: fill, r: 6 }} />
            <Box sx={{ w: 40, h: 40, bg: fill, r: 6 }} />
          </Box>
          <Box sx={{ fDirection: 'row', gap: 8 }}>
            <Box sx={{ f: 1, h: 32, bg: fill, r: 6 }} />
            <Box sx={{ f: 2, h: 32, bg: fill, r: 6, o: 0.6 }} />
          </Box>
        </Box>
      </Section>

      <Section title="Animated view" description="animatedView renders an Animated.View">
        <Box testID="box-animated" animatedView sx={{ w: 56, h: 56, bg: fill, r: 8 }} />
      </Section>

      <Section title="Container" description="Centers its content and limits the width as a share of the parent">
        <View
          testID="box-container-parent"
          style={styles.containerParent}
          onLayout={event => setOuterWidth(event.nativeEvent.layout.width)}>
          <Container
            testID="box-container"
            maxWidth={maxWidth}
            disableGutters={!gutters}
            style={[styles.container, { backgroundColor: colors.chip }]}
            onLayout={event => setInnerWidth(event.nativeEvent.layout.width)}>
            <Box sx={{ h: 40, bg: fill, r: 6 }} />
          </Container>
        </View>
        <DemoLabel>The bar inside the container shrinks by the gutters (10 on each side).</DemoLabel>
        <View style={styles.buttons}>
          <Button
            testID="box-container-next-width"
            size="small"
            variation="outlined"
            label="Next maxWidth"
            onPress={() => setMaxWidthIndex(index => (index + 1) % MAX_WIDTHS.length)}
          />
          <Button
            testID="box-container-toggle-gutters"
            size="small"
            variation="outlined"
            label="Toggle gutters"
            onPress={() => setGutters(value => !value)}
          />
        </View>
        <Readout label="maxWidth" value={maxWidth ?? 'none'} testID="box-container-max-width" />
        <Readout label="Gutters" value={gutters ? 'on' : 'off'} testID="box-container-gutters" />
        <Readout label="Width (% of parent)" value={`${widthPercent}%`} testID="box-container-width" />
      </Section>
    </GalleryScreen>
  );
};

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, flexWrap: 'wrap' },
  buttons: { flexDirection: 'row', gap: 8, flexWrap: 'wrap' },
  containerParent: { width: '100%' },
  container: { borderRadius: 8 },
});

export default BoxScreen;
