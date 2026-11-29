import React from 'react';
import { StyleSheet } from 'react-native';
import { Button, EmptyState, Text } from '../../src/packages/react-native-material-elements';
import { GalleryScreen } from '../components/GalleryScreen';
import { Readout } from '../components/Readout';
import { Section } from '../components/Section';

const Illustration = ({ char }: { char: string }) => <Text style={styles.illustration}>{char}</Text>;

const EmptyStateScreen = () => {
  const [action, setAction] = React.useState('none');
  const [count, setCount] = React.useState(0);

  const press = (name: string) => () => {
    setAction(name);
    setCount(value => value + 1);
  };

  return (
    <GalleryScreen id="empty-state" title="EmptyState">
      <Section title="With actions" description="icon, title, description, a primary and a secondary action">
        <EmptyState
          testID="empty-state-full"
          icon={<Illustration char="📭" />}
          title="No messages yet"
          description="When someone writes to you, the conversation shows up here."
          action={<Button testID="empty-state-full-primary" label="Compose" onPress={press('compose')} />}
          secondaryAction={
            <Button testID="empty-state-full-secondary" label="Learn more" variation="outlined" onPress={press('learn-more')} />
          }
        />
        <Readout label="Last action" value={action} testID="empty-state-action" />
        <Readout label="Presses" value={count} testID="empty-state-presses" />
      </Section>

      <Section title="Title and description only">
        <EmptyState testID="empty-state-minimal" title="Nothing to see" description="Check back later." />
      </Section>

      <Section title="Small" description="size small, for lists and cards">
        <EmptyState
          testID="empty-state-small"
          size="small"
          icon={<Illustration char="🔍" />}
          title="No results"
          description="Try a different search term."
        />
      </Section>

      <Section title="Large" description="size large, for a full screen">
        <EmptyState
          testID="empty-state-large"
          size="large"
          icon={<Illustration char="🛒" />}
          title="Your cart is empty"
          description="Browse the catalog and add something you like."
          action={<Button testID="empty-state-large-primary" label="Start shopping" onPress={press('shop')} />}
        />
      </Section>
    </GalleryScreen>
  );
};

const styles = StyleSheet.create({
  illustration: { fontSize: 48 },
});

export default EmptyStateScreen;
