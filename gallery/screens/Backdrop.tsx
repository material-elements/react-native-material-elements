import React from 'react';
import { StyleSheet, Text } from 'react-native';
import { Backdrop, Button } from '../../src/packages/react-native-material-elements';
import { GalleryScreen } from '../components/GalleryScreen';
import { Readout } from '../components/Readout';
import { Section } from '../components/Section';

type BackdropName = 'default' | 'small' | 'custom' | 'timed';

const TIMED_DURATION = 1500;

const BackdropScreen = () => {
  const [open, setOpen] = React.useState<BackdropName | null>(null);
  const [closedCount, setClosedCount] = React.useState(0);
  const [lastClose, setLastClose] = React.useState('none');
  const timer = React.useRef<ReturnType<typeof setTimeout>>();

  React.useEffect(() => () => clearTimeout(timer.current), []);

  const dismiss = (reason: string) => {
    clearTimeout(timer.current);
    setClosedCount(count => count + 1);
    setLastClose(reason);
    setOpen(null);
  };

  const openTimed = () => {
    setOpen('timed');
    timer.current = setTimeout(() => dismiss('timeout'), TIMED_DURATION);
  };

  return (
    <GalleryScreen id="backdrop" title="Backdrop">
      <Section title="State">
        <Readout label="Open" value={open ?? 'none'} testID="backdrop-open-state" />
        <Readout label="Closed" value={closedCount} testID="backdrop-closed" />
        <Readout label="Last close" value={lastClose} testID="backdrop-last-close" />
      </Section>

      <Section title="Default loader" description="A press on the dimmed area closes the backdrop.">
        <Button testID="backdrop-open-default" label="Large loader" onPress={() => setOpen('default')} />
        <Button testID="backdrop-open-small" variation="outlined" label="Small custom loader" onPress={() => setOpen('small')} />
        <Button
          testID="backdrop-open-timed"
          variation="outlined"
          label={`Closes itself after ${TIMED_DURATION} ms`}
          onPress={openTimed}
        />
      </Section>

      <Section title="Custom content">
        <Button testID="backdrop-open-custom" variation="outlined" label="Custom children" onPress={() => setOpen('custom')} />
      </Section>

      <Backdrop
        visible={open === 'default'}
        onClose={() => dismiss('default')}
        onRequestClose={() => dismiss('default')}
        activityIndicatorTestId="backdrop-default-indicator"
        modalContainerProps={{ rootWrapperTestID: 'backdrop-default-root' }}
      />

      <Backdrop
        visible={open === 'small'}
        onClose={() => dismiss('small')}
        onRequestClose={() => dismiss('small')}
        activityIndicatorTestId="backdrop-small-indicator"
        activityIndicatorProps={{ size: 'small', color: 'tomato' }}
        modalContainerProps={{ rootWrapperTestID: 'backdrop-small-root' }}
      />

      <Backdrop
        visible={open === 'timed'}
        onClose={() => dismiss('timed-backdrop')}
        onRequestClose={() => dismiss('timed-backdrop')}
        activityIndicatorTestId="backdrop-timed-indicator"
        modalContainerProps={{ rootWrapperTestID: 'backdrop-timed-root' }}
      />

      <Backdrop
        visible={open === 'custom'}
        onClose={() => dismiss('custom')}
        onRequestClose={() => dismiss('custom')}
        childWrapperContainerStyles={styles.customWrapper}
        modalContainerProps={{ rootWrapperTestID: 'backdrop-custom-root' }}>
        <Text testID="backdrop-custom-content" style={styles.customText}>
          Please wait...
        </Text>
      </Backdrop>
    </GalleryScreen>
  );
};

const styles = StyleSheet.create({
  customWrapper: { padding: 24 },
  customText: { color: '#FFFFFF', fontSize: 18, fontWeight: '600' },
});

export default BackdropScreen;
