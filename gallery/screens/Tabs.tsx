import React from 'react';
import { StyleSheet } from 'react-native';
import { Tabs, Text } from '../../src/packages/react-native-material-elements';
import { GalleryScreen } from '../components/GalleryScreen';
import { Readout } from '../components/Readout';
import { Section } from '../components/Section';

type TabsProps = React.ComponentProps<typeof Tabs>;

const BASIC = [{ label: 'Photos' }, { label: 'Albums' }, { label: 'Shared' }];
const CATEGORIES = ['Trending', 'Music', 'Gaming', 'News', 'Sports', 'Learning', 'Fashion', 'Cooking'].map(label => ({ label }));

const glyph =
  (char: string) =>
  ({ color }: { color: string }) =>
    <Text style={[styles.glyph, { color }]}>{char}</Text>;

const FOLDERS = [
  { value: 'inbox', label: 'Inbox', badge: 12, icon: glyph('✉') },
  { value: 'sent', label: 'Sent', icon: glyph('➤') },
  { value: 'spam', label: 'Spam', badge: 120, icon: glyph('⚠') },
  { value: 'archive', label: 'Archive', disabled: true, icon: glyph('▣') },
];

interface DemoProps {
  /** Section id: the tabs are `tabs-<id>-tab-<index>`, the readouts `tabs-<id>-index` / `-value` */
  id: string;
  title: string;
  description?: string;
  items: TabsProps['items'];
  tabsProps?: Partial<TabsProps>;
  /** Pass `true` for tabs that are controlled through `selectedIndex`, `false` to let the component keep the selection */
  controlled?: boolean;
  initialIndex?: number;
  showContent?: boolean;
}

const Demo = ({ id, title, description, items, tabsProps, controlled = true, initialIndex = 0, showContent }: DemoProps) => {
  const [index, setIndex] = React.useState(initialIndex);
  const [value, setValue] = React.useState<string | number>(items[initialIndex]?.value ?? initialIndex);
  const [changes, setChanges] = React.useState(0);

  const controlProps: Partial<TabsProps> = controlled ? { selectedIndex: index } : { defaultIndex: initialIndex };

  return (
    <Section title={title} description={description}>
      <Tabs
        testID={`tabs-${id}`}
        items={items}
        {...controlProps}
        onChange={(nextValue, nextIndex) => {
          setIndex(nextIndex);
          setValue(nextValue);
          setChanges(count => count + 1);
        }}
        {...tabsProps}
      />
      {showContent ? <Text testID={`tabs-${id}-content`}>{`Content of ${items[index]?.label}`}</Text> : null}
      <Readout label="Selected index" value={index} testID={`tabs-${id}-index`} />
      <Readout label="Selected value" value={value} testID={`tabs-${id}-value`} />
      <Readout label="Changes" value={changes} testID={`tabs-${id}-changes`} />
    </Section>
  );
};

const TabsScreen = () => (
  <GalleryScreen id="tabs" title="Tabs">
    <Demo
      id="basic"
      title="Basic"
      description="controlled with selectedIndex, the content follows the tab"
      items={BASIC}
      showContent
    />
    <Demo
      id="uncontrolled"
      title="Uncontrolled"
      description="the component keeps the selection, defaultIndex 1"
      items={BASIC}
      controlled={false}
      initialIndex={1}
    />
    <Demo
      id="scrollable"
      title="Scrollable"
      description="more tabs than fit, swipe the tabs horizontally"
      items={CATEGORIES}
      tabsProps={{ scrollable: true }}
    />
    <Demo
      id="icons"
      title="Icons, badges and a disabled tab"
      description="values are strings, the badge is capped at badgeMax (99+)"
      items={FOLDERS}
    />
    <Demo id="start-icons" title="Icons before the label" items={FOLDERS.slice(0, 3)} tabsProps={{ iconPosition: 'start' }} />
    <Demo
      id="custom"
      title="Custom colors and indicator"
      items={[{ label: 'Day' }, { label: 'Week' }, { label: 'Month' }]}
      tabsProps={{ activeColor: '#6200ee', inactiveColor: '#9e9e9e', indicatorStyle: styles.thickIndicator }}
    />
    <Demo id="no-indicator" title="Without indicator" items={BASIC} tabsProps={{ showIndicator: false }} />
    <Demo id="disabled" title="Disabled" description="no tab can be selected" items={BASIC} tabsProps={{ disabled: true }} />
  </GalleryScreen>
);

const styles = StyleSheet.create({
  glyph: { fontSize: 20 },
  thickIndicator: { height: 4 },
});

export default TabsScreen;
