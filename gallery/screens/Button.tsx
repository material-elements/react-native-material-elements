import React from 'react';
import { ColorValue, StyleSheet, View } from 'react-native';
import { Button, IconButton, Switch, Text } from '../../src/packages/react-native-material-elements';
import { GalleryScreen } from '../components/GalleryScreen';
import { Readout } from '../components/Readout';
import { Section } from '../components/Section';
import { useGalleryColors } from '../GalleryContext';

type ButtonColor = 'primary' | 'secondary' | 'success' | 'error' | 'info' | 'warning' | 'gray' | 'lightGray';
type Variation = 'contained' | 'outlined' | 'text';

const COLORS: ButtonColor[] = ['primary', 'secondary', 'success', 'error', 'info', 'warning', 'gray', 'lightGray'];
const VARIATIONS: Variation[] = ['contained', 'outlined', 'text'];
const SIZES = ['small', 'medium', 'large'] as const;
const WHITE = '#FFFFFF';

const Glyph = ({ char, color }: { char: string; color?: ColorValue }) => <Text style={[styles.glyph, { color }]}>{char}</Text>;

interface DemoProps {
  /** Section id, the readouts are `button-<id>-last` and `button-<id>-count` */
  id: string;
  title: string;
  description?: string;
  children: (press: (key: string) => () => void) => React.ReactNode;
}

/** A section that shows which of its buttons was pressed last and how often, right below the buttons. */
const Demo = ({ id, title, description, children }: DemoProps) => {
  const [last, setLast] = React.useState('none');
  const [count, setCount] = React.useState(0);

  const press = (key: string) => () => {
    setLast(key);
    setCount(value => value + 1);
  };

  return (
    <Section title={title} description={description}>
      {children(press)}
      <Readout label="Last pressed" value={last} testID={`button-${id}-last`} />
      <Readout label="Presses" value={count} testID={`button-${id}-count`} />
    </Section>
  );
};

