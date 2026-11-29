import React from 'react';
import { Button, Slider, SliderValue } from '../../src/packages/react-native-material-elements';
import { GalleryScreen } from '../components/GalleryScreen';
import { Readout } from '../components/Readout';
import { Section } from '../components/Section';

const asText = (value: SliderValue) => (Array.isArray(value) ? `${value[0]} - ${value[1]}` : String(value));

const SliderScreen = () => {
  const [basic, setBasic] = React.useState<SliderValue>(30);
  const [basicEnd, setBasicEnd] = React.useState<SliderValue>(30);
  const [changes, setChanges] = React.useState(0);
  const [steps, setSteps] = React.useState<SliderValue>(40);
  const [labelled, setLabelled] = React.useState<SliderValue>(50);
  const [percent, setPercent] = React.useState<SliderValue>(25);
  const [range, setRange] = React.useState<SliderValue>([20, 80]);
  const [rangeEnd, setRangeEnd] = React.useState<SliderValue>([20, 80]);
  const [temperature, setTemperature] = React.useState<SliderValue>(21);
  const [colored, setColored] = React.useState<SliderValue>(60);
  const [disabledChanges, setDisabledChanges] = React.useState(0);

  const reset = () => {
    setBasic(30);
    setBasicEnd(30);
    setChanges(0);
    setSteps(40);
    setRange([20, 80]);
    setRangeEnd([20, 80]);
    setDisabledChanges(0);
  };

  return (
    <GalleryScreen id="slider" title="Slider">
      <Section
        title="Basic"
        description="Drag the thumb or tap the track. onChange fires while dragging, onChangeEnd when the finger lifts.">
        <Slider
          testID="slider-basic"
          accessibilityLabel="Basic slider"
          value={basic}
          onChange={value => {
            setBasic(value);
            setChanges(count => count + 1);
          }}
          onChangeEnd={setBasicEnd}
        />
        <Readout label="Value" value={asText(basic)} testID="slider-basic-value" />
        <Readout label="Last released value" value={asText(basicEnd)} testID="slider-basic-end" />
        <Readout label="Changes" value={changes} testID="slider-basic-changes" />
        <Button testID="slider-reset" label="Reset" variation="outlined" onPress={reset} />
      </Section>

      <Section title="Steps and marks" description="Step 10 between 0 and 100, with a tick mark on every step.">
        <Slider testID="slider-steps" accessibilityLabel="Stepped slider" value={steps} step={10} marks onChange={setSteps} />
        <Readout label="Value" value={asText(steps)} testID="slider-steps-value" />
      </Section>

      <Section title="Value label" description="showValue keeps the label of the thumb visible.">
        <Slider
          testID="slider-show-value"
          accessibilityLabel="Labelled slider"
          value={labelled}
          showValue
          onChange={setLabelled}
        />
        <Readout label="Value" value={asText(labelled)} testID="slider-show-value-value" />
        <Slider
          testID="slider-formatted"
          accessibilityLabel="Percent slider"
          value={percent}
          showValue
          formatValue={value => `${value}%`}
          onChange={setPercent}
        />
        <Readout label="Value" value={asText(percent)} testID="slider-formatted-value" />
      </Section>

      <Section title="Range" description="Two thumbs select a [start, end] range. The thumbs never cross each other.">
        <Slider testID="slider-range" value={range} showValue onChange={setRange} onChangeEnd={setRangeEnd} />
        <Readout label="Range" value={asText(range)} testID="slider-range-value" />
        <Readout label="Last released range" value={asText(rangeEnd)} testID="slider-range-end" />
      </Section>

      <Section title="Custom bounds and colors">
        <Slider
          testID="slider-bounds"
          accessibilityLabel="Temperature"
          value={temperature}
          min={-10}
          max={40}
          showValue
          formatValue={value => `${value}°C`}
          onChange={setTemperature}
        />
        <Readout label="Temperature" value={asText(temperature)} testID="slider-bounds-value" />
        <Slider
          testID="slider-colors"
          accessibilityLabel="Colored slider"
          value={colored}
          color="#8E24AA"
          trackColor="#E1BEE7"
          thumbColor="#6A1B9A"
          onChange={setColored}
        />
        <Readout label="Value" value={asText(colored)} testID="slider-colors-value" />
      </Section>

      <Section title="Disabled" description="A disabled slider ignores touches and accessibility actions.">
        <Slider
          testID="slider-disabled"
          accessibilityLabel="Disabled slider"
          disabled
          defaultValue={40}
          showValue
          onChange={() => setDisabledChanges(count => count + 1)}
        />
        <Readout label="Changes" value={disabledChanges} testID="slider-disabled-changes" />
      </Section>
    </GalleryScreen>
  );
};

export default SliderScreen;
