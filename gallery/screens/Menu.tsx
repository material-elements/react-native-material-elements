import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Button, ListItem, ListItemText, Menu } from '../../src/packages/react-native-material-elements';
import { GalleryScreen } from '../components/GalleryScreen';
import { Readout } from '../components/Readout';
import { Section } from '../components/Section';

const ACTIONS = ['Edit', 'Duplicate', 'Delete'];

interface AnchorRect {
  x: number;
  y: number;
  width: number;
  height: number;
  pageX: number;
  pageY: number;
}

/** Measures the trigger so the menu can be anchored to it. */
const useMenuAnchor = () => {
  const triggerRef = React.useRef<View>(null);
  const [open, setOpen] = React.useState(false);
  const [anchorEl, setAnchorEl] = React.useState<AnchorRect | null>(null);

  const openMenu = () => {
    triggerRef.current?.measure((x, y, width, height, pageX, pageY) => {
      setAnchorEl({ x, y, width, height, pageX, pageY });
      setOpen(true);
    });
  };

  return { triggerRef, open, anchorEl, openMenu, closeMenu: () => setOpen(false) };
};

interface MenuDemoProps {
  /** Section id: testIDs are `menu-<id>-trigger`, `menu-<id>` (the surface), `menu-<id>-backdrop`, `menu-<id>-item-<action>` */
  id: string;
  title: string;
  description?: string;
  triggerLabel: string;
  align?: 'left' | 'right';
  menuProps?: Partial<React.ComponentProps<typeof Menu>>;
}

const MenuDemo = ({ id, title, description, triggerLabel, align = 'left', menuProps }: MenuDemoProps) => {
  const { triggerRef, open, anchorEl, openMenu, closeMenu } = useMenuAnchor();
  const [action, setAction] = React.useState('none');
  const [closeCount, setCloseCount] = React.useState(0);

  const choose = (name: string) => {
    setAction(name);
    closeMenu();
  };

  return (
    <Section title={title} description={description}>
      <View style={align === 'right' ? styles.right : styles.left}>
        <Button ref={triggerRef} testID={`menu-${id}-trigger`} label={triggerLabel} variation="outlined" onPress={openMenu} />
      </View>
      <Menu
        testID={`menu-${id}`}
        portalTestId={`menu-${id}-portal`}
        portalProps={{ modalContainerProps: { testID: `menu-${id}-backdrop` } }}
        open={open}
        anchorEl={anchorEl}
        onClose={() => {
          setCloseCount(count => count + 1);
          closeMenu();
        }}
        {...menuProps}>
        {ACTIONS.map(name => (
          <ListItem key={name} testID={`menu-${id}-item-${name.toLowerCase()}`} onPress={() => choose(name)}>
            <ListItemText primary={name} />
          </ListItem>
        ))}
      </Menu>
      <Readout label="Open" value={open ? 'open' : 'closed'} testID={`menu-${id}-state`} />
      <Readout label="Last action" value={action} testID={`menu-${id}-action`} />
      <Readout label="Dismissed" value={closeCount} testID={`menu-${id}-dismissed`} />
    </Section>
  );
};

const MenuScreen = () => (
  <GalleryScreen id="menu" title="Menu">
    <MenuDemo id="basic" title="Basic" description="anchored below the trigger" triggerLabel="Open menu" />
    <MenuDemo
      id="right"
      title="Anchored to the right edge"
      description="the menu is aligned to the right of the anchor when it would overflow"
      triggerLabel="Right"
      align="right"
    />
    <MenuDemo id="full-width" title="Full width" triggerLabel="Full width menu" menuProps={{ fullWidth: true }} />
    <MenuDemo
      id="custom"
      title="Custom surface"
      description="width, border color and a bigger gap"
      triggerLabel="Custom menu"
      menuProps={{ width: 220, borderColor: '#1A73E8', elemSpace: 12 }}
    />
  </GalleryScreen>
);

const styles = StyleSheet.create({
  left: { alignItems: 'flex-start' },
  right: { alignItems: 'flex-end' },
});

export default MenuScreen;
