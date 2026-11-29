import React from 'react';
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
} from '../../src/packages/react-native-material-elements';
import { GalleryScreen } from '../components/GalleryScreen';
import { Readout } from '../components/Readout';
import { Section } from '../components/Section';

type DialogName = 'basic' | 'full' | 'actions' | 'long' | 'locked';

const LONG_TEXT =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.';

const DialogScreen = () => {
  const [open, setOpen] = React.useState<DialogName | null>(null);
  const [lastAction, setLastAction] = React.useState('none');
  const [closedCount, setClosedCount] = React.useState(0);

  const act = (action: string) => {
    setLastAction(action);
    setOpen(null);
  };

  const dismiss = () => {
    setClosedCount(count => count + 1);
    act('backdrop');
  };

  const dialogProps = (name: DialogName) => ({
    visible: open === name,
    onClose: dismiss,
    onRequestClose: dismiss,
    modalContainerProps: { rootWrapperTestID: `dialog-${name}-backdrop` },
  });

  return (
    <GalleryScreen id="dialog" title="Dialog">
      <Section title="State">
        <Readout label="Open" value={open ?? 'none'} testID="dialog-open-state" />
        <Readout label="Last action" value={lastAction} testID="dialog-last-action" />
        <Readout label="Dismissed by backdrop" value={closedCount} testID="dialog-dismissed" />
      </Section>

      <Section title="Variations">
        <Button testID="dialog-open-basic" label="Basic dialog" onPress={() => setOpen('basic')} />
        <Button testID="dialog-open-full" variation="outlined" label="Full width" onPress={() => setOpen('full')} />
        <Button testID="dialog-open-actions" variation="outlined" label="Three actions" onPress={() => setOpen('actions')} />
        <Button testID="dialog-open-long" variation="outlined" label="Long content" onPress={() => setOpen('long')} />
        <Button
          testID="dialog-open-locked"
          variation="text"
          label="Only closes with a button"
          onPress={() => setOpen('locked')}
        />
      </Section>

      <Dialog {...dialogProps('basic')}>
        <DialogTitle testID="dialog-basic-title">Subscribe</DialogTitle>
        <DialogContent>
          <DialogContentText>We will send you updates occasionally.</DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button testID="dialog-basic-cancel" variation="text" label="Cancel" onPress={() => act('basic-cancel')} />
          <Button testID="dialog-basic-agree" variation="text" label="Subscribe" onPress={() => act('basic-agree')} />
        </DialogActions>
      </Dialog>

      <Dialog {...dialogProps('full')} fullWidth>
        <DialogTitle>Terms</DialogTitle>
        <DialogContent>
          <DialogContentText gutterBottom>Please accept the terms to continue.</DialogContentText>
        </DialogContent>
        <DialogActions align="center">
          <Button testID="dialog-full-accept" variation="text" label="Accept" onPress={() => act('full-accept')} />
        </DialogActions>
      </Dialog>

      <Dialog {...dialogProps('actions')}>
        <DialogTitle>Delete conversation?</DialogTitle>
        <DialogContent>
          <DialogContentText>This action cannot be undone.</DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button testID="dialog-actions-cancel" variation="text" label="Cancel" onPress={() => act('actions-cancel')} />
          <Button testID="dialog-actions-archive" variation="text" label="Archive" onPress={() => act('actions-archive')} />
          <Button testID="dialog-actions-delete" variation="text" label="Delete" onPress={() => act('actions-delete')} />
        </DialogActions>
      </Dialog>

      <Dialog {...dialogProps('long')}>
        <DialogTitle>Privacy policy</DialogTitle>
        <DialogContent>
          <DialogContentText>{LONG_TEXT}</DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button testID="dialog-long-close" variation="text" label="Close" onPress={() => act('long-close')} />
        </DialogActions>
      </Dialog>

      <Dialog
        visible={open === 'locked'}
        onRequestClose={() => undefined}
        modalContainerProps={{ rootWrapperTestID: 'dialog-locked-backdrop' }}>
        <DialogTitle>Notice</DialogTitle>
        <DialogContent>
          <DialogContentText>A press outside of the dialog does not close it.</DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button testID="dialog-locked-ok" variation="text" label="OK" onPress={() => act('locked-ok')} />
        </DialogActions>
      </Dialog>
    </GalleryScreen>
  );
};

export default DialogScreen;
