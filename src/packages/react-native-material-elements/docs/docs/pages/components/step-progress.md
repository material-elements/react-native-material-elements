# StepProgress

The `StepProgress` component shows where people are in a multi-step flow such as a checkout, an onboarding or a form wizard. Each step has a numbered marker, a label and an optional description, and the finished steps are marked with a check. It is different from [QuantityStepper](/components/quantity-stepper), which increments a number.

## Import

```tsx
import { StepProgress } from 'react-native-material-elements';
```

## Usage

`StepProgress` is controlled: keep the active step in your state and pass it as `activeStep`.

```tsx
import React, { useState } from 'react';
import { Button, StepProgress } from 'react-native-material-elements';

const steps = [{ label: 'Account' }, { label: 'Address' }, { label: 'Payment' }];

export const Example = () => {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <>
      <StepProgress steps={steps} activeStep={activeStep} />
      <Button onPress={() => setActiveStep(step => Math.min(step + 1, steps.length))}>Next</Button>
    </>
  );
};
```

## Props

`StepProgress` renders a `View`, so it accepts the `View` props except `children` and `style`. The `ref` points to the root `View`.

### StepProgress

| Property       | Type                                              | Default              | Description                                                                                                                                      |
| -------------- | ------------------------------------------------- | -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `steps`        | `StepProgressStep[]`                              | -                    | The steps to render. Required.                                                                                                                   |
| `activeStep?`  | `number`                                          | `0`                  | Zero based index of the current step. Steps before it are completed. `steps.length` completes every step. Invalid numbers behave like `0`.       |
| `orientation?` | `'horizontal' \| 'vertical'`                      | `'horizontal'`       | Horizontal steps share the width equally with the connector between the markers. Vertical steps are stacked with the connector under the marker. |
| `completed?`   | `boolean`                                         | `false`              | Marks every step as completed.                                                                                                                   |
| `onStepPress?` | `(index: number, step: StepProgressStep) => void` | -                    | Called when a step is pressed. Steps are only pressable when it is provided, and never when the step is `disabled`.                              |
| `color?`       | `ColorValue`                                      | theme `primary[500]` | Color of the active and completed markers and of the completed connectors (iOS design: system blue).                                             |
| `errorColor?`  | `ColorValue`                                      | theme `red[500]`     | Color of the error marker and label (iOS design: system red).                                                                                    |
| `style?`       | `StyleProp<ViewStyle>`                            | -                    | Styles of the container.                                                                                                                         |
| `sx?`          | [Styles](/utils/base-styles)                      | -                    | Additional styles of the container using the base styles.                                                                                        |
| `testID?`      | `string`                                          | `'step-progress'`    | Test id of the root. Parts use `${testID}-step-{i}`, `-marker-{i}`, `-label-{i}`, `-description-{i}`, `-connector-{i}` and `-check-{i}`.         |
| `design?`      | `'material' \| 'ios'`                             | `'material'`         | Visual language of the component. Takes precedence over the `ThemeProvider` `design`. See [Design: Material vs iOS](#design-material-vs-ios).    |

### StepProgressStep

| Property       | Type                                                       | Default | Description                                                                                         |
| -------------- | ---------------------------------------------------------- | ------- | --------------------------------------------------------------------------------------------------- |
| `label`        | `string`                                                   | -       | Title of the step. Required.                                                                        |
| `description?` | `string`                                                   | -       | Secondary text rendered below the label.                                                            |
| `icon?`        | `ReactNode \| (state: StepProgressStepState) => ReactNode` | -       | Replaces the step number in the marker. Completed and error steps keep their check and `!` markers. |
| `completed?`   | `boolean`                                                  | `false` | Marks the step as completed regardless of `activeStep`.                                             |
| `error?`       | `boolean`                                                  | `false` | Marks the step as failed. The error state wins over the completed and active states.                |
| `disabled?`    | `boolean`                                                  | `false` | Prevents `onStepPress` for the step and dims it (`0.38` opacity, iOS design: `0.4`).                |

`StepProgressStepState` is `'pending' | 'active' | 'completed' | 'error'`.

## Design: Material vs iOS

Every component can be rendered with one of two visual languages:

- `'material'` (default) - the Material look.
- `'ios'` - an Apple Human Interface Guidelines look that is rendered the same on iOS and Android.

Set the design for the whole app with `<ThemeProvider design="ios">`, or for a single component with its `design` prop. The component prop always wins over the `ThemeProvider` setting.

- **Material** - a MUI style stepper: `24` px circular markers filled with the theme primary color (gray when pending, red for errors) joined by `2` px connectors. Pressable steps show the Android ripple.
- **iOS** - `28` pt system blue numbered circles (a translucent iOS fill with secondary text when pending) joined by thin `1` px separator colored connectors. Pressable steps fade to `0.3` opacity, there is no ripple.

The check mark is drawn with plain `View`s and the error mark with a `!` text, so no icon library is needed. Colors come from the active theme, so the theme versions (`v1` to `v5`) and dark mode are supported.

## Examples

### Descriptions and an error state

```tsx
<StepProgress
  activeStep={2}
  steps={[
    { label: 'Cart', description: '3 items' },
    { label: 'Shipping', description: 'Standard delivery' },
    { label: 'Payment', description: 'Card declined', error: true },
    { label: 'Review' },
  ]}
/>
```

### Vertical with step navigation

```tsx
const [activeStep, setActiveStep] = useState(1);

<StepProgress
  orientation="vertical"
  activeStep={activeStep}
  onStepPress={index => setActiveStep(index)}
  steps={[
    { label: 'Order placed', description: 'Mar 3' },
    { label: 'Packed', description: 'Mar 4' },
    { label: 'Shipped', disabled: true },
  ]}
/>;
```

### Custom icons in the iOS design

```tsx
<StepProgress
  design="ios"
  activeStep={0}
  steps={[
    { label: 'Camera', icon: <Text style={{ color: '#fff' }}>C</Text> },
    { label: 'Photos', icon: state => <Text style={{ color: '#fff' }}>{state === 'active' ? 'P' : 'p'}</Text> },
  ]}
/>
```

## Notes

- A step is `completed` when it comes before `activeStep`, when `completed` is set on the step or on `StepProgress`. A connector is filled when the step it leaves is completed.
- Accessibility: every step is one accessible element labeled with its label, description, position and state (for example `Payment, step 3 of 4, current`). Pressable steps have the `button` role and the active step is `selected`. The root exposes the position as an `accessibilityValue`.
