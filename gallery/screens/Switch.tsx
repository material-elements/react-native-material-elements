import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Button, Switch, SwitchSize } from '../../src/packages/react-native-material-elements';
import { useGalleryColors } from '../GalleryContext';
import { GalleryScreen } from '../components/GalleryScreen';
import { Readout } from '../components/Readout';
import { Section } from '../components/Section';

type SwitchVariant = 'primary' | 'secondary' | 'success' | 'error' | 'info' | 'warning';

const variants: SwitchVariant[] = ['primary', 'secondary', 'success', 'error', 'info', 'warning'];
const sizes: SwitchSize[] = ['small', 'medium', 'large'];

const Row = ({ label, children }: { label: string; children: React.ReactNode }) => {
  const colors = useGalleryColors();

  return (
    <View style={styles.row}>
      <Text style={[styles.rowLabel, { color: colors.text }]}>{label}</Text>
      {children}
    </View>
  );
};

const SwitchScreen = () => {
  const [basic, setBasic] = React.useState(false);
  const [toggles, setToggles] = React.useState(0);
  const [variantState, setVariantState] = React.useState<Record<SwitchVariant, boolean>>({
    primary: true,
    secondary: true,
    success: true,
    error: true,
    info: true,
    warning: true,
  });
  const [sizeState, setSizeState] = React.useState<Record<SwitchSize, boolean>>({ small: true, medium: true, large: true });
  const [android, setAndroid] = React.useState(false);
  const [icon, setIcon] = React.useState(true);
  const [custom, setCustom] = React.useState(true);
  const [disabledToggles, setDisabledToggles] = React.useState(0);

  const toggleBasic = () => {
    setBasic(value => !value);
    setToggles(count => count + 1);
  };

  const reset = () => {
    setBasic(false);
    setToggles(0);
    setDisabledToggles(0);
  };

  return (
    <GalleryScreen id="switch" title="Switch">
      <Section title="Basic" description="Controlled switch, the value is read live below.">
        <Row label={basic ? 'On' : 'Off'}>
          <Switch testID="switch-basic" isActive={basic} onToggle={toggleBasic} />
        </Row>
        <Readout label="Value" value={basic ? 'on' : 'off'} testID="switch-basic-value" />
        <Readout label="Toggles" value={toggles} testID="switch-toggles" />
        <Button testID="switch-reset" label="Reset" variation="outlined" onPress={reset} />
      </Section>

      <Section title="Variants">
        {variants.map(variant => (
          <Row key={variant} label={variant}>
            <Switch
              testID={`switch-variant-${variant}`}
              variant={variant}
              isActive={variantState[variant]}
              onToggle={() => setVariantState(state => ({ ...state, [variant]: !state[variant] }))}
            />
          </Row>
        ))}
        <Readout label="Primary" value={variantState.primary ? 'on' : 'off'} testID="switch-variant-primary-value" />
      </Section>

      <Section title="Sizes">
        {sizes.map(size => (
          <Row key={size} label={size}>
            <Switch
              testID={`switch-size-${size}`}
              size={size}
              isActive={sizeState[size]}
              onToggle={() => setSizeState(state => ({ ...state, [size]: !state[size] }))}
            />
          </Row>
        ))}
        <Readout label="Large" value={sizeState.large ? 'on' : 'off'} testID="switch-size-large-value" />
      </Section>

      <Section
        title="Android type"
        description='type="android" only changes the Material design, the iOS design always uses the iOS switch.'>
        <Row label="Android">
          <Switch testID="switch-android" type="android" isActive={android} onToggle={() => setAndroid(value => !value)} />
        </Row>
        <Readout label="Android" value={android ? 'on' : 'off'} testID="switch-android-value" />
      </Section>

      <Section title="Thumb icon and custom colors">
        <Row label="Thumb icon">
          <Switch
            testID="switch-icon"
            type="android"
            isActive={icon}
            onToggle={() => setIcon(value => !value)}
            thumbIcon={<Text>{icon ? '✓' : '✕'}</Text>}
          />
        </Row>
        <Row label="Custom colors">
          <Switch
            testID="switch-custom"
            isActive={custom}
            onToggle={() => setCustom(value => !value)}
            wrapperActiveBgColor="#8E24AA"
            wrapperDefaultBgColor="#FFCDD2"
          />
        </Row>
      </Section>

      <Section title="Disabled" description="A disabled switch ignores presses.">
        <Row label="Disabled off">
          <Switch
            testID="switch-disabled-off"
            disabled
            isActive={false}
            onToggle={() => setDisabledToggles(count => count + 1)}
          />
        </Row>
        <Row label="Disabled on">
          <Switch testID="switch-disabled-on" disabled isActive onToggle={() => setDisabledToggles(count => count + 1)} />
        </Row>
        <Readout label="Disabled toggles" value={disabledToggles} testID="switch-disabled-toggles" />
      </Section>
    </GalleryScreen>
  );
};

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  rowLabel: { fontSize: 15 },
});

export default SwitchScreen;
