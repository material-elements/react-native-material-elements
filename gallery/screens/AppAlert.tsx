import React from 'react';
import { appAlert, Button } from '../../src/packages/react-native-material-elements';
import { GalleryScreen } from '../components/GalleryScreen';
import { Readout } from '../components/Readout';
import { Section } from '../components/Section';

const AppAlertScreen = () => {
  const [shown, setShown] = React.useState(0);
  const [result, setResult] = React.useState('none');

  const present = (options: Parameters<typeof appAlert>[0]) => {
    setShown(count => count + 1);
    appAlert(options);
  };

  return (
    <GalleryScreen id="app-alert" title="AppAlert">
      <Section title="State">
        <Readout label="Alerts shown" value={shown} testID="app-alert-shown" />
        <Readout label="Result" value={result} testID="app-alert-result" />
      </Section>

      <Section title="Confirm and cancel" description="Default OK / Cancel buttons with callbacks.">
        <Button
          testID="app-alert-default"
          label="Show alert"
          onPress={() =>
            present({
              title: 'Delete item',
              message: 'This action cannot be undone.',
              onConfirm: () => setResult('confirm'),
              onCancel: () => setResult('cancel'),
            })
          }
        />
        <Button
          testID="app-alert-labels"
          variation="outlined"
          label="Custom button labels"
          onPress={() =>
            present({
              title: 'Log out',
              message: 'Do you want to log out of your account?',
              confirmText: 'Log out',
              cancelText: 'Stay',
              onConfirm: () => setResult('logout'),
              onCancel: () => setResult('stay'),
            })
          }
        />
      </Section>

      <Section title="Single button">
        <Button
          testID="app-alert-single"
          variation="outlined"
          label="Only confirm"
          onPress={() =>
            present({
              title: 'Saved',
              message: 'Your changes were saved.',
              showCancelButton: false,
              confirmText: 'Got it',
              onConfirm: () => setResult('got-it'),
            })
          }
        />
      </Section>

      <Section title="Custom buttons" description="Three buttons, one of them destructive.">
        <Button
          testID="app-alert-custom"
          variation="outlined"
          label="Three buttons"
          onPress={() =>
            present({
              title: 'Unsaved changes',
              message: 'What do you want to do with your changes?',
              buttons: [
                { text: 'Later', onPress: () => setResult('later') },
                { text: 'Discard', style: 'destructive', onPress: () => setResult('discard') },
                { text: 'Save', onPress: () => setResult('save') },
              ],
            })
          }
        />
      </Section>

      <Section title="Long message">
        <Button
          testID="app-alert-long"
          variation="text"
          label="Long message"
          onPress={() =>
            present({
              title: 'Terms of service',
              message:
                'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.',
              confirmText: 'Accept',
              onConfirm: () => setResult('accept'),
              onCancel: () => setResult('decline'),
              cancelText: 'Decline',
            })
          }
        />
      </Section>
    </GalleryScreen>
  );
};

export default AppAlertScreen;
