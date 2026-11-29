import React from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import { ActivityIndicator, Button, Text } from '../../src/packages/react-native-material-elements';
import { GalleryScreen } from '../components/GalleryScreen';
import { Readout } from '../components/Readout';
import { Section } from '../components/Section';

type Variant = 'primary' | 'secondary' | 'success' | 'error' | 'info' | 'warning' | 'gray' | 'lightGray';

const VARIANTS: Variant[] = ['primary', 'secondary', 'success', 'error', 'info', 'warning', 'gray', 'lightGray'];

const ActivityIndicatorScreen = () => {
  const [animating, setAnimating] = React.useState(true);
  const [hidesWhenStopped, setHidesWhenStopped] = React.useState(true);

  return (
    <GalleryScreen id="activity-indicator" title="ActivityIndicator">
      <Section title="State">
        <Readout label="Animating" value={animating} testID="activity-indicator-animating" />
        <Readout label="Hides when stopped" value={hidesWhenStopped} testID="activity-indicator-hides" />
      </Section>

      <Section title="Sizes">
        <View style={styles.row}>
          <ActivityIndicator testID="activity-indicator-small" size="small" />
          <ActivityIndicator testID="activity-indicator-large" size="large" />
          {Platform.OS === 'android' ? <ActivityIndicator testID="activity-indicator-number" size={56} /> : null}
        </View>
      </Section>

      <Section title="Variants" description="Theme colors, they follow the theme version and the light / dark mode.">
        <View style={styles.row}>
          {VARIANTS.map(variant => (
            <ActivityIndicator key={variant} testID={`activity-indicator-${variant}`} size="large" variant={variant} />
          ))}
        </View>
      </Section>

      <Section title="Custom color">
        <View style={styles.row}>
          <ActivityIndicator testID="activity-indicator-color" size="large" color="tomato" />
          <ActivityIndicator testID="activity-indicator-color-small" color="#8A2BE2" />
        </View>
      </Section>

      <Section title="Controlled animation" description="animating and hidesWhenStopped control the indicator.">
        <View style={styles.controlled}>
          <ActivityIndicator
            testID="activity-indicator-controlled"
            size="large"
            variant="primary"
            animating={animating}
            hidesWhenStopped={hidesWhenStopped}
          />
          {!animating && hidesWhenStopped ? <Text testID="activity-indicator-hidden-label">Hidden while stopped</Text> : null}
        </View>
        <Button
          testID="activity-indicator-toggle"
          variation="outlined"
          label={animating ? 'Stop animating' : 'Start animating'}
          onPress={() => setAnimating(value => !value)}
        />
        <Button
          testID="activity-indicator-toggle-hides"
          variation="outlined"
          label={hidesWhenStopped ? 'Keep visible when stopped' : 'Hide when stopped'}
          onPress={() => setHidesWhenStopped(value => !value)}
        />
      </Section>
    </GalleryScreen>
  );
};

const styles = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 20 },
  controlled: { minHeight: 48, flexDirection: 'row', alignItems: 'center', gap: 12 },
});

export default ActivityIndicatorScreen;
