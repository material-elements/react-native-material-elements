import React from 'react';
import { Avatar, List, ListItem, ListItemIcon, ListItemText, Switch } from '../../src/packages/react-native-material-elements';
import { DemoBody } from '../components/DemoLabel';
import { GalleryScreen } from '../components/GalleryScreen';
import { Readout } from '../components/Readout';
import { Section } from '../components/Section';
import { useGalleryColors } from '../GalleryContext';
import { sampleImages } from '../sampleImages';

type ListItemProps = React.ComponentProps<typeof ListItem>;

interface RowProps extends Omit<ListItemProps, 'children'> {
  primary: string;
  secondary?: string;
  icon?: React.ReactNode;
}

/** A ListItem with its texts in the gallery colors, so it is readable in light and dark mode. */
const Row = ({ primary, secondary, icon, ...props }: RowProps) => {
  const colors = useGalleryColors();

  return (
    <ListItem {...props}>
      {icon ? <ListItemIcon>{icon}</ListItemIcon> : null}
      <ListItemText
        primary={primary}
        primaryLabelStyles={{ color: colors.text }}
        secondary={secondary}
        secondaryLabelStyles={{ color: colors.secondaryText }}
      />
    </ListItem>
  );
};

const MESSAGES = [
  { primary: 'Brunch this weekend?', secondary: 'Ali Connors', image: sampleImages.sunset },
  { primary: 'Summer BBQ', secondary: 'to Scott, Alex, Jennifer', image: sampleImages.ocean },
  { primary: 'Oui Oui', secondary: 'Sandra Adams', image: sampleImages.forest },
];
const FOLDERS = ['Inbox', 'Drafts', 'Sent'];

const ListScreen = () => {
  const colors = useGalleryColors();
  const [lastPressed, setLastPressed] = React.useState('none');
  const [pressCount, setPressCount] = React.useState(0);
  const [longPressed, setLongPressed] = React.useState('none');
  const [selected, setSelected] = React.useState(0);
  const [notifications, setNotifications] = React.useState(false);
  const [chevronPressed, setChevronPressed] = React.useState(0);
  const [rootPressed, setRootPressed] = React.useState(0);

  const press = (name: string) => () => {
    setLastPressed(name);
    setPressCount(count => count + 1);
  };

  return (
    <GalleryScreen id="list" title="List">
      <Section title="Basic list" description="Pressable rows with a subheader">
        <List testID="list-basic" subheader="Inbox">
          <Row testID="list-item-1" primary="Brunch this weekend?" secondary="Ali Connors" onPress={press('item-1')} />
          <Row testID="list-item-2" primary="Summer BBQ" secondary="to Scott, Alex, Jennifer" onPress={press('item-2')} />
          <Row testID="list-item-3" primary="Oui Oui" onPress={press('item-3')} />
        </List>
        <Readout label="Last pressed" value={lastPressed} testID="list-last-pressed" />
        <Readout label="Presses" value={pressCount} testID="list-press-count" />
      </Section>

      <Section title="Avatars" description="ListItemIcon with an Avatar at the start of each row">
        <List testID="list-avatars" subheader="Messages">
          {MESSAGES.map(({ primary, secondary, image }, index) => (
            <Row
              key={primary}
              testID={`list-avatar-item-${index + 1}`}
              primary={primary}
              secondary={secondary}
              icon={<Avatar source={image} size={36} variation="rounded" />}
              onPress={press(`avatar-${index + 1}`)}
            />
          ))}
        </List>
      </Section>

      <Section title="Selected row" description="selected highlights the active row">
        <List testID="list-selectable">
          {FOLDERS.map((folder, index) => (
            <Row
              key={folder}
              testID={`list-select-${index}`}
              primary={folder}
              selected={selected === index}
              onPress={() => setSelected(index)}
            />
          ))}
        </List>
        <Readout label="Selected" value={FOLDERS[selected]} testID="list-selected" />
      </Section>

      <Section title="End adornments" description="A chevron and a Switch at the end of a row">
        <List testID="list-adornments" subheader="Settings">
          <Row
            testID="list-chevron"
            primary="Wi-Fi"
            secondary="Home network"
            endAdornment={<DemoBody>›</DemoBody>}
            onPress={() => setChevronPressed(count => count + 1)}
          />
          <Row
            testID="list-notifications"
            primary="Notifications"
            endAdornment={
              <Switch
                testID="list-switch"
                containerTestID="list-switch"
                isActive={notifications}
                onToggle={() => setNotifications(value => !value)}
              />
            }
          />
          <Row
            testID="list-root-row"
            primary="Whole row is pressable"
            secondary="actionType root"
            actionType="root"
            endAdornment={<DemoBody>›</DemoBody>}
            onPress={() => setRootPressed(count => count + 1)}
          />
        </List>
        <Readout label="Chevron row pressed" value={chevronPressed} testID="list-chevron-count" />
        <Readout label="Notifications" value={notifications ? 'on' : 'off'} testID="list-notifications-value" />
        <Readout label="Root row pressed" value={rootPressed} testID="list-root-count" />
      </Section>

      <Section title="Disabled and long press">
        <List testID="list-states">
          <Row
            testID="list-item-disabled"
            primary="Disabled row"
            secondary="Cannot be pressed"
            disabled
            onPress={press('disabled')}
          />
          <Row
            testID="list-item-long"
            primary="Long press me"
            secondary="Reports the long press"
            onLongPress={() => setLongPressed('long')}
          />
        </List>
        <Readout label="Long pressed" value={longPressed} testID="list-long-pressed" />
      </Section>

      <Section title="Row styles" description="showDefaultBg, showOutline, softRadius, selected color">
        <List testID="list-styles" disablePadding>
          <Row testID="list-style-bg" primary="Default background" showDefaultBg softRadius />
          <Row testID="list-style-outline" primary="Outlined row" showOutline outlineColor={colors.secondaryText} softRadius />
          <Row testID="list-style-selected" primary="Selected with a color" selected selectedColor={colors.chipSelected} />
        </List>
      </Section>
    </GalleryScreen>
  );
};

export default ListScreen;
