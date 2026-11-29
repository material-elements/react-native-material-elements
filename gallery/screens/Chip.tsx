import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Button, Chip, Text } from '../../src/packages/react-native-material-elements';
import { GalleryScreen } from '../components/GalleryScreen';
import { Readout } from '../components/Readout';
import { Section } from '../components/Section';

type ChipColor = 'primary' | 'secondary' | 'success' | 'error' | 'info' | 'warning' | 'gray' | 'lightGray';

const COLORS: ChipColor[] = ['primary', 'secondary', 'success', 'error', 'info', 'warning', 'gray', 'lightGray'];
const FILTERS = ['Music', 'Movies', 'Books', 'Games'];
const INITIAL_TAGS = ['React', 'Native', 'Material'];

const Glyph = ({ char }: { char: string }) => <Text>{char}</Text>;

interface DemoProps {
  /** Section id, the readouts are `chip-<id>-last` and `chip-<id>-count` */
  id: string;
  title: string;
  description?: string;
  children: (press: (key: string) => () => void) => React.ReactNode;
}

/** A section that shows which of its chips was pressed last and how often, right below the chips. */
const Demo = ({ id, title, description, children }: DemoProps) => {
  const [last, setLast] = React.useState('none');
  const [count, setCount] = React.useState(0);

  const press = (key: string) => () => {
    setLast(key);
    setCount(value => value + 1);
  };

  return (
    <Section title={title} description={description}>
      {children(press)}
      <Readout label="Last pressed" value={last} testID={`chip-${id}-last`} />
      <Readout label="Presses" value={count} testID={`chip-${id}-count`} />
    </Section>
  );
};

const ChipScreen = () => {
  const [selected, setSelected] = React.useState<string[]>([]);
  const [tags, setTags] = React.useState(INITIAL_TAGS);
  const [deleted, setDeleted] = React.useState('none');
  const [disabledPresses, setDisabledPresses] = React.useState(0);

  const toggleFilter = (name: string) =>
    setSelected(current => (current.includes(name) ? current.filter(item => item !== name) : [...current, name]));

  const reset = () => {
    setSelected([]);
    setTags(INITIAL_TAGS);
    setDeleted('none');
    setDisabledPresses(0);
  };

  return (
    <GalleryScreen id="chip" title="Chip">
      <Demo id="variants" title="Variants" description="filled (default), outlined and square">
        {press => (
          <View style={styles.wrap}>
            <Chip testID="chip-filled" label="Filled" onPress={press('filled')} />
            <Chip testID="chip-outlined" label="Outlined" variant="outlined" onPress={press('outlined')} />
            <Chip testID="chip-square" label="Square" square onPress={press('square')} />
            <Chip
              testID="chip-square-outlined"
              label="Square outlined"
              variant="outlined"
              square
              onPress={press('square-outlined')}
            />
          </View>
        )}
      </Demo>

      <Demo id="colors-filled" title="Colors - filled">
        {press => (
          <View style={styles.wrap}>
            {COLORS.map(color => (
              <Chip key={color} testID={`chip-color-filled-${color}`} label={color} color={color} onPress={press(color)} />
            ))}
          </View>
        )}
      </Demo>

      <Demo id="colors-outlined" title="Colors - outlined" description="the label follows the border color">
        {press => (
          <View style={styles.wrap}>
            {COLORS.map(color => (
              <Chip
                key={color}
                testID={`chip-color-outlined-${color}`}
                label={color}
                color={color}
                variant="outlined"
                syncBorderAndLabelColor
                onPress={press(color)}
              />
            ))}
          </View>
        )}
      </Demo>

      <Demo id="icons" title="With icons" description="start icon, end icon and both">
        {press => (
          <View style={styles.wrap}>
            <Chip testID="chip-start-icon" label="Start" startIcon={<Glyph char="★" />} onPress={press('start-icon')} />
            <Chip
              testID="chip-end-icon"
              label="End"
              variant="outlined"
              endIcon={<Glyph char="→" />}
              onPress={press('end-icon')}
            />
            <Chip
              testID="chip-both-icons"
              label="Both"
              color="success"
              startIcon={<Glyph char="✓" />}
              endIcon={<Glyph char="→" />}
              onPress={press('both-icons')}
            />
          </View>
        )}
      </Demo>

      <Section title="Selectable (filter chips)" description="isActive switches the chip to the active colors">
        <View style={styles.wrap}>
          {FILTERS.map(name => (
            <Chip
              key={name}
              testID={`chip-filter-${name.toLowerCase()}`}
              label={name}
              variant="outlined"
              isActive={selected.includes(name)}
              onPress={() => toggleFilter(name)}
            />
          ))}
        </View>
        <Readout label="Selected" value={selected.length ? selected.join(',') : 'none'} testID="chip-selected" />
      </Section>

      <Section title="Deletable (input chips)" description="the end icon removes the chip">
        <View style={styles.wrap}>
          {tags.map(tag => (
            <Chip
              key={tag}
              testID={`chip-tag-${tag.toLowerCase()}`}
              label={tag}
              color="secondary"
              endIcon={<Glyph char="✕" />}
              endIconProps={{
                testID: `chip-tag-${tag.toLowerCase()}-delete`,
                onPress: () => {
                  setTags(current => current.filter(item => item !== tag));
                  setDeleted(tag);
                },
              }}
            />
          ))}
        </View>
        <Readout label="Tags" value={tags.length ? tags.join(',') : 'none'} testID="chip-tags" />
        <Readout label="Last deleted" value={deleted} testID="chip-deleted" />
        <Button testID="chip-reset" label="Reset" variation="outlined" onPress={reset} />
      </Section>

      <Section title="Disabled" description="never calls onPress">
        <View style={styles.wrap}>
          <Chip testID="chip-disabled-filled" label="Disabled" disabled onPress={() => setDisabledPresses(value => value + 1)} />
          <Chip
            testID="chip-disabled-outlined"
            label="Disabled"
            variant="outlined"
            disabled
            onPress={() => setDisabledPresses(value => value + 1)}
          />
        </View>
        <Readout label="Presses" value={disabledPresses} testID="chip-disabled-presses" />
      </Section>

      <Demo id="long" title="Long content">
        {press => (
          <Chip
            testID="chip-long"
            label="A very long chip label that does not fit in a single line"
            variant="outlined"
            onPress={press('long')}
          />
        )}
      </Demo>
    </GalleryScreen>
  );
};

const styles = StyleSheet.create({
  wrap: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 8 },
});

export default ChipScreen;
