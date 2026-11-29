import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Button, Drawer, Text } from '../../src/packages/react-native-material-elements';
import { GalleryScreen } from '../components/GalleryScreen';
import { Readout } from '../components/Readout';
import { Section } from '../components/Section';

type DrawerName = 'left' | 'right' | 'wide' | 'locked';

const ITEMS = ['Inbox', 'Sent', 'Drafts'];

const DrawerScreen = () => {
  const [open, setOpen] = React.useState<DrawerName | null>(null);
  const [sidebarOpen, setSidebarOpen] = React.useState(true);
  const [closedCount, setClosedCount] = React.useState(0);
  const [lastItem, setLastItem] = React.useState('none');

  const close = () => {
    setClosedCount(count => count + 1);
    setOpen(null);
  };

  const renderItems = (name: string) =>
    ITEMS.map(item => (
      <Button
        key={item}
        testID={`drawer-${name}-item-${item.toLowerCase()}`}
        variation="text"
        label={item}
        onPress={() => {
          setLastItem(`${name}:${item}`);
          setOpen(null);
        }}
      />
    ));

  return (
    <GalleryScreen id="drawer" title="Drawer">
      <Section title="State">
        <Readout label="Open" value={open ?? 'none'} testID="drawer-open-state" />
        <Readout label="Closed (onClose calls)" value={closedCount} testID="drawer-closed" />
        <Readout label="Last item" value={lastItem} testID="drawer-last-item" />
        <Readout label="Sidebar open" value={sidebarOpen} testID="drawer-sidebar-open" />
      </Section>

      <Section title="Temporary drawer">
        <Button testID="drawer-open-left" label="Left drawer" onPress={() => setOpen('left')} />
        <Button testID="drawer-open-right" variation="outlined" label="Right drawer" onPress={() => setOpen('right')} />
        <Button testID="drawer-open-wide" variation="outlined" label="80% wide drawer" onPress={() => setOpen('wide')} />
        <Button
          testID="drawer-open-locked"
          variation="text"
          label="No backdrop press, no swipe"
          onPress={() => setOpen('locked')}
        />
      </Section>

      <Section title="Persistent drawer" description="Part of the layout, the content next to it reflows.">
        <Button
          testID="drawer-sidebar-toggle"
          variation="outlined"
          label={sidebarOpen ? 'Hide sidebar' : 'Show sidebar'}
          onPress={() => setSidebarOpen(value => !value)}
        />
        <View testID="drawer-persistent-layout" style={styles.layout}>
          <Drawer testID="drawer-persistent" variant="persistent" open={sidebarOpen} width={140}>
            <Text style={styles.text}>Sidebar</Text>
            <Text style={styles.text}>Inbox</Text>
            <Text style={styles.text}>Sent</Text>
          </Drawer>
          <View style={styles.main}>
            <Text style={styles.text}>The content next to the persistent drawer.</Text>
          </View>
        </View>
      </Section>

      <Drawer testID="drawer-left" open={open === 'left'} onClose={close}>
        <Text style={styles.title}>Menu</Text>
        {renderItems('left')}
        <Button testID="drawer-left-close" variation="outlined" label="Close" onPress={() => setOpen(null)} />
      </Drawer>

      <Drawer testID="drawer-right" anchor="right" open={open === 'right'} onClose={close}>
        <Text style={styles.title}>Settings</Text>
        {renderItems('right')}
      </Drawer>

      <Drawer testID="drawer-wide" width="80%" open={open === 'wide'} onClose={close}>
        <Text style={styles.title}>Wide drawer</Text>
        <Text style={styles.text}>This drawer is 80% of the window wide.</Text>
        <Button testID="drawer-wide-close" variation="outlined" label="Close" onPress={() => setOpen(null)} />
      </Drawer>

      <Drawer
        testID="drawer-locked"
        anchor="right"
        open={open === 'locked'}
        onClose={close}
        dismissOnBackdropPress={false}
        swipeToClose={false}>
        <Text style={styles.title}>Locked</Text>
        <Text style={styles.text}>Only the button closes this drawer.</Text>
        <Button testID="drawer-locked-done" variation="outlined" label="Done" onPress={() => setOpen(null)} />
      </Drawer>
    </GalleryScreen>
  );
};

const styles = StyleSheet.create({
  title: { fontSize: 20, fontWeight: '600', padding: 16 },
  text: { paddingHorizontal: 16, paddingVertical: 8 },
  layout: { flexDirection: 'row', height: 160, overflow: 'hidden' },
  main: { flex: 1, justifyContent: 'center' },
});

export default DrawerScreen;
