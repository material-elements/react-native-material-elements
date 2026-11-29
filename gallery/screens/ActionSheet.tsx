import React from 'react';
import { ActionSheet, Button, Text } from '../../src/packages/react-native-material-elements';
import { GalleryScreen } from '../components/GalleryScreen';
import { Readout } from '../components/Readout';
import { Section } from '../components/Section';

type SheetName = 'basic' | 'plain' | 'cancel' | 'icons' | 'sticky' | 'locked';

const ActionSheetScreen = () => {
  const [open, setOpen] = React.useState<SheetName | null>(null);
  const [lastAction, setLastAction] = React.useState('none');
  const [closedCount, setClosedCount] = React.useState(0);
  const [favorite, setFavorite] = React.useState(false);

  const close = () => {
    setClosedCount(count => count + 1);
    setOpen(null);
  };

  const choose = (label: string) => () => setLastAction(label);

  return (
    <GalleryScreen id="action-sheet" title="ActionSheet">
      <Section title="State">
        <Readout label="Open" value={open ?? 'none'} testID="action-sheet-open-state" />
        <Readout label="Last action" value={lastAction} testID="action-sheet-last-action" />
        <Readout label="Closed (onClose calls)" value={closedCount} testID="action-sheet-closed" />
        <Readout label="Favorite" value={favorite} testID="action-sheet-favorite" />
      </Section>

      <Section title="Variations">
        <Button testID="action-sheet-open-basic" label="Title, message and destructive" onPress={() => setOpen('basic')} />
        <Button testID="action-sheet-open-plain" variation="outlined" label="Options only" onPress={() => setOpen('plain')} />
        <Button
          testID="action-sheet-open-cancel"
          variation="outlined"
          label="With a cancel action"
          onPress={() => setOpen('cancel')}
        />
        <Button testID="action-sheet-open-icons" variation="outlined" label="With icons" onPress={() => setOpen('icons')} />
        <Button
          testID="action-sheet-open-sticky"
          variation="outlined"
          label="Stays open after a press"
          onPress={() => setOpen('sticky')}
        />
        <Button
          testID="action-sheet-open-locked"
          variation="text"
          label="Backdrop does not close it"
          onPress={() => setOpen('locked')}
        />
      </Section>

      <ActionSheet
        testID="action-sheet-basic"
        visible={open === 'basic'}
        onClose={close}
        title="Delete conversation?"
        message="This action cannot be undone."
        options={[
          { label: 'Mute', onPress: choose('Mute') },
          { label: 'Archive', disabled: true, onPress: choose('Archive') },
          { label: 'Delete', destructive: true, onPress: choose('Delete') },
        ]}
      />

      <ActionSheet
        testID="action-sheet-plain"
        visible={open === 'plain'}
        onClose={close}
        options={[
          { label: 'Take photo', onPress: choose('Take photo') },
          { label: 'Choose from library', onPress: choose('Choose from library') },
        ]}
      />

      <ActionSheet
        testID="action-sheet-cancel"
        visible={open === 'cancel'}
        onClose={close}
        showCancel
        cancelLabel="Dismiss"
        title="Share"
        options={[
          { label: 'Copy link', onPress: choose('Copy link') },
          { label: 'Send by email', onPress: choose('Send by email') },
        ]}
      />

      <ActionSheet
        testID="action-sheet-icons"
        visible={open === 'icons'}
        onClose={close}
        options={[
          { label: 'Favorite', icon: <Text>★</Text>, onPress: choose('Favorite') },
          { label: 'Share', icon: <Text>↗</Text>, onPress: choose('Share') },
          { label: 'Remove', icon: <Text>✕</Text>, destructive: true, onPress: choose('Remove') },
        ]}
      />

      <ActionSheet
        testID="action-sheet-sticky"
        visible={open === 'sticky'}
        onClose={close}
        closeOnOptionPress={false}
        showCancel
        cancelLabel="Done"
        title="Photo"
        message="The sheet stays open when an option is pressed."
        options={[
          { label: favorite ? 'Remove from favorites' : 'Add to favorites', onPress: () => setFavorite(value => !value) },
        ]}
      />

      <ActionSheet
        testID="action-sheet-locked"
        visible={open === 'locked'}
        onClose={close}
        dismissOnBackdropPress={false}
        showCancel
        title="Pick one"
        options={[{ label: 'Option', onPress: choose('Locked option') }]}
      />
    </GalleryScreen>
  );
};

export default ActionSheetScreen;
