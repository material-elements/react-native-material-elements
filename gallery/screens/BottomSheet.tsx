import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { BottomSheet, Button, Text } from '../../src/packages/react-native-material-elements';
import { GalleryScreen } from '../components/GalleryScreen';
import { Readout } from '../components/Readout';
import { Section } from '../components/Section';

type SheetName = 'basic' | 'snap' | 'list' | 'modal' | 'bare';

const SNAP_POINTS = [0.3, 0.6, 0.9];
const ITEMS = Array.from({ length: 20 }, (_, index) => `Item ${index + 1}`);

const BottomSheetScreen = () => {
  const [open, setOpen] = React.useState<SheetName | null>(null);
  const [closedCount, setClosedCount] = React.useState(0);
  const [snapIndex, setSnapIndex] = React.useState(1);
  const [accepted, setAccepted] = React.useState(0);

  const close = () => {
    setClosedCount(count => count + 1);
    setOpen(null);
  };

  return (
    <GalleryScreen id="bottom-sheet" title="BottomSheet">
      <Section title="State">
        <Readout label="Open" value={open ?? 'none'} testID="bottom-sheet-open-state" />
        <Readout label="Closed (onClose calls)" value={closedCount} testID="bottom-sheet-closed" />
        <Readout label="Snap index" value={snapIndex} testID="bottom-sheet-snap-index" />
        <Readout label="Accepted" value={accepted} testID="bottom-sheet-accepted" />
      </Section>

      <Section title="Variations">
        <Button testID="bottom-sheet-open-basic" label="Basic (one snap point)" onPress={() => setOpen('basic')} />
        <Button
          testID="bottom-sheet-open-snap"
          variation="outlined"
          label="Snap points 30% / 60% / 90%"
          onPress={() => {
            setSnapIndex(1);
            setOpen('snap');
          }}
        />
        <Button testID="bottom-sheet-open-list" variation="outlined" label="Scrollable list" onPress={() => setOpen('list')} />
        <Button
          testID="bottom-sheet-open-modal"
          variation="outlined"
          label="Only closes with a button"
          onPress={() => setOpen('modal')}
        />
        <Button testID="bottom-sheet-open-bare" variation="text" label="No handle, no title" onPress={() => setOpen('bare')} />
      </Section>

      <BottomSheet testID="bottom-sheet-basic" visible={open === 'basic'} onClose={close} title="Filters">
        <Text style={styles.content}>Sheet content at half of the window height.</Text>
        <Button testID="bottom-sheet-basic-apply" label="Apply" onPress={close} />
      </BottomSheet>

      <BottomSheet
        testID="bottom-sheet-snap"
        visible={open === 'snap'}
        onClose={close}
        title="Snap points"
        snapPoints={SNAP_POINTS}
        initialSnapIndex={1}
        onSnapChange={setSnapIndex}>
        <Text style={styles.content}>
          Drag the sheet between 30%, 60% and 90% of the window height, or below 30% to dismiss it.
        </Text>
      </BottomSheet>

      <BottomSheet
        testID="bottom-sheet-list"
        visible={open === 'list'}
        onClose={close}
        title="Scrollable content"
        snapPoints={[0.5, 0.9]}>
        <ScrollView testID="bottom-sheet-list-scroll" contentContainerStyle={styles.list}>
          {ITEMS.map(item => (
            <Text key={item} testID={`bottom-sheet-list-${item.replace(' ', '-').toLowerCase()}`} style={styles.listItem}>
              {item}
            </Text>
          ))}
        </ScrollView>
      </BottomSheet>

      <BottomSheet
        testID="bottom-sheet-modal"
        visible={open === 'modal'}
        onClose={close}
        dismissOnBackdropPress={false}
        swipeToDismiss={false}
        showHandle={false}
        title="Terms">
        <Text style={styles.content}>Accept the terms to continue.</Text>
        <Button
          testID="bottom-sheet-modal-accept"
          label="Accept"
          onPress={() => {
            setAccepted(count => count + 1);
            setOpen(null);
          }}
        />
      </BottomSheet>

      <BottomSheet testID="bottom-sheet-bare" visible={open === 'bare'} onClose={close} showHandle={false} snapPoints={[200]}>
        <Text style={styles.content}>A 200 px sheet without a handle and without a title.</Text>
      </BottomSheet>
    </GalleryScreen>
  );
};

const styles = StyleSheet.create({
  content: { marginBottom: 12 },
  list: { paddingBottom: 160 },
  listItem: { paddingVertical: 10 },
});

export default BottomSheetScreen;
