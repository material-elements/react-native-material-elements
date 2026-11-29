import React from 'react';
import { Button, Text, toast } from '../../src/packages/react-native-material-elements';
import { GalleryScreen } from '../components/GalleryScreen';
import { Readout } from '../components/Readout';
import { Section } from '../components/Section';

// Longer than the 1.5s of timers Detox waits for, so the toast is still on screen when the test looks for it
const DURATION = 3500;

const ToastScreen = () => {
  const [shown, setShown] = React.useState(0);
  const [hidden, setHidden] = React.useState(0);
  const [lastShown, setLastShown] = React.useState('none');
  const [lastHidden, setLastHidden] = React.useState('none');

  const withTracking = (name: string) => {
    setShown(count => count + 1);
    setLastShown(name);
    return {
      onHide: () => {
        setHidden(count => count + 1);
        setLastHidden(name);
      },
    };
  };

  return (
    <GalleryScreen id="toast" title="Toast">
      <Section title="State">
        <Readout label="Shown" value={shown} testID="toast-shown" />
        <Readout label="Last shown" value={lastShown} testID="toast-last-shown" />
        <Readout label="Hidden" value={hidden} testID="toast-hidden" />
        <Readout label="Last hidden" value={lastHidden} testID="toast-last-hidden" />
        <Button testID="toast-hide" variation="text" label="Hide current toast" onPress={() => toast.hide()} />
      </Section>

      <Section title="Types" description={`Every toast hides itself after ${DURATION} ms.`}>
        <Button
          testID="toast-show-info"
          label="Info"
          onPress={() => toast.info('This is an info toast', { duration: DURATION, ...withTracking('info') })}
        />
        <Button
          testID="toast-show-success"
          label="Success"
          buttonColor="success"
          onPress={() => toast.success('Saved to your library', { duration: DURATION, ...withTracking('success') })}
        />
        <Button
          testID="toast-show-warning"
          label="Warning"
          buttonColor="warning"
          onPress={() => toast.warning('Battery below 10%', { duration: DURATION, ...withTracking('warning') })}
        />
        <Button
          testID="toast-show-error"
          label="Error"
          buttonColor="error"
          onPress={() => toast.error('Upload failed', { duration: DURATION, ...withTracking('error') })}
        />
      </Section>

      <Section title="Title and long message">
        <Button
          testID="toast-show-title"
          variation="outlined"
          label="With a title"
          onPress={() =>
            toast.show({
              type: 'success',
              title: 'Message sent',
              message: 'Delivered to 3 people',
              duration: DURATION,
              ...withTracking('title'),
            })
          }
        />
        <Button
          testID="toast-show-long"
          variation="outlined"
          label="Long message"
          onPress={() =>
            toast.show({
              type: 'info',
              title: 'A toast with a long text',
              message:
                'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
              duration: DURATION,
              ...withTracking('long'),
            })
          }
        />
      </Section>

      <Section title="Position">
        <Button
          testID="toast-show-top"
          variation="outlined"
          label="Top"
          onPress={() => toast.show({ message: 'Shown at the top', position: 'top', duration: DURATION, ...withTracking('top') })}
        />
        <Button
          testID="toast-show-bottom"
          variation="outlined"
          label="Bottom"
          onPress={() =>
            toast.show({ message: 'Shown at the bottom', position: 'bottom', duration: DURATION, ...withTracking('bottom') })
          }
        />
      </Section>

      <Section title="Icon">
        <Button
          testID="toast-show-no-icon"
          variation="outlined"
          label="Without icon"
          onPress={() => toast.show({ message: 'No icon here', icon: null, duration: DURATION, ...withTracking('no-icon') })}
        />
        <Button
          testID="toast-show-custom-icon"
          variation="outlined"
          label="Custom icon"
          onPress={() =>
            toast.show({
              message: 'A custom icon replaces the default one',
              icon: <Text>★</Text>,
              duration: DURATION,
              ...withTracking('custom-icon'),
            })
          }
        />
      </Section>

      <Section title="Persistent" description="Stays until it is hidden (duration 0, no swipe), use the Hide button at the top.">
        <Button
          testID="toast-show-persistent"
          variation="outlined"
          label="Show persistent"
          onPress={() =>
            toast.show({
              type: 'warning',
              message: 'Uploading photos…',
              duration: 0,
              position: 'bottom',
              swipeToDismiss: false,
              ...withTracking('persistent'),
            })
          }
        />
      </Section>
    </GalleryScreen>
  );
};

export default ToastScreen;
