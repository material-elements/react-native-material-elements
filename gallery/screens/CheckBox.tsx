import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Button, CheckBox } from '../../src/packages/react-native-material-elements';
import { useGalleryColors } from '../GalleryContext';
import { GalleryScreen } from '../components/GalleryScreen';
import { Readout } from '../components/Readout';
import { Section } from '../components/Section';

type CheckBoxVariant = 'primary' | 'secondary' | 'success' | 'error' | 'info' | 'warning';

const variants: CheckBoxVariant[] = ['primary', 'secondary', 'success', 'error', 'info', 'warning'];
const groupItems = ['Apples', 'Bananas', 'Cherries'];

const CheckBoxScreen = () => {
  const colors = useGalleryColors();
  const [basic, setBasic] = React.useState(false);
  const [changes, setChanges] = React.useState(0);
  const [variantState, setVariantState] = React.useState<Record<CheckBoxVariant, boolean>>({
    primary: true,
    secondary: true,
    success: true,
    error: true,
    info: true,
    warning: true,
  });
  const [small, setSmall] = React.useState(true);
  const [medium, setMedium] = React.useState(true);
  const [startLabel, setStartLabel] = React.useState(false);
  const [subLabel, setSubLabel] = React.useState(true);
  const [rowAdornment, setRowAdornment] = React.useState(false);
  const [custom, setCustom] = React.useState(true);
  const [group, setGroup] = React.useState<boolean[]>([true, false, false]);
  const [disabledPresses, setDisabledPresses] = React.useState(0);

  const allSelected = group.every(Boolean);
  const selectedNames = groupItems.filter((_, index) => group[index]);

  const toggleBasic = () => {
    setBasic(value => !value);
    setChanges(count => count + 1);
  };

  const toggleAll = () => setGroup(group.map(() => !allSelected));

  const reset = () => {
    setBasic(false);
    setChanges(0);
    setDisabledPresses(0);
    setGroup([true, false, false]);
  };

  return (
    <GalleryScreen id="check-box" title="CheckBox">
      <Section title="Basic" description="Pressing the box or the label toggles the checkbox.">
        <CheckBox
          testID="check-box-basic"
          adornmentTestId="check-box-basic-label"
          isChecked={basic}
          onPress={toggleBasic}
          label="Accept the terms"
        />
        <Readout label="Checked" value={basic ? 'checked' : 'unchecked'} testID="check-box-basic-value" />
        <Readout label="Changes" value={changes} testID="check-box-changes" />
        <Button testID="check-box-reset" label="Reset" variation="outlined" onPress={reset} />
      </Section>

      <Section title="Variants">
        {variants.map(variant => (
          <CheckBox
            key={variant}
            testID={`check-box-variant-${variant}`}
            variant={variant}
            isChecked={variantState[variant]}
            label={variant}
            onPress={() => setVariantState(state => ({ ...state, [variant]: !state[variant] }))}
          />
        ))}
        <Readout
          label="Primary"
          value={variantState.primary ? 'checked' : 'unchecked'}
          testID="check-box-variant-primary-value"
        />
      </Section>

      <Section title="Sizes">
        <CheckBox testID="check-box-size-small" size="small" isChecked={small} label="Small" onPress={() => setSmall(v => !v)} />
        <CheckBox
          testID="check-box-size-medium"
          size="medium"
          isChecked={medium}
          label="Medium"
          onPress={() => setMedium(v => !v)}
        />
        <Readout label="Small" value={small ? 'checked' : 'unchecked'} testID="check-box-size-small-value" />
      </Section>

      <Section title="Labels and adornments">
        <CheckBox
          testID="check-box-start-label"
          adornmentType="start"
          isChecked={startLabel}
          label="Label before the box"
          onPress={() => setStartLabel(v => !v)}
        />
        <CheckBox
          testID="check-box-sub-label"
          isChecked={subLabel}
          label="Notifications"
          subLabel="Receive a message when something changes"
          onPress={() => setSubLabel(v => !v)}
        />
        <CheckBox
          testID="check-box-adornment"
          isChecked={rowAdornment}
          adornment={<Text style={{ color: colors.text }}>Custom adornment node</Text>}
          onPress={() => setRowAdornment(v => !v)}
        />
        <CheckBox
          testID="check-box-custom-color"
          checkBoxColor="#8E24AA"
          isChecked={custom}
          label="Custom color"
          onPress={() => setCustom(v => !v)}
        />
        <Readout label="Start label" value={startLabel ? 'checked' : 'unchecked'} testID="check-box-start-label-value" />
      </Section>

      <Section title="Group" description="A parent checkbox selects every child.">
        <CheckBox
          testID="check-box-group-all"
          isChecked={allSelected}
          label="Select all"
          onPress={toggleAll}
          labelStyles={styles.bold}
        />
        <View style={styles.children}>
          {groupItems.map((name, index) => (
            <CheckBox
              key={name}
              testID={`check-box-group-${index}`}
              isChecked={group[index]}
              label={name}
              onPress={() => setGroup(items => items.map((checked, i) => (i === index ? !checked : checked)))}
            />
          ))}
        </View>
        <Readout
          label="Selected"
          value={selectedNames.length ? selectedNames.join(',') : 'none'}
          testID="check-box-group-selected"
        />
        <Readout label="All selected" value={allSelected} testID="check-box-group-all-value" />
      </Section>

      <Section title="Disabled" description="Disabled checkboxes are dimmed and ignore presses.">
        <CheckBox
          testID="check-box-disabled-unchecked"
          disabled
          isChecked={false}
          label="Disabled"
          onPress={() => setDisabledPresses(count => count + 1)}
        />
        <CheckBox
          testID="check-box-disabled-checked"
          disabled
          isChecked
          label="Disabled checked"
          onPress={() => setDisabledPresses(count => count + 1)}
        />
        <Readout label="Disabled presses" value={disabledPresses} testID="check-box-disabled-presses" />
      </Section>
    </GalleryScreen>
  );
};

const styles = StyleSheet.create({
  bold: { fontWeight: '700' },
  children: { paddingLeft: 24, gap: 12 },
});

export default CheckBoxScreen;
