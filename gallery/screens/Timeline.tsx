import React from 'react';
import { StyleSheet } from 'react-native';
import { Text, Timeline, TimelineItem } from '../../src/packages/react-native-material-elements';
import { GalleryScreen } from '../components/GalleryScreen';
import { Section } from '../components/Section';

const Glyph = ({ char }: { char: string }) => <Text style={styles.glyph}>{char}</Text>;

const order: TimelineItem[] = [
  { title: 'Order placed', description: 'We received your order.', timestamp: 'Mon, 09:12', status: 'success' },
  { title: 'Packed', description: 'Your items are ready to ship.', timestamp: 'Mon, 14:40', status: 'success' },
  { title: 'Out for delivery', description: 'The courier is on the way.', timestamp: 'Tue, 08:05', status: 'primary' },
  { title: 'Delivered', timestamp: 'Expected Tue, 12:00' },
];

const withIcons: TimelineItem[] = [
  { title: 'Build passed', timestamp: '2 min ago', status: 'success', icon: <Glyph char="✓" /> },
  { title: 'Review requested', timestamp: '1 hour ago', status: 'primary', icon: <Glyph char="?" /> },
  {
    title: 'Deploy failed',
    description: 'Timed out while waiting for the health check.',
    timestamp: 'Yesterday',
    status: 'error',
    icon: <Glyph char="!" />,
  },
];

const TimelineScreen = () => (
  <GalleryScreen id="timeline" title="Timeline">
    <Section title="Dots" description="title, description, timestamp and a status color per item">
      <Timeline testID="timeline-order" items={order} />
    </Section>

    <Section title="Icons" description="an icon in a filled circle instead of the dot">
      <Timeline testID="timeline-icons" items={withIcons} />
    </Section>

    <Section title="Minimal" description="titles only">
      <Timeline
        testID="timeline-minimal"
        items={[{ title: 'Created' }, { title: 'Updated' }, { title: 'Closed', status: 'warning' }]}
      />
    </Section>
  </GalleryScreen>
);

const styles = StyleSheet.create({
  glyph: { color: '#FFFFFF', fontSize: 14, fontWeight: '700' },
});

export default TimelineScreen;
