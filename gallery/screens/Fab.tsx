import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Fab, Text } from '../../src/packages/react-native-material-elements';
import { GalleryScreen } from '../components/GalleryScreen';
import { Readout } from '../components/Readout';
import { Section } from '../components/Section';
import { useGalleryColors } from '../GalleryContext';

type FabColor = 'primary' | 'secondary' | 'success' | 'error' | 'info' | 'warning' | 'gray' | 'lightGray';

const COLORS: FabColor[] = ['primary', 'secondary', 'success', 'error', 'info', 'warning', 'gray', 'lightGray'];
const SIZES = ['small', 'medium', 'large'] as const;

const Plus = ({ color }: { color: string }) => <Text style={[styles.glyph, { color }]}>+</Text>;
const plusIcon = ({ color }: { color: string }) => <Plus color={color} />;

interface DemoProps {
  /** Section id, the readouts are `fab-<id>-last` and `fab-<id>-count` */
  id: string;
  title: string;
  description?: string;
  children: (press: (key: string) => () => void) => React.ReactNode;
}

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
      <Readout label="Last pressed" value={last} testID={`fab-${id}-last`} />
      <Readout label="Presses" value={count} testID={`fab-${id}-count`} />
    </Section>
  );
};

/** The Fab floats inside its parent, so every floating demo gets a stage with a fixed height. */
const Stage = ({ children }: { children: React.ReactNode }) => {
  const colors = useGalleryColors();

  return <View style={[styles.stage, { borderColor: colors.secondaryText }]}>{children}</View>;
};

const FabScreen = () => (
  <GalleryScreen id="fab" title="Fab">
    <Demo id="positions" title="Positions" description="bottomLeft, bottomCenter and bottomRight inside a stage">
      {press => (
        <Stage>
          <Fab testID="fab-left" size="small" position="bottomLeft" icon={plusIcon} onPress={press('left')} />
          <Fab testID="fab-center" color="secondary" position="bottomCenter" icon={plusIcon} onPress={press('center')} />
          <Fab testID="fab-right" color="success" position="bottomRight" icon={plusIcon} onPress={press('right')} />
        </Stage>
      )}
    </Demo>

    <Demo id="offset" title="Offset" description="offset 40 from the edges of the stage">
      {press => (
        <Stage>
          <Fab testID="fab-offset" position="bottomRight" offset={40} icon={plusIcon} onPress={press('offset')} />
        </Stage>
      )}
    </Demo>

    <Demo id="sizes" title="Sizes" description="position none renders the buttons in the normal layout">
      {press => (
        <View style={styles.wrap}>
          {SIZES.map(size => (
            <Fab
              key={size}
              testID={`fab-size-${size}`}
              size={size}
              position="none"
              icon={plusIcon}
              accessibilityLabel={`Add ${size}`}
              onPress={press(size)}
            />
          ))}
        </View>
      )}
    </Demo>

    <Demo id="colors" title="Colors">
      {press => (
        <View style={styles.wrap}>
          {COLORS.map(color => (
            <Fab
              key={color}
              testID={`fab-color-${color}`}
              color={color}
              position="none"
              icon={plusIcon}
              accessibilityLabel={color}
              onPress={press(color)}
            />
          ))}
        </View>
      )}
    </Demo>

    <Demo id="extended" title="Extended" description="a label makes the button extended">
      {press => (
        <View style={styles.wrap}>
          {SIZES.map(size => (
            <Fab
              key={size}
              testID={`fab-extended-${size}`}
              size={size}
              position="none"
              icon={plusIcon}
              label={`Compose ${size}`}
              onPress={press(size)}
            />
          ))}
          <Fab testID="fab-extended-label" position="none" color="error" label="Label only" onPress={press('label-only')} />
        </View>
      )}
    </Demo>

    <Demo id="disabled" title="Disabled" description="ignores presses">
      {press => (
        <View style={styles.wrap}>
          <Fab
            testID="fab-disabled"
            position="none"
            icon={plusIcon}
            disabled
            accessibilityLabel="Disabled"
            onPress={press('icon')}
          />
          <Fab
            testID="fab-disabled-extended"
            position="none"
            icon={plusIcon}
            label="Disabled"
            disabled
            onPress={press('extended')}
          />
        </View>
      )}
    </Demo>
  </GalleryScreen>
);

const styles = StyleSheet.create({
  stage: { height: 180, borderWidth: StyleSheet.hairlineWidth, borderRadius: 12 },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 12 },
  glyph: { fontSize: 24, fontWeight: '300' },
});

export default FabScreen;
