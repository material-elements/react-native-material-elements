import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Button, Collapse, Text } from '../../src/packages/react-native-material-elements';
import { useGallery } from '../GalleryContext';
import { GalleryScreen } from '../components/GalleryScreen';
import { Readout } from '../components/Readout';
import { Section } from '../components/Section';

const LOREM =
  'Collapse animates the height of its content between the collapsed height and the measured height of the children. The text here is long enough to wrap over several lines.';

/** Text in the Material design follows the system color scheme, the gallery mode keeps it readable on the gallery background. */
const Content = ({ testID, children }: { testID: string; children: string }) => {
  const { design, mode } = useGallery();
  const textMode = design === 'ios' ? undefined : mode === 'dark' ? 'light' : 'dark';

  return (
    <View style={styles.content}>
      <Text testID={testID} variation="h5" mode={textMode}>
        {children}
      </Text>
    </View>
  );
};

const CollapseScreen = () => {
  const [basic, setBasic] = React.useState(false);
  const [lastEnd, setLastEnd] = React.useState('none');
  const [peek, setPeek] = React.useState(false);
  const [unmount, setUnmount] = React.useState(false);
  const [slow, setSlow] = React.useState(false);
  const [sections, setSections] = React.useState([true, false, false]);

  const reset = () => {
    setBasic(false);
    setLastEnd('none');
    setPeek(false);
    setUnmount(false);
    setSlow(false);
    setSections([true, false, false]);
  };

  return (
    <GalleryScreen id="collapse" title="Collapse">
      <Section title="Basic" description="open animates the height, onToggleEnd is called when the animation has finished.">
        <Button testID="collapse-toggle" label={basic ? 'Collapse' : 'Expand'} onPress={() => setBasic(value => !value)} />
        <Collapse testID="collapse-basic" open={basic} onToggleEnd={open => setLastEnd(open ? 'opened' : 'closed')}>
          <Content testID="collapse-basic-text">{LOREM}</Content>
        </Collapse>
        <Readout label="State" value={basic ? 'open' : 'closed'} testID="collapse-basic-state" />
        <Readout label="Last animation end" value={lastEnd} testID="collapse-basic-end" />
        <Button testID="collapse-reset" label="Reset" variation="outlined" onPress={reset} />
      </Section>

      <Section title="Collapsed height" description="collapsedHeight keeps a preview of 40 points visible.">
        <Collapse testID="collapse-peek" open={peek} collapsedHeight={40}>
          <Content testID="collapse-peek-text">{LOREM}</Content>
        </Collapse>
        <Button
          testID="collapse-peek-toggle"
          label={peek ? 'Show less' : 'Show more'}
          variation="text"
          onPress={() => setPeek(v => !v)}
        />
        <Readout label="State" value={peek ? 'open' : 'closed'} testID="collapse-peek-state" />
      </Section>

      <Section title="Unmount on exit" description="The children are removed from the tree once the content is collapsed.">
        <Button testID="collapse-unmount-toggle" label={unmount ? 'Hide' : 'Show'} onPress={() => setUnmount(value => !value)} />
        <Collapse testID="collapse-unmount" open={unmount} unmountOnExit>
          <Content testID="collapse-unmount-text">This content only exists while it is open.</Content>
        </Collapse>
        <Readout label="State" value={unmount ? 'open' : 'closed'} testID="collapse-unmount-state" />
      </Section>

      <Section title="Custom duration" description="A 900 ms animation.">
        <Button
          testID="collapse-slow-toggle"
          label={slow ? 'Collapse slowly' : 'Expand slowly'}
          onPress={() => setSlow(v => !v)}
        />
        <Collapse testID="collapse-slow" open={slow} duration={900}>
          <Content testID="collapse-slow-text">{LOREM}</Content>
        </Collapse>
        <Readout label="State" value={slow ? 'open' : 'closed'} testID="collapse-slow-state" />
      </Section>

      <Section title="Several sections" description="Independent collapsible sections, the first one starts open.">
        {sections.map((open, index) => (
          <View key={index} style={styles.section}>
            <Button
              testID={`collapse-section-${index}-toggle`}
              label={`Section ${index + 1}`}
              variation="outlined"
              onPress={() => setSections(items => items.map((item, i) => (i === index ? !item : item)))}
            />
            <Collapse testID={`collapse-section-${index}`} open={open}>
              <Content testID={`collapse-section-${index}-text`}>{`Content of section ${index + 1}. ${LOREM}`}</Content>
            </Collapse>
          </View>
        ))}
        <Readout label="Open sections" value={sections.filter(Boolean).length} testID="collapse-sections-open" />
      </Section>
    </GalleryScreen>
  );
};

const styles = StyleSheet.create({
  content: { paddingVertical: 8 },
  section: { gap: 4 },
});

export default CollapseScreen;
