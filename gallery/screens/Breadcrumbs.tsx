import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Breadcrumbs, Button, Text } from '../../src/packages/react-native-material-elements';
import { GalleryScreen } from '../components/GalleryScreen';
import { Readout } from '../components/Readout';
import { Section } from '../components/Section';

const PATH = ['Home', 'Library', 'Data'];
const DEEP_PATH = ['Home', 'Documents', 'Projects', 'Design', 'Mobile', 'Specs'];
const LONG_PATH = ['Root', 'Level one', 'Level two', 'Level three', 'Level four', 'Level five', 'Level six', 'Current page'];

const Glyph = ({ char }: { char: string }) => <Text>{char}</Text>;

/** Every item but the last one (the current page) reports its label when pressed. */
const useTrail = () => {
  const [last, setLast] = React.useState('none');
  const [count, setCount] = React.useState(0);

  const toItems = (labels: string[], icons?: Record<string, string>) =>
    labels.map((label, index) => ({
      label,
      icon: icons?.[label] ? <Glyph char={icons[label]} /> : undefined,
      onPress:
        index < labels.length - 1
          ? () => {
              setLast(label);
              setCount(value => value + 1);
            }
          : undefined,
    }));

  return { last, count, toItems };
};

interface ReadoutsProps {
  id: string;
  last: string;
  count: number;
}

const PressReadouts = ({ id, last, count }: ReadoutsProps) => (
  <>
    <Readout label="Last pressed" value={last} testID={`breadcrumbs-${id}-last`} />
    <Readout label="Presses" value={count} testID={`breadcrumbs-${id}-count`} />
  </>
);

const BreadcrumbsScreen = () => {
  const basic = useTrail();
  const icons = useTrail();
  const long = useTrail();
  const collapsed = useTrail();
  const [expandedCount, setExpandedCount] = React.useState(0);
  const [collapsedKey, setCollapsedKey] = React.useState(0);

  return (
    <GalleryScreen id="breadcrumbs" title="Breadcrumbs">
      <Section title="Basic" description="every item but the current page is pressable">
        <Breadcrumbs testID="breadcrumbs-basic" items={basic.toItems(PATH)} />
        <PressReadouts id="basic" last={basic.last} count={basic.count} />
      </Section>

      <Section title="Collapsed" description="maxItems 4: Home / … / Mobile / Specs, press the dots to expand">
        <Breadcrumbs
          key={collapsedKey}
          testID="breadcrumbs-collapsed"
          maxItems={4}
          itemsBeforeCollapse={1}
          itemsAfterCollapse={2}
          items={collapsed.toItems(DEEP_PATH)}
          onExpand={() => setExpandedCount(value => value + 1)}
        />
        <PressReadouts id="collapsed" last={collapsed.last} count={collapsed.count} />
        <Readout label="Expanded" value={expandedCount} testID="breadcrumbs-collapsed-expanded" />
        <View style={styles.row}>
          <Button
            testID="breadcrumbs-collapsed-reset"
            label="Collapse again"
            variation="outlined"
            size="small"
            onPress={() => setCollapsedKey(value => value + 1)}
          />
        </View>
      </Section>

      <Section title="Icons and a custom separator">
        <Breadcrumbs
          testID="breadcrumbs-icons"
          separator={<Text>→</Text>}
          items={icons.toItems(['Home', 'Settings', 'Profile'], { Home: '⌂', Settings: '⚙' })}
        />
        <PressReadouts id="icons" last={icons.last} count={icons.count} />
      </Section>

      <Section title="Long path" description="the row scrolls horizontally and starts at the current page">
        <Breadcrumbs testID="breadcrumbs-long" maxItems={20} items={long.toItems(LONG_PATH)} />
        <PressReadouts id="long" last={long.last} count={long.count} />
      </Section>

      <Section title="Plain text items" description="items without onPress are not pressable">
        <Breadcrumbs testID="breadcrumbs-plain" items={[{ label: 'Settings' }, { label: 'General' }, { label: 'About' }]} />
      </Section>
    </GalleryScreen>
  );
};

const styles = StyleSheet.create({
  row: { flexDirection: 'row' },
});

export default BreadcrumbsScreen;
