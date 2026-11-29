import React from 'react';
import { StyleSheet } from 'react-native';
import { Alert, Button, Text } from '../../src/packages/react-native-material-elements';
import { GalleryScreen } from '../components/GalleryScreen';
import { Readout } from '../components/Readout';
import { Section } from '../components/Section';

type Variant = 'primary' | 'secondary' | 'success' | 'error' | 'info' | 'warning' | 'gray' | 'lightGray';

const VARIANTS: Variant[] = ['success', 'error', 'warning', 'info', 'primary', 'secondary', 'gray', 'lightGray'];
const VARIATIONS = ['filled', 'outlined', 'ghost'] as const;

const AlertScreen = () => {
  const [actionCount, setActionCount] = React.useState(0);
  const [lastAction, setLastAction] = React.useState('none');
  const [dismissed, setDismissed] = React.useState(false);

  return (
    <GalleryScreen id="alert" title="Alert">
      <Section title="State">
        <Readout label="Action presses" value={actionCount} testID="alert-action-count" />
        <Readout label="Last action" value={lastAction} testID="alert-last-action" />
        <Readout label="Dismissed" value={dismissed} testID="alert-dismissed" />
      </Section>

      {VARIATIONS.map(variation => (
        <Section key={variation} title={`Variants - ${variation}`}>
          {VARIANTS.map(variant => (
            <Alert
              key={variant}
              testID={`alert-${variation}-${variant}`}
              variant={variant}
              variation={variation}
              title={variant}
              subTitle={`A ${variation} ${variant} alert`}
            />
          ))}
        </Section>
      ))}

      <Section title="Title only">
        <Alert testID="alert-title-only" variant="info" title="Your changes were saved" />
      </Section>

      <Section title="With icons">
        <Alert
          testID="alert-start-icon"
          variant="success"
          title="Profile updated"
          subTitle="Start icon"
          startIcon={<Text style={styles.icon}>✓</Text>}
        />
        <Alert
          testID="alert-end-icon"
          variant="warning"
          variation="outlined"
          title="Low storage"
          subTitle="End icon"
          endIcon={<Text style={styles.icon}>!</Text>}
        />
        <Alert
          testID="alert-both-icons"
          variant="error"
          variation="ghost"
          title="Upload failed"
          subTitle="Start and end icon"
          startIcon={<Text style={styles.icon}>✕</Text>}
          endIcon={<Text style={styles.icon}>›</Text>}
        />
      </Section>

      <Section title="With action">
        <Alert
          testID="alert-with-action"
          variant="info"
          title="New version available"
          subTitle="Update to get the latest features"
          action={
            <Button
              testID="alert-action"
              variation="text"
              label="Update"
              onPress={() => {
                setActionCount(count => count + 1);
                setLastAction('update');
              }}
            />
          }
        />
        <Alert
          testID="alert-with-action-outlined"
          variant="error"
          variation="outlined"
          title="Connection lost"
          subTitle="Check your network and retry"
          action={
            <Button
              testID="alert-action-retry"
              variation="text"
              label="Retry"
              onPress={() => {
                setActionCount(count => count + 1);
                setLastAction('retry');
              }}
            />
          }
        />
      </Section>

      <Section title="Dismissible" description="The end icon is a button that hides the alert.">
        {dismissed ? (
          <Button testID="alert-reset" variation="outlined" label="Show alert again" onPress={() => setDismissed(false)} />
        ) : (
          <Alert
            testID="alert-dismissible"
            variant="warning"
            title="Session expires soon"
            subTitle="Tap the close button to dismiss"
            endIcon={<Button testID="alert-dismiss" variation="text" label="✕" onPress={() => setDismissed(true)} />}
          />
        )}
      </Section>

      <Section title="Long content">
        <Alert
          testID="alert-long"
          variant="primary"
          title="This is a very long alert title that wraps over several lines to check the layout"
          subTitle="The sub title is long as well. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
        />
        <Alert
          testID="alert-truncated"
          variant="secondary"
          title="Truncated at twenty characters with titleMixLength"
          titleMixLength={20}
        />
      </Section>
    </GalleryScreen>
  );
};

const styles = StyleSheet.create({
  icon: { fontSize: 16, fontWeight: '700' },
});

export default AlertScreen;
