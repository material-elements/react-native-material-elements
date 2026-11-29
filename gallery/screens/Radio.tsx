import React from 'react';
import { Button, Radio, RadioProps } from '../../src/packages/react-native-material-elements';
import { GalleryScreen } from '../components/GalleryScreen';
import { Readout } from '../components/Readout';
import { Section } from '../components/Section';

interface Option {
  value: string;
  label: string;
  description?: string;
  disabled?: boolean;
}

interface RadioGroupProps extends Pick<RadioProps, 'size' | 'variant' | 'adornmentType' | 'showDivider'> {
  prefix: string;
  options: Option[];
  value: string | null;
  onChange: (value: string) => void;
}

/** Radios are not grouped by the library, the group is a controlled value shared by the `isActive` props. */
const RadioGroup = ({ prefix, options, value, onChange, ...radioProps }: RadioGroupProps) => (
  <>
    {options.map(option => (
      <Radio
        key={option.value}
        radioBaseButtonTestId={`${prefix}-${option.value}`}
        radioItemTestId={`${prefix}-${option.value}-item`}
        label={option.label}
        labelProps={{ testID: `${prefix}-${option.value}-label` }}
        description={option.description}
        disabled={option.disabled}
        isActive={value === option.value}
        actionType="root"
        onPress={() => !option.disabled && onChange(option.value)}
        {...radioProps}
      />
    ))}
  </>
);

const fruits: Option[] = [
  { value: 'apple', label: 'Apple' },
  { value: 'banana', label: 'Banana' },
  { value: 'cherry', label: 'Cherry' },
];

const plans: Option[] = [
  { value: 'free', label: 'Free', description: 'Up to 3 projects' },
  { value: 'pro', label: 'Pro', description: 'Unlimited projects and priority support' },
  { value: 'team', label: 'Team', description: 'Shared workspaces and roles' },
];

const withDisabled: Option[] = [
  { value: 'one', label: 'Enabled option' },
  { value: 'two', label: 'Disabled option', disabled: true },
  { value: 'three', label: 'Another enabled option' },
];

const variants = ['primary', 'secondary', 'success', 'error', 'info', 'warning'] as const;
const sizes = ['small', 'medium', 'large'] as const;

const RadioScreen = () => {
  const [basic, setBasic] = React.useState<string | null>(null);
  const [changes, setChanges] = React.useState(0);
  const [size, setSize] = React.useState<string | null>('medium');
  const [variant, setVariant] = React.useState<string | null>('success');
  const [plan, setPlan] = React.useState<string | null>('pro');
  const [start, setStart] = React.useState<string | null>('apple');
  const [disabled, setDisabled] = React.useState<string | null>('one');

  const selectBasic = (value: string) => {
    setBasic(value);
    setChanges(count => count + 1);
  };

  const reset = () => {
    setBasic(null);
    setChanges(0);
    setDisabled('one');
  };

  return (
    <GalleryScreen id="radio" title="Radio">
      <Section title="Basic group" description="Nothing is selected at first, pressing an option (or its label) selects it.">
        <RadioGroup prefix="radio-basic" options={fruits} value={basic} onChange={selectBasic} />
        <Readout label="Selected" value={basic ?? 'none'} testID="radio-basic-value" />
        <Readout label="Changes" value={changes} testID="radio-changes" />
        <Button testID="radio-reset" label="Reset" variation="outlined" onPress={reset} />
      </Section>

      <Section title="Sizes">
        {sizes.map(item => (
          <Radio
            key={item}
            radioBaseButtonTestId={`radio-size-${item}`}
            size={item}
            label={item}
            actionType="root"
            isActive={size === item}
            onPress={() => setSize(item)}
          />
        ))}
        <Readout label="Size" value={size ?? 'none'} testID="radio-size-value" />
      </Section>

      <Section title="Variants">
        {variants.map(item => (
          <Radio
            key={item}
            radioBaseButtonTestId={`radio-variant-${item}`}
            variant={item}
            label={item}
            actionType="root"
            isActive={variant === item}
            onPress={() => setVariant(item)}
          />
        ))}
        <Readout label="Variant" value={variant ?? 'none'} testID="radio-variant-value" />
      </Section>

      <Section title="Descriptions and dividers">
        <RadioGroup prefix="radio-plan" options={plans} value={plan} onChange={setPlan} showDivider />
        <Readout label="Plan" value={plan ?? 'none'} testID="radio-plan-value" />
      </Section>

      <Section title="Adornment before the radio" description="adornmentType start only changes the Material design.">
        <RadioGroup prefix="radio-start" options={fruits} value={start} onChange={setStart} adornmentType="start" />
        <Readout label="Selected" value={start ?? 'none'} testID="radio-start-value" />
      </Section>

      <Section title="Disabled option">
        <RadioGroup prefix="radio-disabled" options={withDisabled} value={disabled} onChange={setDisabled} />
        <Readout label="Selected" value={disabled ?? 'none'} testID="radio-disabled-value" />
      </Section>
    </GalleryScreen>
  );
};

export default RadioScreen;
