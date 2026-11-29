import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Avatar, Button } from '../../src/packages/react-native-material-elements';
import { DemoLabel } from '../components/DemoLabel';
import { GalleryScreen } from '../components/GalleryScreen';
import { Readout } from '../components/Readout';
import { Section } from '../components/Section';
import { sampleImageList, sampleImages } from '../sampleImages';

const VARIATIONS = ['square', 'rounded', 'rounded-sm', 'rounded-md', 'rounded-lg', 'rounded-xl'] as const;
const SIZES = [24, 40, 56, 80];
const RESIZE_STEPS = [32, 48, 64, 96];

const AvatarScreen = () => {
  const [lastPressed, setLastPressed] = React.useState('none');
  const [pressCount, setPressCount] = React.useState(0);
  const [sizeIndex, setSizeIndex] = React.useState(1);

  const press = (name: string) => () => {
    setLastPressed(name);
    setPressCount(count => count + 1);
  };

  return (
    <GalleryScreen id="avatar" title="Avatar">
      <Section title="Sizes">
        <View style={styles.row}>
          {SIZES.map((size, index) => (
            <View key={size} style={styles.item}>
              <Avatar testID={`avatar-size-${size}`} source={sampleImageList[index]} size={size} variation="rounded" />
              <DemoLabel>{size}</DemoLabel>
            </View>
          ))}
        </View>
      </Section>

      <Section title="Variations" description="The iOS design always renders a circle and ignores the variation">
        <View style={styles.row}>
          {VARIATIONS.map((variation, index) => (
            <View key={variation} style={styles.item}>
              <Avatar
                testID={`avatar-variation-${variation}`}
                source={sampleImageList[index % sampleImageList.length]}
                size={56}
                variation={variation}
              />
              <DemoLabel>{variation}</DemoLabel>
            </View>
          ))}
        </View>
      </Section>

      <Section title="Pressable" description="Avatars are not interactive, wrap them in a Pressable">
        <View style={styles.row}>
          <Pressable testID="avatar-press-ocean" onPress={press('ocean')}>
            <Avatar source={sampleImages.ocean} size={56} variation="rounded" />
          </Pressable>
          <Pressable testID="avatar-press-forest" onPress={press('forest')}>
            <Avatar source={sampleImages.forest} size={56} variation="rounded-md" />
          </Pressable>
        </View>
        <Readout label="Last pressed" value={lastPressed} testID="avatar-last-pressed" />
        <Readout label="Presses" value={pressCount} testID="avatar-press-count" />
      </Section>

      <Section title="Resizable" description="Cycles through the sizes">
        <Avatar testID="avatar-resizable" source={sampleImages.grape} size={RESIZE_STEPS[sizeIndex]} variation="rounded" />
        <Button
          testID="avatar-resize"
          size="small"
          variation="outlined"
          label="Next size"
          onPress={() => setSizeIndex(index => (index + 1) % RESIZE_STEPS.length)}
        />
        <Readout label="Size" value={RESIZE_STEPS[sizeIndex]} testID="avatar-size-value" />
      </Section>

      <Section title="Group and custom styles">
        <View style={styles.group}>
          {sampleImageList.map((source, index) => (
            <View key={index} style={index > 0 && styles.overlap}>
              <Avatar
                testID={`avatar-group-${index}`}
                source={source}
                size={48}
                variation="rounded"
                sx={{ bWidth: 2, bColor: '#FFFFFF' }}
              />
            </View>
          ))}
        </View>
        <View style={styles.row}>
          <View style={styles.item}>
            <Avatar testID="avatar-faded" source={sampleImages.sunset} size={56} variation="rounded" sx={{ o: 0.5 }} />
            <DemoLabel>opacity 0.5</DemoLabel>
          </View>
          <View style={styles.item}>
            <Avatar testID="avatar-placeholder" size={56} variation="rounded" sx={{ bg: '#9E9E9E' }} />
            <DemoLabel>no source</DemoLabel>
          </View>
        </View>
      </Section>
    </GalleryScreen>
  );
};

const styles = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'flex-end', gap: 16 },
  item: { alignItems: 'center', gap: 6 },
  group: { flexDirection: 'row' },
  overlap: { marginLeft: -14 },
});

export default AvatarScreen;
