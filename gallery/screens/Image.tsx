import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Box, Button, Image, ImageList, ImageListItem } from '../../src/packages/react-native-material-elements';
import { DemoLabel } from '../components/DemoLabel';
import { GalleryScreen } from '../components/GalleryScreen';
import { Readout } from '../components/Readout';
import { Section } from '../components/Section';
import { sampleImageList, sampleImages } from '../sampleImages';

const VARIATIONS = ['square', 'rounded', 'rounded-sm', 'rounded-md', 'rounded-lg', 'rounded-xl'] as const;
const RESIZE_MODES = ['cover', 'contain', 'stretch'] as const;
const LIST_ITEMS = [0, 1, 2, 3, 4, 5].map(index => ({ index, source: sampleImageList[index % sampleImageList.length] }));

const ImageScreen = () => {
  const [loaded, setLoaded] = React.useState(false);
  const [pressCount, setPressCount] = React.useState(0);
  const [columns, setColumns] = React.useState(2);
  const [selected, setSelected] = React.useState('none');

  return (
    <GalleryScreen id="image" title="Image">
      <Section title="Variations" description="Corner radius. The iOS design rounds the default image by 10, variation wins">
        <View style={styles.row}>
          <View style={styles.item}>
            <Image testID="image-default" source={sampleImages.sunset} size={72} />
            <DemoLabel>default</DemoLabel>
          </View>
          {VARIATIONS.map((variation, index) => (
            <View key={variation} style={styles.item}>
              <Image
                testID={`image-variation-${variation}`}
                source={sampleImageList[index % sampleImageList.length]}
                size={72}
                variation={variation}
              />
              <DemoLabel>{variation}</DemoLabel>
            </View>
          ))}
        </View>
      </Section>

      <Section title="Sizes and resize modes">
        <View style={styles.row}>
          <View style={styles.item}>
            <Image testID="image-size" source={sampleImages.ocean} size={64} />
            <DemoLabel>size 64</DemoLabel>
          </View>
          <View style={styles.item}>
            <Image testID="image-wide" source={sampleImages.forest} width={160} height={72} />
            <DemoLabel>160 x 72</DemoLabel>
          </View>
          <View style={styles.item}>
            <Image testID="image-opacity" source={sampleImages.grape} size={64} opacity={0.4} />
            <DemoLabel>opacity 0.4</DemoLabel>
          </View>
        </View>
        <View style={styles.row}>
          {RESIZE_MODES.map((mode, index) => (
            <View key={mode} style={styles.item}>
              <Image
                testID={`image-resize-${mode}`}
                source={sampleImageList[index]}
                width={96}
                height={48}
                resizeMode={mode}
                variation="square"
              />
              <DemoLabel>{mode}</DemoLabel>
            </View>
          ))}
        </View>
      </Section>

      <Section title="Fill a container" description="expandToFill ignores the size and fills the parent">
        <Box testID="image-fill-container" sx={{ w: 200, h: 100 }}>
          <Image testID="image-fill" source={sampleImages.sunset} expandToFill />
        </Box>
      </Section>

      <Section title="Events" description="onLoad and pressing an image">
        <View style={styles.row}>
          <Image testID="image-onload" source={sampleImages.ocean} size={64} onLoad={() => setLoaded(true)} />
          <Pressable testID="image-press" onPress={() => setPressCount(count => count + 1)}>
            <Image source={sampleImages.grape} size={64} variation="rounded-md" />
          </Pressable>
        </View>
        <Readout label="Loaded" value={loaded ? 'yes' : 'no'} testID="image-loaded" />
        <Readout label="Presses" value={pressCount} testID="image-press-count" />
      </Section>

      <Section title="ImageList" description="A wrapping grid of ImageListItem, switch the number of columns">
        <ImageList testID="image-list" scrollEnabled={false} style={styles.list}>
          {LIST_ITEMS.map(({ index, source }) => (
            <ImageListItem
              key={`${columns}-${index}`}
              testID={`image-list-item-${index}`}
              index={index}
              items={columns}
              itemSpace={4}
              itemBottomSpace={4}>
              <Pressable testID={`image-list-press-${index}`} onPress={() => setSelected(`item-${index}`)}>
                <Image
                  testID={`image-list-image-${index}`}
                  source={source}
                  sx={{ w: '100%' }}
                  height={columns === 2 ? 110 : 80}
                />
              </Pressable>
            </ImageListItem>
          ))}
        </ImageList>
        <Button
          testID="image-list-toggle-columns"
          size="small"
          variation="outlined"
          label={columns === 2 ? 'Use 3 columns' : 'Use 2 columns'}
          onPress={() => setColumns(value => (value === 2 ? 3 : 2))}
        />
        <Readout label="Columns" value={columns} testID="image-list-columns" />
        <Readout label="Selected item" value={selected} testID="image-list-selected" />
      </Section>
    </GalleryScreen>
  );
};

const styles = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'flex-end', gap: 14 },
  item: { alignItems: 'center', gap: 6 },
  list: { width: '100%' },
});

export default ImageScreen;
