import React from 'react';
import { StyleSheet } from 'react-native';
import { Banner, Button, Text } from '../../src/packages/react-native-material-elements';
import { GalleryScreen } from '../components/GalleryScreen';
import { Readout } from '../components/Readout';
import { Section } from '../components/Section';

const TYPES = ['info', 'success', 'warning', 'error'] as const;

const BannerScreen = () => {
  const [lastAction, setLastAction] = React.useState('none');
  const [closedCount, setClosedCount] = React.useState(0);
  const [dismissibleKey, setDismissibleKey] = React.useState(0);
  const [controlledVisible, setControlledVisible] = React.useState(true);

  return (
    <GalleryScreen id="banner" title="Banner">
      <Section title="State">
        <Readout label="Last action" value={lastAction} testID="banner-last-action" />
        <Readout label="Closed" value={closedCount} testID="banner-closed" />
        <Readout label="Controlled visible" value={controlledVisible} testID="banner-controlled-visible" />
      </Section>

      <Section title="Types">
        {TYPES.map(type => (
          <Banner
            key={type}
            testID={`banner-${type}`}
            type={type}
            title={`${type[0].toUpperCase()}${type.slice(1)}`}
            message={`This is an ${type} banner.`}
          />
        ))}
      </Section>

      <Section title="Message only and title only">
        <Banner testID="banner-message-only" type="info" message="Your trial ends in 3 days." />
        <Banner testID="banner-title-only" type="success" title="Payment received" />
      </Section>

      <Section title="Icons">
        <Banner
          testID="banner-no-icon"
          type="warning"
          title="No icon"
          message="The icon is hidden with icon={false}."
          icon={false}
        />
        <Banner
          testID="banner-custom-icon"
          type="info"
          title="Custom icon"
          message="The icon is any node."
          icon={<Text style={styles.icon}>★</Text>}
        />
      </Section>

      <Section title="Actions">
        <Banner
          testID="banner-actions"
          type="warning"
          title="Storage almost full"
          message="You have used 95% of your storage."
          actions={[
            { label: 'Manage', testID: 'banner-action-manage', onPress: () => setLastAction('manage') },
            { label: 'Later', testID: 'banner-action-later', onPress: () => setLastAction('later') },
          ]}
        />
        <Banner
          testID="banner-disabled-action"
          type="error"
          title="Payment failed"
          message="The second action is disabled."
          actions={[
            { label: 'Update card', testID: 'banner-action-update', onPress: () => setLastAction('update') },
            { label: 'Disabled', testID: 'banner-action-disabled', disabled: true, onPress: () => setLastAction('disabled') },
          ]}
        />
      </Section>

      <Section title="Dismissible" description="Uncontrolled: the banner hides itself when it is dismissed.">
        <Banner
          key={dismissibleKey}
          testID="banner-dismissible"
          type="info"
          title="New software update"
          message="Version 2.0 is ready to install."
          actions={[{ label: 'Install now', testID: 'banner-action-install', onPress: () => setLastAction('install') }]}
          onClose={() => setClosedCount(count => count + 1)}
        />
        <Button
          testID="banner-dismissible-reset"
          variation="outlined"
          label="Reset dismissible banner"
          onPress={() => setDismissibleKey(key => key + 1)}
        />
      </Section>

      <Section title="Controlled" description="The visible prop shows and hides the banner with an animation.">
        <Banner
          testID="banner-controlled"
          type="success"
          title="Changes saved"
          message="Your changes were saved."
          visible={controlledVisible}
          onClose={() => setControlledVisible(false)}
        />
        <Button
          testID="banner-controlled-toggle"
          variation="outlined"
          label={controlledVisible ? 'Hide banner' : 'Show banner'}
          onPress={() => setControlledVisible(visible => !visible)}
        />
      </Section>

      <Section title="Children and long content">
        <Banner testID="banner-children" type="info" title="With children" message="Additional content below the message.">
          <Text>Child content rendered inside the banner.</Text>
        </Banner>
        <Banner
          testID="banner-long"
          type="warning"
          title="A very long banner title that wraps over several lines to check the layout"
          message="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco."
          actions={[
            { label: 'First', onPress: () => setLastAction('long-first') },
            { label: 'Second', onPress: () => setLastAction('long-second') },
          ]}
          dismissible
        />
      </Section>
    </GalleryScreen>
  );
};

const styles = StyleSheet.create({
  icon: { fontSize: 18 },
});

export default BannerScreen;
