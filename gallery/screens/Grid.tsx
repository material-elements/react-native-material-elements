import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Box, Button, FlatGrid, Grid } from '../../src/packages/react-native-material-elements';
import { DemoBody, DemoLabel } from '../components/DemoLabel';
import { GalleryScreen } from '../components/GalleryScreen';
import { Readout } from '../components/Readout';
import { Section } from '../components/Section';
import { useGalleryColors } from '../GalleryContext';

const SIZES = [4, 6, 8, 12] as const;
const SPACING_STEP = 8;
const MAX_SPACING = 24;
const FLAT_ITEMS = Array.from({ length: 12 }, (_, index) => index + 1);

const Tile = ({ label, testID }: { label: string; testID?: string }) => {
  const colors = useGalleryColors();

  return (
    <Box testID={testID} sx={{ h: 40, bg: colors.chipSelected, r: 6, items: 'center', content: 'center' }}>
      <DemoBody>{label}</DemoBody>
    </Box>
  );
};

const GridScreen = () => {
  const colors = useGalleryColors();
  const [spacing, setSpacing] = React.useState(8);
  const [sizeIndex, setSizeIndex] = React.useState(1);
  const [columns, setColumns] = React.useState(3);
  const [selected, setSelected] = React.useState('none');
  const size = SIZES[sizeIndex];

  return (
    <GalleryScreen id="grid" title="Grid">
      <Section title="12 column layout" description="size 12, 4 + 8, 6 + 6 and 3 x 4">
        <Grid container spacing={8} testID="grid-layout">
          <Grid item size={12} testID="grid-item-full">
            <Tile label="12" />
          </Grid>
          <Grid item size={4} testID="grid-item-four">
            <Tile label="4" />
          </Grid>
          <Grid item size={8} testID="grid-item-eight">
            <Tile label="8" />
          </Grid>
          <Grid item size={6} testID="grid-item-half-a">
            <Tile label="6" />
          </Grid>
          <Grid item size={6} testID="grid-item-half-b">
            <Tile label="6" />
          </Grid>
          <Grid item size={3} testID="grid-item-quarter-a">
            <Tile label="3" />
          </Grid>
          <Grid item size={3} testID="grid-item-quarter-b">
            <Tile label="3" />
          </Grid>
          <Grid item size={3} testID="grid-item-quarter-c">
            <Tile label="3" />
          </Grid>
          <Grid item size={3} testID="grid-item-quarter-d">
            <Tile label="3" />
          </Grid>
        </Grid>
      </Section>

      <Section title="Column and row spacing" description="columnSpacing 16, rowSpacing 4 and gridInnerContainerStyles">
        <Grid container columnSpacing={16} rowSpacing={4} testID="grid-spacing-demo">
          {[1, 2, 3, 4].map(number => (
            <Grid
              item
              size={6}
              key={number}
              testID={`grid-spaced-item-${number}`}
              gridInnerContainerStyles={[styles.inner, { backgroundColor: colors.chip }]}>
              <DemoBody>{`Item ${number}`}</DemoBody>
            </Grid>
          ))}
        </Grid>
      </Section>

      <Section title="Controlled" description="Change the spacing and the size of the first item">
        <Grid container spacing={spacing} testID="grid-controlled">
          <Grid item size={size} testID="grid-controlled-first">
            <Tile label={`size ${size}`} />
          </Grid>
          <Grid item size={4} testID="grid-controlled-second">
            <Tile label="4" />
          </Grid>
          <Grid item size={4} testID="grid-controlled-third">
            <Tile label="4" />
          </Grid>
        </Grid>
        <View style={styles.buttons}>
          <Button
            testID="grid-spacing-dec"
            size="small"
            variation="outlined"
            label="-8"
            onPress={() => setSpacing(value => Math.max(0, value - SPACING_STEP))}
          />
          <Button
            testID="grid-spacing-inc"
            size="small"
            variation="outlined"
            label="+8"
            onPress={() => setSpacing(value => Math.min(MAX_SPACING, value + SPACING_STEP))}
          />
          <Button
            testID="grid-next-size"
            size="small"
            variation="outlined"
            label="Next size"
            onPress={() => setSizeIndex(index => (index + 1) % SIZES.length)}
          />
        </View>
        <Readout label="Spacing" value={spacing} testID="grid-spacing" />
        <Readout label="First item size" value={size} testID="grid-size" />
      </Section>

      <Section title="FlatGrid" description="A virtualized grid of square cells, switch the columns and press a cell">
        <FlatGrid
          key={columns}
          testID="grid-flat"
          data={FLAT_ITEMS}
          numColumns={columns}
          spacing={4}
          scrollEnabled={false}
          initialNumToRender={FLAT_ITEMS.length}
          renderItem={({ item }) => (
            <Pressable testID={`grid-flat-item-${item}`} style={styles.flatCell} onPress={() => setSelected(`item-${item}`)}>
              <Box sx={{ f: 1, bg: colors.chipSelected, r: 8, items: 'center', content: 'center' }}>
                <DemoBody>{String(item)}</DemoBody>
              </Box>
            </Pressable>
          )}
        />
        <Button
          testID="grid-flat-toggle-columns"
          size="small"
          variation="outlined"
          label={columns === 3 ? 'Use 4 columns' : 'Use 3 columns'}
          onPress={() => setColumns(value => (value === 3 ? 4 : 3))}
        />
        <DemoLabel>Cells are square: the height follows the width of the column.</DemoLabel>
        <Readout label="Columns" value={columns} testID="grid-flat-columns" />
        <Readout label="Selected cell" value={selected} testID="grid-flat-selected" />
      </Section>
    </GalleryScreen>
  );
};

const styles = StyleSheet.create({
  inner: { padding: 12, borderRadius: 6 },
  buttons: { flexDirection: 'row', gap: 8, flexWrap: 'wrap' },
  flatCell: { flex: 1 },
});

export default GridScreen;
