import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Button, ProgressBar } from '../../src/packages/react-native-material-elements';
import { DemoRow } from '../components/DemoLabel';
import { GalleryScreen } from '../components/GalleryScreen';
import { Readout } from '../components/Readout';
import { Section } from '../components/Section';

const VARIANTS = ['primary', 'secondary', 'success', 'error', 'info', 'warning', 'gray', 'lightGray'] as const;
const STEP = 10;

const ProgressBarScreen = () => {
  const [percent, setPercent] = React.useState(40);
  const [indeterminate, setIndeterminate] = React.useState(false);

  return (
    <GalleryScreen id="progress-bar" title="ProgressBar">
      <Section title="Variants" description="progress 0.6 in every theme color">
        {VARIANTS.map(variant => (
          <DemoRow key={variant} label={variant}>
            <ProgressBar testID={`progress-bar-variant-${variant}`} progress={0.6} variant={variant} />
          </DemoRow>
        ))}
      </Section>

      <Section title="Sizes and shapes">
        <DemoRow label="height 4">
          <ProgressBar testID="progress-bar-size-small" progress={0.3} variant="primary" height={4} />
        </DemoRow>
        <DemoRow label="default height">
          <ProgressBar testID="progress-bar-size-default" progress={0.5} variant="primary" />
        </DemoRow>
        <DemoRow label="height 16, radius 8">
          <ProgressBar testID="progress-bar-size-large" progress={0.7} variant="primary" height={16} borderRadius={8} />
        </DemoRow>
        <DemoRow label="removeBorder">
          <ProgressBar testID="progress-bar-no-border" progress={0.9} variant="error" removeBorder />
        </DemoRow>
        <DemoRow label="empty (0) and full (1)">
          <ProgressBar testID="progress-bar-empty" progress={0} variant="success" />
          <ProgressBar testID="progress-bar-full" progress={1} variant="success" />
        </DemoRow>
      </Section>

      <Section title="Custom colors" description="backgroundColor, borderColor and borderWidth">
        <ProgressBar
          testID="progress-bar-custom"
          progress={0.5}
          backgroundColor="#8E24AA"
          borderColor="#4A148C"
          borderWidth={2}
          height={14}
        />
      </Section>

      <Section title="Controlled" description="The bar follows the value shown below">
        <ProgressBar testID="progress-bar-controlled" progress={percent / 100} variant="primary" height={14} borderRadius={7} />
        <View style={styles.buttons}>
          <Button
            testID="progress-bar-dec"
            size="small"
            variation="outlined"
            label="-10%"
            onPress={() => setPercent(value => Math.max(0, value - STEP))}
          />
          <Button
            testID="progress-bar-inc"
            size="small"
            label="+10%"
            onPress={() => setPercent(value => Math.min(100, value + STEP))}
          />
          <Button testID="progress-bar-reset" size="small" variation="text" label="Reset" onPress={() => setPercent(0)} />
        </View>
        <Readout label="Progress" value={`${percent}%`} testID="progress-bar-value" />
      </Section>

      <Section title="Indeterminate" description="Off by default because the endless animation keeps the app busy for Detox">
        <ProgressBar testID="progress-bar-indeterminate" indeterminate={indeterminate} variant="info" height={10} />
        <Button
          testID="progress-bar-toggle-indeterminate"
          size="small"
          variation="outlined"
          label={indeterminate ? 'Stop' : 'Start'}
          onPress={() => setIndeterminate(value => !value)}
        />
        <Readout label="Indeterminate" value={indeterminate ? 'on' : 'off'} testID="progress-bar-indeterminate-value" />
      </Section>
    </GalleryScreen>
  );
};

const styles = StyleSheet.create({
  buttons: { flexDirection: 'row', gap: 8 },
});

export default ProgressBarScreen;
