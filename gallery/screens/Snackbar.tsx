import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Button, screenHeight, Snackbar, snackbar } from '../../src/packages/react-native-material-elements';
import { GalleryScreen } from '../components/GalleryScreen';
import { Readout } from '../components/Readout';
import { Section } from '../components/Section';

type Position = 'top' | 'bottom';

// The Snackbar positions itself with the window height, the gallery screen is smaller than the window.
const BOTTOM_GAP = 20;

const SnackbarScreen = () => {
  const [position, setPosition] = React.useState<Position>('bottom');
  const [containerHeight, setContainerHeight] = React.useState(0);
  const [shown, setShown] = React.useState(0);
  const [lastShown, setLastShown] = React.useState('none');
  const [actionCount, setActionCount] = React.useState(0);
  const [lastAction, setLastAction] = React.useState('none');

  const extraSpace = position === 'bottom' && containerHeight > 0 ? Math.max(screenHeight - containerHeight - BOTTOM_GAP, 0) : 0;

  const show = (name: string, config: Parameters<typeof snackbar.show>[0]) => {
    setShown(count => count + 1);
    setLastShown(name);
    snackbar.show(config);
  };

  return (
    <View style={styles.container} onLayout={event => setContainerHeight(event.nativeEvent.layout.height)}>
      <GalleryScreen id="snackbar" title="Snackbar">
        <Section title="State">
          <Readout label="Shown" value={shown} testID="snackbar-shown" />
          <Readout label="Last shown" value={lastShown} testID="snackbar-last-shown" />
          <Readout label="Action presses" value={actionCount} testID="snackbar-action-count" />
          <Readout label="Last action" value={lastAction} testID="snackbar-last-action" />
          <Readout label="Position" value={position} testID="snackbar-position" />
          <Button testID="snackbar-hide" variation="text" label="Hide current snackbar" onPress={() => snackbar.hide()} />
        </Section>

        <Section title="Position">
          <Button
            testID="snackbar-position-bottom"
            variation={position === 'bottom' ? 'contained' : 'outlined'}
            label="Bottom"
            onPress={() => setPosition('bottom')}
          />
          <Button
            testID="snackbar-position-top"
            variation={position === 'top' ? 'contained' : 'outlined'}
            label="Top"
            onPress={() => setPosition('top')}
          />
        </Section>

        <Section title="Types" description="Every snackbar hides itself automatically.">
          <Button
            testID="snackbar-show-info"
            label="Info"
            onPress={() => show('info', { message: 'This is an info message', type: 'info', autoHide: true })}
          />
          <Button
            testID="snackbar-show-success"
            label="Success"
            buttonColor="success"
            onPress={() => show('success', { message: 'Changes saved', type: 'success', variant: 'success', autoHide: true })}
          />
          <Button
            testID="snackbar-show-warning"
            label="Warning"
            buttonColor="warning"
            onPress={() => show('warning', { message: 'Battery below 10%', type: 'warning', variant: 'warning', autoHide: true })}
          />
          <Button
            testID="snackbar-show-error"
            label="Error"
            buttonColor="error"
            onPress={() => show('error', { message: 'Connection lost', type: 'error', variant: 'error', autoHide: true })}
          />
        </Section>

        <Section title="Action" description="The snackbar stays until the action is pressed or it is hidden.">
          <Button
            testID="snackbar-show-action"
            variation="outlined"
            label="With an Undo action"
            onPress={() =>
              show('action', {
                message: 'Message archived',
                type: 'info',
                showActionButton: true,
                actionButtonLabel: 'Undo',
                shouldHideWhenClickedOnActionButton: true,
                actionButtonOnPress: () => {
                  setActionCount(count => count + 1);
                  setLastAction('undo');
                },
              })
            }
          />
          <Button
            testID="snackbar-show-default-action"
            variation="outlined"
            label="Default action label"
            onPress={() =>
              show('default-action', {
                message: 'Press the default action to hide it',
                type: 'info',
                showActionButton: true,
                shouldHideWhenClickedOnActionButton: true,
                actionButtonOnPress: () => {
                  setActionCount(count => count + 1);
                  setLastAction('default');
                },
              })
            }
          />
        </Section>

        <Section title="Adornment and long message">
          <Button
            testID="snackbar-show-no-adornment"
            variation="outlined"
            label="Without icon"
            onPress={() =>
              show('no-adornment', { message: 'No icon in this one', type: 'info', hideAdornment: true, autoHide: true })
            }
          />
          <Button
            testID="snackbar-show-long"
            variation="outlined"
            label="Long message"
            onPress={() =>
              show('long', {
                message:
                  'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
                type: 'warning',
                autoHide: true,
              })
            }
          />
          <Button
            testID="snackbar-show-truncated"
            variation="outlined"
            label="Truncated message"
            onPress={() =>
              show('truncated', {
                message: 'This message is cut after thirty characters by messageMaxLength',
                type: 'info',
                messageMaxLength: 30,
                autoHide: true,
              })
            }
          />
        </Section>

        <Section title="Persistent" description="No auto hide and no action, use the Hide button at the top.">
          <Button
            testID="snackbar-show-persistent"
            variation="outlined"
            label="Show persistent"
            onPress={() => show('persistent', { message: 'I stay until you hide me', type: 'info' })}
          />
        </Section>
      </GalleryScreen>
      <Snackbar testID="snackbar" position={position} extraSpace={extraSpace} actionButtonProps={{ testID: 'snackbar-action' }} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
});

export default SnackbarScreen;
