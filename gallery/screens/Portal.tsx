import React from 'react';
import { StyleSheet, Text } from 'react-native';
import { Box, Button, Portal } from '../../src/packages/react-native-material-elements';
import { GalleryScreen } from '../components/GalleryScreen';
import { Readout } from '../components/Readout';
import { Section } from '../components/Section';
import { useGalleryColors } from '../GalleryContext';

type Origin = 'center' | 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
type PortalName = Origin | 'fade' | 'bottom';
type Container = 'center' | 'topLeft' | 'topRight' | 'bottomLeft' | 'bottomRight' | 'bottom';

interface PortalDemo {
  name: PortalName;
  label: string;
  container: Container;
  origin?: Origin;
  animationType?: 'none' | 'slide' | 'fade';
}

const DEMOS: PortalDemo[] = [
  { name: 'center', label: 'Center (slide)', container: 'center' },
  { name: 'top-left', label: 'Scale from top-left', container: 'topLeft', origin: 'top-left', animationType: 'fade' },
  { name: 'top-right', label: 'Scale from top-right', container: 'topRight', origin: 'top-right', animationType: 'fade' },
  { name: 'bottom-left', label: 'Scale from bottom-left', container: 'bottomLeft', origin: 'bottom-left', animationType: 'fade' },
  {
    name: 'bottom-right',
    label: 'Scale from bottom-right',
    container: 'bottomRight',
    origin: 'bottom-right',
    animationType: 'fade',
  },
  { name: 'fade', label: 'Fade animation', container: 'center', animationType: 'fade' },
  { name: 'bottom', label: 'Aligned to the bottom', container: 'bottom', animationType: 'fade' },
];

const PortalScreen = () => {
  const colors = useGalleryColors();
  const [open, setOpen] = React.useState<PortalName | null>(null);
  const [closedCount, setClosedCount] = React.useState(0);
  const [lastAction, setLastAction] = React.useState('none');

  const dismiss = () => {
    setClosedCount(count => count + 1);
    setOpen(null);
  };

  return (
    <GalleryScreen id="portal" title="Portal">
      <Section title="State">
        <Readout label="Open" value={open ?? 'none'} testID="portal-open-state" />
        <Readout label="Closed (onClose calls)" value={closedCount} testID="portal-closed" />
        <Readout label="Last action" value={lastAction} testID="portal-last-action" />
      </Section>

      <Section
        title="Portals"
        description="Content above the whole screen in a transparent Modal. A press outside of it calls onClose.">
        {DEMOS.map(({ name, label }, index) => (
          <Button
            key={name}
            testID={`portal-open-${name}`}
            variation={index === 0 ? 'contained' : 'outlined'}
            label={label}
            onPress={() => setOpen(name)}
          />
        ))}
      </Section>

      {DEMOS.map(({ name, label, container, origin, animationType }) => (
        <Portal
          key={name}
          visible={open === name}
          origin={origin}
          animationType={animationType}
          onClose={dismiss}
          onRequestClose={dismiss}
          modalContainerProps={{ rootWrapperTestID: `portal-${name}-backdrop`, style: styles[container] }}>
          <Box testID={`portal-${name}-content`} style={[styles.card, { backgroundColor: colors.surface }]}>
            <Text style={[styles.cardTitle, { color: colors.text }]}>{label}</Text>
            <Text style={{ color: colors.secondaryText }}>Hello from the portal</Text>
            <Button
              testID={`portal-${name}-close`}
              variation="text"
              label="Close"
              onPress={() => {
                setLastAction(`${name}-close`);
                setOpen(null);
              }}
            />
          </Box>
        </Portal>
      ))}
    </GalleryScreen>
  );
};

const styles = StyleSheet.create({
  card: { padding: 20, borderRadius: 12, minWidth: 220, gap: 8 },
  cardTitle: { fontSize: 17, fontWeight: '600' },
  center: { alignItems: 'center', justifyContent: 'center' },
  topLeft: { alignItems: 'flex-start', justifyContent: 'flex-start', padding: 48 },
  topRight: { alignItems: 'flex-end', justifyContent: 'flex-start', padding: 48 },
  bottomLeft: { alignItems: 'flex-start', justifyContent: 'flex-end', padding: 48 },
  bottomRight: { alignItems: 'flex-end', justifyContent: 'flex-end', padding: 48 },
  bottom: { alignItems: 'stretch', justifyContent: 'flex-end', padding: 24 },
});

export default PortalScreen;
