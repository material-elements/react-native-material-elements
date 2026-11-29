import React from 'react';
import { StyleSheet } from 'react-native';
import { Accordion, AccordionDetails, AccordionSummary, Button, Text } from '../../src/packages/react-native-material-elements';
import { useGallery } from '../GalleryContext';
import { GalleryScreen } from '../components/GalleryScreen';
import { Readout } from '../components/Readout';
import { Section } from '../components/Section';

const LOREM =
  'An accordion hides secondary content until the user asks for it. The details are measured once and animated with a height and an opacity transition.';

const faqs = [
  { title: 'What is this library?', body: 'A Material and iOS styled component library for React Native.' },
  { title: 'Can I use it on Android?', body: 'Yes, both designs work on iOS and Android.' },
  { title: 'Is it themeable?', body: 'Every component reads the theme of the ThemeProvider, including light and dark modes.' },
];

/** Text in the Material design follows the system color scheme, the gallery mode keeps it readable on the gallery background. */
const Label = (props: React.ComponentProps<typeof Text>) => {
  const { design, mode } = useGallery();
  const textMode = design === 'ios' ? undefined : mode === 'dark' ? 'light' : 'dark';

  return <Text mode={textMode} {...props} />;
};

const AccordionScreen = () => {
  const [presses, setPresses] = React.useState(0);
  const [expandedCallback, setExpandedCallback] = React.useState(false);
  const [faq, setFaq] = React.useState('none');
  const [disabledPresses, setDisabledPresses] = React.useState(0);
  const [resetKey, setResetKey] = React.useState(0);

  const reset = () => {
    setPresses(0);
    setExpandedCallback(false);
    setFaq('none');
    setDisabledPresses(0);
    setResetKey(key => key + 1);
  };

  return (
    <GalleryScreen id="accordion" title="Accordion">
      <Section title="Basic" description="Press the header to expand and collapse the details.">
        <Accordion key={`basic-${resetKey}`} testID="accordion-basic">
          <AccordionSummary
            headerTestId="accordion-basic-header"
            onPress={() => setPresses(count => count + 1)}
            onExpand={() => setExpandedCallback(true)}
            accordionDetails={
              <AccordionDetails>
                <Label testID="accordion-basic-details" variation="h5">
                  {LOREM}
                </Label>
              </AccordionDetails>
            }>
            <Label variation="h4">Accordion</Label>
          </AccordionSummary>
        </Accordion>
        <Readout label="Header presses" value={presses} testID="accordion-basic-presses" />
        <Readout label="onExpand called" value={expandedCallback} testID="accordion-basic-expanded" />
        <Button testID="accordion-reset" label="Reset" variation="outlined" onPress={reset} />
      </Section>

      <Section title="List" description="Several summaries in one square accordion with borders between them.">
        <Accordion key={`faq-${resetKey}`} square>
          {faqs.map((item, index) => (
            <AccordionSummary
              key={item.title}
              headerTestId={`accordion-faq-header-${index}`}
              topBorder={index > 0}
              onExpand={() => setFaq(item.title)}
              accordionDetails={
                <AccordionDetails>
                  <Label testID={`accordion-faq-details-${index}`} variation="h5">
                    {item.body}
                  </Label>
                </AccordionDetails>
              }>
              <Label variation="h4">{item.title}</Label>
            </AccordionSummary>
          ))}
        </Accordion>
        <Readout label="Last expanded" value={faq} testID="accordion-faq-last" />
      </Section>

      <Section title="Expanded by default">
        <Accordion>
          <AccordionSummary
            defaultExpanded
            headerTestId="accordion-default-header"
            accordionDetails={
              <AccordionDetails>
                <Label testID="accordion-default-details" variation="h5">
                  This accordion starts expanded.
                </Label>
              </AccordionDetails>
            }>
            <Label variation="h4">Open by default</Label>
          </AccordionSummary>
        </Accordion>
      </Section>

      <Section title="Icons and borders">
        <Accordion>
          <AccordionSummary
            headerTestId="accordion-icon-header"
            expandIcon={<Label variation="h4">v</Label>}
            startAdornment={<Label variation="h4">★</Label>}
            startAdornmentContainerStyle={styles.adornment}
            topBorder
            bottomBorder
            accordionDetails={
              <AccordionDetails>
                <Label testID="accordion-icon-details" variation="h5">
                  A custom expand icon that rotates and a start adornment.
                </Label>
              </AccordionDetails>
            }>
            <Label variation="h4">With icons</Label>
          </AccordionSummary>
        </Accordion>
      </Section>

      <Section title="Disabled" description="A disabled accordion is dimmed and ignores presses.">
        <Accordion disable>
          <AccordionSummary
            headerTestId="accordion-disabled-header"
            onPress={() => setDisabledPresses(count => count + 1)}
            accordionDetails={
              <AccordionDetails>
                <Label testID="accordion-disabled-details" variation="h5">
                  Hidden
                </Label>
              </AccordionDetails>
            }>
            <Label variation="h4">Disabled</Label>
          </AccordionSummary>
        </Accordion>
        <Readout label="Header presses" value={disabledPresses} testID="accordion-disabled-presses" />
      </Section>
    </GalleryScreen>
  );
};

const styles = StyleSheet.create({
  adornment: { marginRight: 12 },
});

export default AccordionScreen;
