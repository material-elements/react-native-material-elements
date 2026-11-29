import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Button, Divider } from '../../src/packages/react-native-material-elements';
import { DemoBody, DemoLabel } from '../components/DemoLabel';
import { GalleryScreen } from '../components/GalleryScreen';
import { Readout } from '../components/Readout';
import { Section } from '../components/Section';

const VARIANTS = ['fullWidth', 'middle', 'startSpacing', 'endSpacing'] as const;
const ALIGNS = ['left', 'center', 'right'] as const;
const COLORS = ['primary', 'secondary', 'success', 'error', 'info', 'warning', 'gray'] as const;

const Demo = ({ id, children }: { id: string; children: React.ReactNode }) => (
  <View testID={`divider-demo-${id}`} style={styles.demo}>
    {children}
  </View>
);

const DividerScreen = () => {
  const [variantIndex, setVariantIndex] = React.useState(0);
  const [vertical, setVertical] = React.useState(false);
  const variant = VARIANTS[variantIndex];

  return (
    <GalleryScreen id="divider" title="Divider">
      <Section title="Default">
        <Demo id="default">
          <DemoBody>Above</DemoBody>
          <Divider testID="divider-default" />
          <DemoBody>Below</DemoBody>
        </Demo>
      </Section>

      <Section title="Variants" description="middle, startSpacing and endSpacing add spacing (variantSpacing 24)">
        {VARIANTS.map(name => (
          <Demo key={name} id={`variant-${name}`}>
            <DemoLabel>{name}</DemoLabel>
            <Divider testID={`divider-variant-${name}`} variant={name} variantSpacing={24} />
          </Demo>
        ))}
      </Section>

      <Section title="With a child" description="textAlign positions the child between the two lines">
        {ALIGNS.map(align => (
          <Demo key={align} id={`text-${align}`}>
            <Divider
              testID={`divider-text-${align}`}
              textAlign={align}
              startLineTestId={`divider-text-${align}-start`}
              endLineTestId={`divider-text-${align}-end`}>
              <DemoLabel>{align.toUpperCase()}</DemoLabel>
            </Divider>
          </Demo>
        ))}
        <Demo id="gap">
          <Divider testID="divider-gap" gap={24}>
            <DemoLabel>gap 24</DemoLabel>
          </Divider>
        </Demo>
      </Section>

      <Section title="Colors and thickness">
        {COLORS.map(color => (
          <Demo key={color} id={`color-${color}`}>
            <DemoLabel>{color}</DemoLabel>
            <Divider testID={`divider-color-${color}`} color={color} />
          </Demo>
        ))}
        <Demo id="border-color">
          <DemoLabel>borderColor + thick lines</DemoLabel>
          <Divider
            testID="divider-border-color"
            borderColor="#E53935"
            startLineStyles={styles.thick}
            endLineStyles={styles.thick}
          />
        </Demo>
      </Section>

      <Section title="Vertical">
        <View testID="divider-demo-vertical" style={styles.verticalRow}>
          <DemoBody>One</DemoBody>
          <Divider testID="divider-vertical" orientation="vertical" />
          <DemoBody>Two</DemoBody>
          <Divider orientation="vertical" variant="middle" variantSpacing={8} />
          <DemoBody>Three</DemoBody>
        </View>
      </Section>

      <Section title="Controlled" description="Change the variant and the orientation of one divider">
        <View testID="divider-demo-controlled" style={[styles.controlled, vertical && styles.controlledRow]}>
          <DemoBody>Before</DemoBody>
          <Divider testID="divider-controlled" variant={variant} orientation={vertical ? 'vertical' : 'horizontal'} />
          <DemoBody>After</DemoBody>
        </View>
        <View style={styles.buttons}>
          <Button
            testID="divider-next-variant"
            size="small"
            variation="outlined"
            label="Next variant"
            onPress={() => setVariantIndex(index => (index + 1) % VARIANTS.length)}
          />
          <Button
            testID="divider-toggle-orientation"
            size="small"
            variation="outlined"
            label="Toggle orientation"
            onPress={() => setVertical(value => !value)}
          />
        </View>
        <Readout label="Variant" value={variant} testID="divider-variant" />
        <Readout label="Orientation" value={vertical ? 'vertical' : 'horizontal'} testID="divider-orientation" />
      </Section>
    </GalleryScreen>
  );
};

const styles = StyleSheet.create({
  demo: { gap: 6 },
  thick: { borderTopWidth: 3 },
  verticalRow: { flexDirection: 'row', alignItems: 'stretch', height: 36, gap: 12 },
  controlled: { height: 120, justifyContent: 'center', gap: 8 },
  controlledRow: { flexDirection: 'row', alignItems: 'stretch', height: 60 },
  buttons: { flexDirection: 'row', gap: 8, flexWrap: 'wrap' },
});

export default DividerScreen;
