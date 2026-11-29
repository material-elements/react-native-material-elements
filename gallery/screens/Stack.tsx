import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Box, Button, Stack } from '../../src/packages/react-native-material-elements';
import { DemoBody, DemoLabel } from '../components/DemoLabel';
import { GalleryScreen } from '../components/GalleryScreen';
import { Readout } from '../components/Readout';
import { Section } from '../components/Section';
import { useGalleryColors } from '../GalleryContext';

const MIN_ITEMS = 1;
const MAX_ITEMS = 6;
const MAX_SPACING = 32;
const SPACING_STEP = 8;

const Tile = ({ label, testID, height = 36 }: { label: string; testID?: string; height?: number }) => {
  const colors = useGalleryColors();

  return (
    <Box testID={testID} sx={{ h: height, bg: colors.chipSelected, r: 6, items: 'center', content: 'center' }}>
      <DemoBody>{label}</DemoBody>
    </Box>
  );
};

const StackScreen = () => {
  const [spacing, setSpacing] = React.useState(8);
  const [row, setRow] = React.useState(false);
  const [count, setCount] = React.useState(3);
  const [pressed, setPressed] = React.useState('none');

  return (
    <GalleryScreen id="stack" title="Stack">
      <Section title="Column spacing" description="spacing 0, 8 and 16 between the children">
        <View style={styles.columns}>
          {[0, 8, 16].map(value => (
            <View key={value} style={styles.column}>
              <Stack testID={`stack-column-${value}`} spacing={value}>
                <Tile label="A" />
                <Tile label="B" />
                <Tile label="C" />
              </Stack>
              <DemoLabel>spacing {value}</DemoLabel>
            </View>
          ))}
        </View>
      </Section>

      <Section title="Row" description="In a row every child takes an equal share of the width">
        <Stack testID="stack-row" direction="row" spacing={8}>
          <Tile label="1" />
          <Tile label="2" />
          <Tile label="3" />
        </Stack>
      </Section>

      <Section title="Controlled" description="Change the spacing, the direction and the number of children">
        <Stack testID="stack-controlled" direction={row ? 'row' : 'column'} spacing={spacing}>
          {Array.from({ length: count }, (_, index) => (
            <Tile key={index} testID={`stack-controlled-item-${index + 1}`} label={`Item ${index + 1}`} />
          ))}
        </Stack>
        <View style={styles.buttons}>
          <Button
            testID="stack-spacing-dec"
            size="small"
            variation="outlined"
            label="-8"
            onPress={() => setSpacing(value => Math.max(0, value - SPACING_STEP))}
          />
          <Button
            testID="stack-spacing-inc"
            size="small"
            variation="outlined"
            label="+8"
            onPress={() => setSpacing(value => Math.min(MAX_SPACING, value + SPACING_STEP))}
          />
          <Button
            testID="stack-toggle-direction"
            size="small"
            variation="outlined"
            label="Toggle direction"
            onPress={() => setRow(value => !value)}
          />
        </View>
        <View style={styles.buttons}>
          <Button
            testID="stack-remove"
            size="small"
            variation="text"
            label="Remove item"
            onPress={() => setCount(value => Math.max(MIN_ITEMS, value - 1))}
          />
          <Button
            testID="stack-add"
            size="small"
            variation="text"
            label="Add item"
            onPress={() => setCount(value => Math.min(MAX_ITEMS, value + 1))}
          />
        </View>
        <Readout label="Spacing" value={spacing} testID="stack-spacing" />
        <Readout label="Direction" value={row ? 'row' : 'column'} testID="stack-direction" />
        <Readout label="Items" value={count} testID="stack-count" />
      </Section>

      <Section title="Stack of buttons">
        <Stack testID="stack-buttons" spacing={12}>
          <Button testID="stack-button-save" label="Save" onPress={() => setPressed('save')} />
          <Button testID="stack-button-cancel" variation="outlined" label="Cancel" onPress={() => setPressed('cancel')} />
          <Button testID="stack-button-delete" variation="text" label="Delete" onPress={() => setPressed('delete')} />
        </Stack>
        <Readout label="Last pressed" value={pressed} testID="stack-pressed" />
      </Section>
    </GalleryScreen>
  );
};

const styles = StyleSheet.create({
  columns: { flexDirection: 'row', gap: 12 },
  column: { flex: 1, gap: 6 },
  buttons: { flexDirection: 'row', gap: 8, flexWrap: 'wrap' },
});

export default StackScreen;
