import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { BackgroundFill, Button } from '../../src/packages/react-native-material-elements';
import { GalleryScreen } from '../components/GalleryScreen';
import { Readout } from '../components/Readout';
import { Section } from '../components/Section';
import { sampleImages } from '../sampleImages';

const RESIZE_MODES = ['cover', 'contain', 'stretch'] as const;

const OnImage = ({ title, subtitle, testID }: { title: string; subtitle?: string; testID?: string }) => (
  <View>
    <Text testID={testID} style={styles.title}>
      {title}
    </Text>
    {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
  </View>
);

const BackgroundFillScreen = () => {
  const [overlay, setOverlay] = React.useState(true);
  const [modeIndex, setModeIndex] = React.useState(0);
  const [pressed, setPressed] = React.useState(0);
  const resizeMode = RESIZE_MODES[modeIndex];

  return (
    <GalleryScreen id="background-fill" title="BackgroundFill">
      <Section title="Image without overlay">
        <BackgroundFill
          testID="background-fill-plain"
          image={{ source: sampleImages.sunset }}
          contentContainerStyle={styles.padded}
          style={styles.card}>
          <OnImage title="Plain image" subtitle="Content is rendered above the image" testID="background-fill-plain-title" />
        </BackgroundFill>
      </Section>

      <Section title="Image with the default overlay" description="overlay adds a translucent black layer (20%)">
        <BackgroundFill
          testID="background-fill-overlay"
          image={{ source: sampleImages.ocean, resizeMode: 'cover' }}
          overlay
          contentContainerStyle={styles.padded}
          style={styles.card}>
          <OnImage title="With overlay" subtitle="Easier to read" testID="background-fill-overlay-title" />
        </BackgroundFill>
      </Section>

      <Section title="Custom overlay" description="overlayStyle changes the color of the layer">
        <BackgroundFill
          testID="background-fill-custom-overlay"
          image={{ source: sampleImages.forest }}
          overlay
          overlayStyle={styles.darkOverlay}
          contentContainerStyle={styles.padded}
          style={styles.card}>
          <OnImage title="Dark overlay" subtitle="rgba(0, 0, 0, 0.6)" />
        </BackgroundFill>
      </Section>

      <Section title="Solid color" description="Without an image the style sets the background">
        <BackgroundFill testID="background-fill-solid" contentContainerStyle={styles.padded} style={[styles.card, styles.solid]}>
          <OnImage title="No image" subtitle="Background color from style" />
        </BackgroundFill>
      </Section>

      <Section title="Controlled" description="Toggle the overlay, change the resize mode and press a button on top">
        <BackgroundFill
          testID="background-fill-controlled"
          image={{ source: sampleImages.grape, resizeMode }}
          overlay={overlay}
          contentContainerStyle={styles.padded}
          style={[styles.card, styles.solid]}>
          <OnImage title="Controlled" subtitle={`resizeMode ${resizeMode}`} />
          <View style={styles.action}>
            <Button
              testID="background-fill-action"
              size="small"
              label="Press me"
              onPress={() => setPressed(count => count + 1)}
            />
          </View>
        </BackgroundFill>
        <View style={styles.buttons}>
          <Button
            testID="background-fill-toggle-overlay"
            size="small"
            variation="outlined"
            label={overlay ? 'Hide overlay' : 'Show overlay'}
            onPress={() => setOverlay(value => !value)}
          />
          <Button
            testID="background-fill-next-mode"
            size="small"
            variation="outlined"
            label="Next resize mode"
            onPress={() => setModeIndex(index => (index + 1) % RESIZE_MODES.length)}
          />
        </View>
        <Readout label="Overlay" value={overlay ? 'on' : 'off'} testID="background-fill-overlay-value" />
        <Readout label="Resize mode" value={resizeMode} testID="background-fill-resize-mode" />
        <Readout label="Content button pressed" value={pressed} testID="background-fill-pressed" />
      </Section>
    </GalleryScreen>
  );
};

const styles = StyleSheet.create({
  card: { height: 150, borderRadius: 12, overflow: 'hidden', justifyContent: 'flex-end' },
  padded: { padding: 16 },
  darkOverlay: { backgroundColor: 'rgba(0, 0, 0, 0.6)' },
  solid: { backgroundColor: '#1976D2' },
  title: { color: '#FFFFFF', fontSize: 20, fontWeight: '700' },
  subtitle: { color: '#FFFFFF', fontSize: 13, marginTop: 2 },
  action: { marginTop: 8, alignSelf: 'flex-start' },
  buttons: { flexDirection: 'row', gap: 8, flexWrap: 'wrap' },
});

export default BackgroundFillScreen;
