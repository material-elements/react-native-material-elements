import React from 'react';
import { StyleSheet, Text } from 'react-native';
import { AppBar, AppBarItem, Button } from '../../src/packages/react-native-material-elements';
import { DemoLabel } from '../components/DemoLabel';
import { GalleryScreen } from '../components/GalleryScreen';
import { Readout } from '../components/Readout';
import { Section } from '../components/Section';
import { useGalleryColors } from '../GalleryContext';

const BRAND = '#6200EE';

const AppBarScreen = () => {
  const colors = useGalleryColors();
  const [lastAction, setLastAction] = React.useState('none');
  const [actions, setActions] = React.useState(0);
  const surface = { backgroundColor: colors.surface };

  const act = (name: string) => () => {
    setLastAction(name);
    setActions(count => count + 1);
  };

  return (
    <GalleryScreen id="app-bar" title="AppBar">
      <Section title="Title only">
        <AppBar testID="app-bar-title-only" title="Inbox" style={surface} />
      </Section>

      <Section title="Leading and trailing actions" description="No title: the items sit at both edges">
        <AppBar testID="app-bar-actions" style={surface}>
          <AppBarItem>
            <Button testID="app-bar-back" variation="text" size="small" label="Back" onPress={act('back')} />
          </AppBarItem>
          <AppBarItem>
            <Button testID="app-bar-edit" variation="text" size="small" label="Edit" onPress={act('edit')} />
          </AppBarItem>
        </AppBar>
      </Section>

      <Section title="Title with actions" description="The iOS design centers the title over the whole bar">
        <AppBar testID="app-bar-with-title" title="Messages" style={surface}>
          <AppBarItem>
            <Button testID="app-bar-menu" variation="text" size="small" label="Menu" onPress={act('menu')} />
          </AppBarItem>
          <AppBarItem>
            <Button testID="app-bar-compose" variation="text" size="small" label="Compose" onPress={act('compose')} />
          </AppBarItem>
        </AppBar>
      </Section>

      <Section title="Custom background and title node" description="Any node can be the title, the bar color comes from style">
        <AppBar
          testID="app-bar-colored"
          title={
            <Text testID="app-bar-colored-title" style={styles.coloredTitle}>
              Settings
            </Text>
          }
          style={styles.colored}>
          <AppBarItem>
            <Button testID="app-bar-done" variation="text" size="small" label="Done" labelColor="#FFFFFF" onPress={act('done')} />
          </AppBarItem>
        </AppBar>
      </Section>

      <Section title="Long title">
        <AppBar testID="app-bar-long-title" title="A very long title that has to be truncated or wrapped" style={surface}>
          <AppBarItem>
            <Button testID="app-bar-long-action" variation="text" size="small" label="Go" onPress={act('go')} />
          </AppBarItem>
        </AppBar>
        <DemoLabel>The bars above are rendered inside the screen, they are not fixed to the top.</DemoLabel>
      </Section>

      <Section title="Result">
        <Readout label="Last action" value={lastAction} testID="app-bar-last-action" />
        <Readout label="Actions pressed" value={actions} testID="app-bar-action-count" />
      </Section>
    </GalleryScreen>
  );
};

const styles = StyleSheet.create({
  colored: { backgroundColor: BRAND },
  coloredTitle: { flex: 1, color: '#FFFFFF', fontSize: 20, fontWeight: '500', textAlign: 'center' },
});

export default AppBarScreen;
