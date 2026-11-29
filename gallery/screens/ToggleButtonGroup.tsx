import React from 'react';
import { StyleSheet } from 'react-native';
import { Text, ToggleButtonGroup } from '../../src/packages/react-native-material-elements';
import { GalleryScreen } from '../components/GalleryScreen';
import { Readout } from '../components/Readout';
import { Section } from '../components/Section';

type ToggleButtonGroupProps = React.ComponentProps<typeof ToggleButtonGroup>;
type Items = ToggleButtonGroupProps['items'];

const glyph =
  (char: string) =>
  ({ color }: { color: string }) =>
    <Text style={[styles.glyph, { color }]}>{char}</Text>;

const ALIGNMENT: Items = [
  { value: 'left', label: 'Left' },
  { value: 'center', label: 'Center' },
  { value: 'right', label: 'Right' },
  { value: 'justify', label: 'Justify', disabled: true },
];

const FORMATTING: Items = [
  { value: 'bold', startIcon: glyph('B'), accessibilityLabel: 'Bold' },
  { value: 'italic', startIcon: glyph('I'), accessibilityLabel: 'Italic' },
  { value: 'underline', startIcon: glyph('U'), accessibilityLabel: 'Underline' },
];

const VIEWS: Items = [
  { value: 'list', label: 'List', startIcon: glyph('≡') },
  { value: 'grid', label: 'Grid', startIcon: glyph('▦') },
  { value: 'map', label: 'Map', endIcon: glyph('⌖') },
];

const format = (value: unknown) =>
  value === null || value === undefined ? 'none' : Array.isArray(value) ? value.join(',') || 'none' : String(value);

interface DemoProps {
  /** Section id: the group is `toggle-button-group-<id>`, the readouts `toggle-button-group-<id>-value` / `-changes` */
  id: string;
  title: string;
  description?: string;
  items: Items;
  initial: string | string[] | null;
  groupProps?: Partial<Pick<ToggleButtonGroupProps, 'allowEmpty' | 'fullWidth' | 'orientation' | 'size' | 'color' | 'disabled'>>;
}

const Demo = ({ id, title, description, items, initial, groupProps }: DemoProps) => {
  const [value, setValue] = React.useState<string | string[] | null>(initial);
  const [changes, setChanges] = React.useState(0);
  const handleChange = (next: unknown) => {
    setValue(next as string | string[] | null);
    setChanges(count => count + 1);
  };

  return (
    <Section title={title} description={description}>
      {Array.isArray(initial) ? (
        <ToggleButtonGroup
          testID={`toggle-button-group-${id}`}
          items={items}
          multiple
          value={value as string[]}
          onChange={handleChange}
          {...groupProps}
        />
      ) : (
        <ToggleButtonGroup
          testID={`toggle-button-group-${id}`}
          items={items}
          value={value as string | null}
          onChange={handleChange}
          {...groupProps}
        />
      )}
      <Readout label="Value" value={format(value)} testID={`toggle-button-group-${id}-value`} />
      <Readout label="Changes" value={changes} testID={`toggle-button-group-${id}-changes`} />
    </Section>
  );
};

const ToggleButtonGroupScreen = () => (
  <GalleryScreen id="toggle-button-group" title="ToggleButtonGroup">
    <Demo
      id="single"
      title="Exclusive"
      description="one button at a time, pressing the selected one deselects it"
      items={ALIGNMENT}
      initial="left"
    />
    <Demo
      id="required"
      title="Exclusive, never empty"
      description="allowEmpty false keeps one button selected"
      items={ALIGNMENT}
      initial="center"
      groupProps={{ allowEmpty: false }}
    />
    <Demo
      id="multiple"
      title="Multiple"
      description="any number of buttons, icon only with an accessibilityLabel"
      items={FORMATTING}
      initial={['bold']}
    />
    <Demo id="icons" title="Icons and labels" items={VIEWS} initial="grid" groupProps={{ fullWidth: true }} />
    <Demo id="vertical" title="Vertical" items={ALIGNMENT} initial="right" groupProps={{ orientation: 'vertical' }} />
    <Demo id="small" title="Small" items={ALIGNMENT.slice(0, 3)} initial="left" groupProps={{ size: 'small' }} />
    <Demo
      id="large"
      title="Large, custom color"
      items={ALIGNMENT.slice(0, 3)}
      initial="left"
      groupProps={{ size: 'large', color: '#6200ee' }}
    />
    <Demo id="disabled" title="Disabled" items={ALIGNMENT.slice(0, 3)} initial="left" groupProps={{ disabled: true }} />
  </GalleryScreen>
);

const styles = StyleSheet.create({
  glyph: { fontSize: 16, fontWeight: '600' },
});

export default ToggleButtonGroupScreen;
