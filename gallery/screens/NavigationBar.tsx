import React from 'react';
import { StyleSheet } from 'react-native';
import { NavigationBar, Text } from '../../src/packages/react-native-material-elements';
import { GalleryScreen } from '../components/GalleryScreen';
import { Readout } from '../components/Readout';
import { Section } from '../components/Section';

type NavigationBarProps = React.ComponentProps<typeof NavigationBar>;

const glyph =
  (char: string) =>
  ({ color }: { color: string }) =>
    <Text style={[styles.glyph, { color }]}>{char}</Text>;

const DESTINATIONS: NavigationBarProps['items'] = [
  { value: 'home', label: 'Home', icon: glyph('⌂') },
  { value: 'search', label: 'Search', icon: glyph('⌕') },
  { value: 'favorites', label: 'Favorites', icon: glyph('♡'), activeIcon: glyph('♥') },
  { value: 'profile', label: 'Profile', icon: glyph('☺') },
];

const WITH_BADGES: NavigationBarProps['items'] = [
  { value: 'inbox', label: 'Inbox', icon: glyph('✉'), badge: 12 },
  { value: 'chat', label: 'Chat', icon: glyph('✎'), badge: 120 },
  { value: 'updates', label: 'Updates', icon: glyph('✦'), badgeDot: true },
  { value: 'locked', label: 'Locked', icon: glyph('⚿'), disabled: true },
];

interface DemoProps {
  /** Section id: the bar is `navigation-bar-<id>`, the readouts `navigation-bar-<id>-value` / `-changes` */
  id: string;
  title: string;
  description?: string;
  items: NavigationBarProps['items'];
  barProps?: Partial<NavigationBarProps>;
  /** Pass `true` for a bar controlled through `value`, `false` to let it keep the selection */
  controlled?: boolean;
}

const Demo = ({ id, title, description, items, barProps, controlled = true }: DemoProps) => {
  const [value, setValue] = React.useState<string | number>(items[0].value ?? 0);
  const [changes, setChanges] = React.useState(0);

  return (
    <Section title={title} description={description}>
      <NavigationBar
        testID={`navigation-bar-${id}`}
        items={items}
        {...(controlled ? { value } : { defaultValue: items[0].value })}
        onChange={nextValue => {
          setValue(nextValue);
          setChanges(count => count + 1);
        }}
        {...barProps}
      />
      <Readout label="Selected value" value={value} testID={`navigation-bar-${id}-value`} />
      <Readout label="Changes" value={changes} testID={`navigation-bar-${id}-changes`} />
    </Section>
  );
};

const NavigationBarScreen = () => (
  <GalleryScreen id="navigation-bar" title="NavigationBar">
    <Demo
      id="basic"
      title="Basic"
      description="controlled with value, the selected item swaps to its activeIcon"
      items={DESTINATIONS}
    />
    <Demo
      id="uncontrolled"
      title="Uncontrolled"
      description="the component keeps the selection"
      items={DESTINATIONS}
      controlled={false}
    />
    <Demo
      id="badges"
      title="Badges and a disabled item"
      description="counts are capped at badgeMax (99+), a dot badge has no count"
      items={WITH_BADGES}
    />
    <Demo
      id="selected-labels"
      title="Labels of the selected item only"
      description="labelVisibility selected, Material design"
      items={DESTINATIONS}
      barProps={{ labelVisibility: 'selected' }}
    />
    <Demo
      id="custom"
      title="Custom colors"
      items={DESTINATIONS}
      barProps={{ activeColor: '#6200ee', inactiveColor: '#9e9e9e', indicatorColor: '#e8def8' }}
    />
    <Demo
      id="disabled"
      title="Disabled"
      description="no item can be selected"
      items={DESTINATIONS}
      barProps={{ disabled: true }}
    />
  </GalleryScreen>
);

const styles = StyleSheet.create({
  glyph: { fontSize: 20 },
});

export default NavigationBarScreen;