const ButtonScreen = () => {
  const colors = useGalleryColors();
  const [pressed, setPressed] = React.useState(0);
  const [isOn, setIsOn] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [disabledPresses, setDisabledPresses] = React.useState(0);
  const [loadingPresses, setLoadingPresses] = React.useState(0);

  return (
    <GalleryScreen id="button" title="Button">
      <Section title="Variations" description="contained, outlined and text">
        <Button testID="button-contained" label="Contained" onPress={() => setPressed(count => count + 1)} />
        <Readout label="Pressed" value={pressed} testID="button-pressed" />
      </Section>

      <Demo id="variations" title="Variations (outlined / text)">
        {press => (
          <>
            <Button testID="button-outlined" label="Outlined" variation="outlined" onPress={press('outlined')} />
            <Button testID="button-text" label="Text" variation="text" onPress={press('text')} />
          </>
        )}
      </Demo>

      {VARIATIONS.map(variation => (
        <Demo key={variation} id={`colors-${variation}`} title={`Colors - ${variation}`}>
          {press => (
            <View style={styles.wrap}>
              {COLORS.map(color => (
                <Button
                  key={color}
                  testID={`button-color-${variation}-${color}`}
                  label={color}
                  variation={variation}
                  buttonColor={color}
                  onPress={press(color)}
                />
              ))}
            </View>
          )}
        </Demo>
      ))}

      <Demo id="sizes" title="Sizes">
        {press =>
          VARIATIONS.map(variation => (
            <View key={variation} style={styles.wrap}>
              {SIZES.map(size => (
                <Button
                  key={size}
                  testID={`button-size-${variation}-${size}`}
                  label={size}
                  size={size}
                  variation={variation}
                  onPress={press(`${variation}-${size}`)}
                />
              ))}
            </View>
          ))
        }
      </Demo>

      <Demo id="shape" title="Shape" description="square corners">
        {press => (
          <View style={styles.wrap}>
            <Button testID="button-square" label="Square" square overrideRootSquareConfig onPress={press('square')} />
            <Button
              testID="button-square-outlined"
              label="Square"
              variation="outlined"
              square
              overrideRootSquareConfig
              onPress={press('square-outlined')}
            />
          </View>
        )}
      </Demo>

      <Demo id="icons" title="With icons" description="start icon, end icon and both">
        {press => (
          <View style={styles.wrap}>
            <Button
              testID="button-start-icon"
              label="Start"
              startIcon={<Glyph char="★" color={WHITE} />}
              onPress={press('start-icon')}
            />
            <Button testID="button-end-icon" label="End" endIcon={<Glyph char="→" color={WHITE} />} onPress={press('end-icon')} />
            <Button
              testID="button-both-icons"
              label="Both"
              variation="outlined"
              startIcon={<Glyph char="★" />}
              endIcon={<Glyph char="→" />}
              onPress={press('both-icons')}
            />
            <Button
              testID="button-icon-text"
              label="Text"
              variation="text"
              startIcon={<Glyph char="♥" />}
              onPress={press('icon-text')}
            />
          </View>
        )}
      </Demo>

      <Demo id="icon-button" title="IconButton" description="rounded and square">
        {press => (
          <View style={styles.wrap}>
            <IconButton testID="button-icon-rounded" icon={<Glyph char="♥" />} onPress={press('rounded')} />
            <IconButton
              testID="button-icon-square"
              variation="squareIconButton"
              overrideRootVariation
              icon={<Glyph char="★" />}
              onPress={press('square')}
            />
          </View>
        )}
      </Demo>

      <Demo id="full-width" title="Full width">
        {press => (
          <>
            <Button testID="button-full-width" label="Full width" fullWidth onPress={press('contained')} />
            <Button
              testID="button-full-width-outlined"
              label="Full width outlined"
              variation="outlined"
              fullWidth
              onPress={press('outlined')}
            />
          </>
        )}
      </Demo>

      <Section title="Disabled" description="never calls onPress">
        {VARIATIONS.map(variation => (
          <Button
            key={variation}
            testID={`button-disabled-${variation}`}
            label={`Disabled ${variation}`}
            variation={variation}
            disabled
            onPress={() => setDisabledPresses(count => count + 1)}
          />
        ))}
        <View style={styles.wrap}>
          {/* IconButton does not forward `disabled` to BaseButton, so it only looks disabled and has no onPress here */}
          <IconButton testID="button-disabled-icon" icon={<Glyph char="♥" />} disabled />
        </View>
        <Readout label="Presses" value={disabledPresses} testID="button-disabled-presses" />
      </Section>

      <Section title="Loading" description="the spinner animates forever, so it is off by default to keep e2e idle">
        <View style={styles.row}>
          <Text style={{ color: colors.text }}>Show loading</Text>
          <Switch testID="button-loading-toggle" isActive={loading} onToggle={() => setLoading(value => !value)} />
        </View>
        <Button
          testID="button-loading-contained"
          label="Loading"
          loading={loading}
          onPress={() => setLoadingPresses(count => count + 1)}
        />
        <Button
          testID="button-loading-outlined"
          label="Loading"
          variation="outlined"
          loading={loading}
          onPress={() => setLoadingPresses(count => count + 1)}
        />
        <Readout label="Loading" value={loading ? 'on' : 'off'} testID="button-loading-value" />
        <Readout label="Presses" value={loadingPresses} testID="button-loading-presses" />
      </Section>

      <Section title="Switch">
        <Switch testID="button-switch" isActive={isOn} onToggle={() => setIsOn(value => !value)} />
        <Readout label="Switch" value={isOn ? 'on' : 'off'} testID="button-switch-value" />
      </Section>
    </GalleryScreen>
  );
};

const styles = StyleSheet.create({
  wrap: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 8 },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  glyph: { fontSize: 16 },
});

export default ButtonScreen;
