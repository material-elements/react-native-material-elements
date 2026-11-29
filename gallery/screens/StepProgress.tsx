import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Button, StepProgress, StepProgressStep } from '../../src/packages/react-native-material-elements';
import { GalleryScreen } from '../components/GalleryScreen';
import { Readout } from '../components/Readout';
import { Section } from '../components/Section';

const styles = StyleSheet.create({
  buttons: { gap: 8 },
  icon: { fontSize: 12, color: '#FFFFFF' },
});

const basicSteps: StepProgressStep[] = [{ label: 'Account' }, { label: 'Details' }, { label: 'Review' }, { label: 'Done' }];

const verticalSteps: StepProgressStep[] = [
  { label: 'Order placed', description: 'We received your order' },
  { label: 'Packed', description: 'Your items are packed' },
  { label: 'Shipped', description: 'On the way to you' },
  { label: 'Delivered', description: 'Enjoy!' },
];

const errorSteps: StepProgressStep[] = [
  { label: 'Cart' },
  { label: 'Payment', description: 'Card declined', error: true },
  { label: 'Confirm' },
];

const disabledSteps: StepProgressStep[] = [{ label: 'Plan' }, { label: 'Payment', disabled: true }, { label: 'Finish' }];

const iconSteps: StepProgressStep[] = [
  { label: 'Start', icon: <Text style={styles.icon}>★</Text> },
  { label: 'Middle', icon: state => <Text style={styles.icon}>{state === 'active' ? '●' : '○'}</Text> },
  { label: 'End', icon: <Text style={styles.icon}>⚑</Text> },
];

const markedSteps: StepProgressStep[] = [
  { label: 'One', completed: true },
  { label: 'Two' },
  { label: 'Three', completed: true },
];

const StepProgressScreen = () => {
  const [active, setActive] = React.useState(0);
  const [pressed, setPressed] = React.useState('none');
  const [vertical, setVertical] = React.useState(1);
  const [disabledPressed, setDisabledPressed] = React.useState('none');

  const reset = () => {
    setActive(0);
    setPressed('none');
    setVertical(1);
    setDisabledPressed('none');
  };

  return (
    <GalleryScreen id="step-progress" title="StepProgress">
      <Section title="Horizontal" description="Use the buttons or press a step to change the active step.">
        <StepProgress
          testID="step-progress-basic"
          steps={basicSteps}
          activeStep={active}
          onStepPress={(index, step) => {
            setActive(index);
            setPressed(step.label);
          }}
        />
        <Readout label="Active step" value={active} testID="step-progress-active" />
        <Readout label="Last pressed" value={pressed} testID="step-progress-pressed" />
        <View style={styles.buttons}>
          <Button
            testID="step-progress-back"
            label="Back"
            variation="outlined"
            disabled={active === 0}
            onPress={() => setActive(value => Math.max(value - 1, 0))}
          />
          <Button
            testID="step-progress-next"
            label="Next"
            disabled={active === basicSteps.length}
            onPress={() => setActive(value => Math.min(value + 1, basicSteps.length))}
          />
          <Button testID="step-progress-reset" label="Reset" variation="text" onPress={reset} />
        </View>
      </Section>

      <Section title="Vertical with descriptions">
        <StepProgress
          testID="step-progress-vertical"
          orientation="vertical"
          steps={verticalSteps}
          activeStep={vertical}
          onStepPress={index => setVertical(index)}
        />
        <Readout label="Active step" value={vertical} testID="step-progress-vertical-active" />
      </Section>

      <Section title="Completed, error and marked steps">
        <StepProgress testID="step-progress-completed" steps={basicSteps} completed />
        <StepProgress testID="step-progress-finished" steps={basicSteps} activeStep={basicSteps.length} />
        <StepProgress testID="step-progress-error" steps={errorSteps} activeStep={2} />
        <StepProgress testID="step-progress-marked" steps={markedSteps} activeStep={1} />
      </Section>

      <Section title="Custom icons and colors">
        <StepProgress testID="step-progress-icons" steps={iconSteps} activeStep={1} />
        <StepProgress testID="step-progress-colors" steps={basicSteps} activeStep={2} color="#8E24AA" errorColor="#F57C00" />
      </Section>

      <Section title="Disabled step" description="A disabled step is dimmed and does not call onStepPress.">
        <StepProgress
          testID="step-progress-disabled"
          steps={disabledSteps}
          activeStep={0}
          onStepPress={(_, step) => setDisabledPressed(step.label)}
        />
        <Readout label="Last pressed" value={disabledPressed} testID="step-progress-disabled-pressed" />
      </Section>
    </GalleryScreen>
  );
};

export default StepProgressScreen;
