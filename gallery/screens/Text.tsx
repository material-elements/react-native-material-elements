import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Button, FormHelperText, Text } from '../../src/packages/react-native-material-elements';
import { useGallery } from '../GalleryContext';
import { GalleryScreen } from '../components/GalleryScreen';
import { Readout } from '../components/Readout';
import { Section } from '../components/Section';

type TextVariation = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'body1' | 'body2' | 'caption';

const variations: TextVariation[] = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'body1', 'body2', 'caption'];

const LONG_TEXT =
  'Typography makes the written content of an app readable. This paragraph is deliberately long so that it wraps on several lines and shows the line height of the selected variation.';
const TRUNCATED_SOURCE = 'This sentence is cut after twenty characters';

/** The Material text color follows the system scheme, the gallery mode is passed so the text stays readable on its background. */
const useTextMode = () => {
  const { design, mode } = useGallery();

  if (design === 'ios') {
    return undefined;
  }
  return mode === 'dark' ? 'light' : 'dark';
};

const T = (props: React.ComponentProps<typeof Text>) => <Text mode={useTextMode()} {...props} />;
const Helper = (props: React.ComponentProps<typeof FormHelperText>) => <FormHelperText mode={useTextMode()} {...props} />;

const TextScreen = () => {
  const [pressed, setPressed] = React.useState(0);
  const [isError, setIsError] = React.useState(false);
  const [isActive, setIsActive] = React.useState(false);
  const [isDisabled, setIsDisabled] = React.useState(false);

  const reset = () => {
    setPressed(0);
    setIsError(false);
    setIsActive(false);
    setIsDisabled(false);
  };

  return (
    <GalleryScreen id="text" title="Text">
      <Section title="Variations" description="Every typographic variation of the active design.">
        {variations.map(variation => (
          <T key={variation} testID={`text-variation-${variation}`} variation={variation}>
            {`${variation} - The quick brown fox`}
          </T>
        ))}
      </Section>

      <Section title="Long content" description="Wrapping paragraphs for the body variations and a truncated line.">
        <T testID="text-long-body1" variation="body1">
          {LONG_TEXT}
        </T>
        <T testID="text-long-body2" variation="body2">
          {LONG_TEXT}
        </T>
        <T testID="text-long-caption" variation="caption">
          {LONG_TEXT}
        </T>
        <T testID="text-lines" variation="body1" numberOfLines={1}>
          {LONG_TEXT}
        </T>
      </Section>

      <Section title="States" description="Error, active and disabled text, toggled with the buttons below.">
        <T testID="text-state" variation="h4" error={isError} isActive={isActive} disabled={isDisabled}>
          The state of this text changes
        </T>
        <View style={styles.buttons}>
          <Button testID="text-toggle-error" label={isError ? 'Error: on' : 'Error: off'} onPress={() => setIsError(v => !v)} />
          <Button
            testID="text-toggle-active"
            label={isActive ? 'Active: on' : 'Active: off'}
            onPress={() => setIsActive(v => !v)}
          />
          <Button
            testID="text-toggle-disabled"
            label={isDisabled ? 'Disabled: on' : 'Disabled: off'}
            onPress={() => setIsDisabled(v => !v)}
          />
        </View>
        <Readout label="Error" value={isError} testID="text-error-value" />
        <Readout label="Active" value={isActive} testID="text-active-value" />
        <Readout label="Disabled" value={isDisabled} testID="text-disabled-value" />
        <T testID="text-error-static" variation="body1" error>
          Always in the error state
        </T>
        <T testID="text-active-static" variation="body1" isActive>
          Always in the active state
        </T>
        <T testID="text-disabled-static" variation="body1" disabled>
          Always disabled
        </T>
      </Section>

      <Section title="Colors and styles">
        <T testID="text-color" variation="h4" color="#8E24AA">
          Custom color
        </T>
        <T testID="text-active-color" variation="h4" isActive activeColor="#00897B">
          Custom active color
        </T>
        <T testID="text-error-color" variation="h4" error errorColor="#F57C00">
          Custom error color
        </T>
        <T testID="text-sx" variation="body1" sx={{ weight: 'bold', lSpacing: 2 }}>
          Bold with letter spacing
        </T>
        <T testID="text-style" variation="body1" style={styles.italic}>
          Italic through style
        </T>
        <T testID="text-flat-style" variation="body1" textDecorationLine="underline">
          Underlined through a flat style prop
        </T>
      </Section>

      <Section title="Truncation and spacing">
        <T testID="text-max-length" variation="body1" maxLength={20}>
          {TRUNCATED_SOURCE}
        </T>
        <T testID="text-gutter" variation="body1" gutterBottom gutterBottomSpace={24}>
          With a 24 point bottom margin
        </T>
        <T testID="text-no-gutter" variation="body1">
          Without a bottom margin
        </T>
      </Section>

      <Section title="Pressable text">
        <T testID="text-press" variation="h4" isActive onPress={() => setPressed(count => count + 1)}>
          Press this text
        </T>
        <Readout label="Pressed" value={pressed} testID="text-pressed" />
        <Button testID="text-reset" label="Reset" variation="outlined" onPress={reset} />
      </Section>

      <Section title="FormHelperText" description="Helper and validation text below a form control.">
        <Helper testID="text-helper" variation="caption">
          Helper text under a field
        </Helper>
        <Helper testID="text-helper-error" variation="caption" error>
          Error helper text
        </Helper>
        <Helper testID="text-helper-default">Helper without a variation</Helper>
      </Section>
    </GalleryScreen>
  );
};

const styles = StyleSheet.create({
  buttons: { gap: 8 },
  italic: { fontStyle: 'italic' },
});

export default TextScreen;
