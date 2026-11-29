import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Badge, Box, Button } from '../../src/packages/react-native-material-elements';
import { DemoLabel } from '../components/DemoLabel';
import { GalleryScreen } from '../components/GalleryScreen';
import { Readout } from '../components/Readout';
import { Section } from '../components/Section';

const VARIATIONS = ['primary', 'secondary', 'success', 'error', 'info', 'warning', 'gray', 'lightGray'] as const;
const ANCHORS = [
  { id: 'top-right', vertical: 'top', horizontal: 'right' },
  { id: 'top-left', vertical: 'top', horizontal: 'left' },
  { id: 'bottom-right', vertical: 'bottom', horizontal: 'right' },
  { id: 'bottom-left', vertical: 'bottom', horizontal: 'left' },
] as const;

const Target = ({ round = false }: { round?: boolean }) => <Box sx={{ w: 40, h: 40, bg: '#9E9E9E', r: round ? 20 : 8 }} />;

const Item = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <View style={styles.item}>
    {children}
    <DemoLabel>{label}</DemoLabel>
  </View>
);

const BadgeScreen = () => {
  const [count, setCount] = React.useState(3);
  const [invisible, setInvisible] = React.useState(false);

  return (
    <GalleryScreen id="badge" title="Badge">
      <Section title="Count" description="Hidden at 0, shows 99+ from 100">
        <View style={styles.row}>
          <Badge testID="badge-count-badge" badgeContent={count} invisible={invisible}>
            <Target />
          </Badge>
        </View>
        <View style={styles.row}>
          <Button
            testID="badge-dec"
            size="small"
            variation="outlined"
            label="-1"
            onPress={() => setCount(value => Math.max(0, value - 1))}
          />
          <Button testID="badge-inc" size="small" label="+1" onPress={() => setCount(value => value + 1)} />
          <Button testID="badge-set-100" size="small" variation="text" label="Set 100" onPress={() => setCount(100)} />
          <Button testID="badge-clear" size="small" variation="text" label="Clear" onPress={() => setCount(0)} />
          <Button
            testID="badge-toggle-invisible"
            size="small"
            variation="text"
            label={invisible ? 'Show' : 'Hide'}
            onPress={() => setInvisible(value => !value)}
          />
        </View>
        <Readout label="Count" value={count} testID="badge-count" />
        <Readout label="Invisible" value={invisible} testID="badge-invisible" />
      </Section>

      <Section title="Variations">
        <View style={styles.wrap}>
          {VARIATIONS.map((variation, index) => (
            <Item key={variation} label={variation}>
              <Badge testID={`badge-variation-${variation}`} badgeContent={20 + index} variation={variation}>
                <Target />
              </Badge>
            </Item>
          ))}
        </View>
      </Section>

      <Section title="Dot">
        <View style={styles.wrap}>
          <Item label="dot">
            <Badge testID="badge-dot" variant="dot" badgeContent={1}>
              <Target />
            </Badge>
          </Item>
          <Item label="dot success">
            <Badge testID="badge-dot-success" variant="dot" variation="success" badgeContent={1}>
              <Target round />
            </Badge>
          </Item>
          <Item label="dot error">
            <Badge testID="badge-dot-error" variant="dot" variation="error" badgeContent={1} overlap="circular">
              <Target round />
            </Badge>
          </Item>
        </View>
      </Section>

      <Section title="Position" description="anchorOrigin">
        <View style={styles.wrap}>
          {ANCHORS.map(({ id, vertical, horizontal }, index) => (
            <Item key={id} label={id}>
              <Badge
                testID={`badge-anchor-${id}`}
                badgeContent={30 + index}
                anchorOrigin={{ vertical, horizontal }}
                shouldOverrideRootAnchor>
                <Target />
              </Badge>
            </Item>
          ))}
        </View>
      </Section>

      <Section title="Content and shape">
        <View style={styles.wrap}>
          <Item label="text content">
            <Badge testID="badge-text" badgeContent="New" variation="info">
              <Target />
            </Badge>
          </Item>
          <Item label="circular overlap">
            <Badge testID="badge-circular" badgeContent={6} overlap="circular" variation="primary">
              <Target round />
            </Badge>
          </Item>
          <Item label="max 10">
            <Badge testID="badge-max" badgeContent={25} max={10} shouldOverrideRootMaxValue>
              <Target />
            </Badge>
          </Item>
          <Item label="max 1000">
            <Badge testID="badge-large" badgeContent={1234} max={1000} shouldOverrideRootMaxValue variation="error">
              <Target />
            </Badge>
          </Item>
          <Item label="custom text style">
            <Badge testID="badge-custom-text" badgeContent={7} badgeContentStyle={styles.customText}>
              <Target />
            </Badge>
          </Item>
        </View>
      </Section>
    </GalleryScreen>
  );
};

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 8, flexWrap: 'wrap' },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 24 },
  item: { alignItems: 'center', gap: 6 },
  customText: { fontWeight: '800', fontSize: 14 },
});

export default BadgeScreen;
