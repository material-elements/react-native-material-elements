import React from 'react';
import { QuantityStepper, Text } from '../../src/packages/react-native-material-elements';
import { GalleryScreen } from '../components/GalleryScreen';
import { Readout } from '../components/Readout';
import { Section } from '../components/Section';

interface DemoProps {
  /** Section id: the buttons are `quantity-stepper-<id>-inc` / `-dec`, the readouts `-value` and `-changes` */
  id: string;
  title: string;
  description?: string;
  initialValue?: number;
  stepperProps?: Partial<React.ComponentProps<typeof QuantityStepper>>;
}

const Demo = ({ id, title, description, initialValue = 1, stepperProps }: DemoProps) => {
  const [value, setValue] = React.useState(initialValue);
  const [changes, setChanges] = React.useState(0);

  const change = (delta: number) => () => {
    setValue(current => current + delta);
    setChanges(count => count + 1);
  };

  return (
    <Section title={title} description={description}>
      <QuantityStepper
        testID={`quantity-stepper-${id}`}
        value={value}
        onIncrement={change(1)}
        onDecrement={change(-1)}
        onIncrementTestId={`quantity-stepper-${id}-inc`}
        onDecrementTestId={`quantity-stepper-${id}-dec`}
        {...stepperProps}
      />
      <Readout label="Value" value={value} testID={`quantity-stepper-${id}-value`} />
      <Readout label="Changes" value={changes} testID={`quantity-stepper-${id}-changes`} />
    </Section>
  );
};

const QuantityStepperScreen = () => (
  <GalleryScreen id="quantity-stepper" title="QuantityStepper">
    <Demo id="basic" title="Basic" description="between 0 and 10 (the defaults)" />
    <Demo
      id="limits"
      title="Limits"
      description="minDecrement 1 and maxIncrement 5, the buttons are disabled at the limits"
      initialValue={4}
      stepperProps={{ minDecrement: 1, maxIncrement: 5 }}
    />
    <Demo
      id="square"
      title="Square buttons"
      description="buttonType square (Material) with custom icons"
      stepperProps={{
        buttonType: 'square',
        incrementIcon: <Text>+</Text>,
        decrementIcon: <Text>-</Text>,
      }}
    />
    <Demo
      id="infinite"
      title="Without limits"
      description="allowInfiniteIncrement and allowInfiniteDecrement"
      initialValue={0}
      stepperProps={{ allowInfiniteIncrement: true, allowInfiniteDecrement: true }}
    />
    <Demo id="disabled-inc" title="Increment disabled" stepperProps={{ disabledIncrement: true }} />
    <Demo id="disabled-dec" title="Decrement disabled" stepperProps={{ disabledDecrement: true }} />
    <Demo id="label" title="Custom label" description="bigger label" stepperProps={{ labelProps: { variation: 'h1' } }} />
  </GalleryScreen>
);

export default QuantityStepperScreen;
