# QuantityStepper

The `QuantityStepper` component lets people increase or decrease a numeric value with a decrement button, a value label and an increment button. Use it for quantities such as cart items, guests or servings. The component is controlled: it renders the `value` you pass and reports presses through `onIncrement` and `onDecrement`.

## Import

```tsx
import { QuantityStepper } from 'react-native-material-elements';
```

## Usage

```tsx
import React, { useState } from 'react';
import { QuantityStepper } from 'react-native-material-elements';

export const Example = () => {
  const [value, setValue] = useState(1);

  return <QuantityStepper value={value} onIncrement={() => setValue(value + 1)} onDecrement={() => setValue(value - 1)} />;
};
```

## Props

`QuantityStepper` renders a `View`, so it accepts the `View` props and the flat style props from [Styles](/utils/base-styles) (for example `margin`). The ref points to the root `View`.

| Property                 | Type                                     | Default | Description                                                                        |
| ------------------------ | ---------------------------------------- | ------- | ---------------------------------------------------------------------------------- |
| `value`                  | `number`                                 | -       | The current value. Required.                                                       |
| `onIncrement`            | `(event: GestureResponderEvent) => void` | -       | Called when the increment button is pressed.                                       |
| `onDecrement`            | `(event: GestureResponderEvent) => void` | -       | Called when the decrement button is pressed.                                       |
| `maxIncrement`           | `number`                                 | `10`    | Maximum value. The increment button is disabled once `value` reaches it.           |
| `minDecrement`           | `number`                                 | `0`     | Minimum value. The decrement button is disabled once `value` reaches it.           |
| `allowInfiniteIncrement` | `boolean`                                | `false` | Ignores `maxIncrement`.                                                            |
| `allowInfiniteDecrement` | `boolean`                                | `false` | Ignores `minDecrement`.                                                            |
| `disabledIncrement`      | `boolean`                                | `false` | Disables the increment button.                                                     |
| `disabledDecrement`      | `boolean`                                | `false` | Disables the decrement button.                                                     |
| `buttonType`             | `'square' \| 'round'`                    | `round` | Shape of the buttons (Material only).                                              |
| `incrementIcon`          | `ReactNode`                              | -       | Custom content of the increment button instead of the plus glyph.                  |
| `decrementIcon`          | `ReactNode`                              | -       | Custom content of the decrement button instead of the minus glyph.                 |
| `incrementButtonStyle`   | `ViewStyle`                              | -       | Styles of the increment button.                                                    |
| `decrementButtonStyle`   | `ViewStyle`                              | -       | Styles of the decrement button.                                                    |
| `onIncrementTestId`      | `string`                                 | -       | Test id of the increment touchable.                                                |
| `onDecrementTestId`      | `string`                                 | -       | Test id of the decrement touchable.                                                |
| `labelProps`             | `Omit<TextProps, 'children'>`            | -       | Props of the [`Text`](/components/text) that shows the value.                      |
| `labelWrapperProps`      | `Omit<ViewProps, 'children'>`            | -       | Props of the `View` that wraps the value label.                                    |
| `style`                  | `StyleProp<ViewStyle>`                   | -       | Styles of the root container.                                                      |
| `design`                 | `'material' \| 'ios'`                    | -       | Visual design. Defaults to the `design` of the `ThemeProvider`, then `'material'`. |

## Design: Material vs iOS

The `design` prop accepts `'material'` (the default) or `'ios'`. When it is not passed the stepper uses the `design` of the nearest `ThemeProvider` and falls back to `'material'`. A `design` prop on the stepper always wins over the `ThemeProvider`.

In the Material design the stepper is a minus button, the value and a plus button, where the two buttons are outlined with a 2 pt border (round or square depending on `buttonType`).

In the iOS design the buttons are merged into a native `UIStepper` style control on every platform:

- **Control.** A 94 × 32 pt rounded (8 pt) control with the iOS tertiary fill, containing the minus and plus buttons separated by a thin vertical separator. The glyphs are 14 pt wide systemBlue lines and follow light and dark mode.
- **Value label.** The value is shown to the left of the control (12 pt gap) in the system font at 17 pt with the iOS label color. `labelProps` still override it.
- **Press feedback.** A pressed half fades to 30% opacity instead of showing a Material state, a disabled half is shown at 40% opacity.
- **Overrides.** `incrementIcon`, `decrementIcon`, `incrementButtonStyle`, `decrementButtonStyle`, `style` and the style props apply on top of the iOS defaults. `buttonType` is ignored.

## Examples

### Limits

```tsx
import React, { useState } from 'react';
import { QuantityStepper } from 'react-native-material-elements';

export const Limits = () => {
  const [value, setValue] = useState(1);

  return (
    <QuantityStepper
      value={value}
      minDecrement={1}
      maxIncrement={5}
      onIncrement={() => setValue(prev => prev + 1)}
      onDecrement={() => setValue(prev => prev - 1)}
    />
  );
};
```

### Square buttons with custom icons

```tsx
import React from 'react';
import { QuantityStepper, Text } from 'react-native-material-elements';

export const Custom = () => (
  <QuantityStepper
    value={3}
    buttonType="square"
    incrementIcon={<Text>+</Text>}
    decrementIcon={<Text>-</Text>}
    labelProps={{ variation: 'h3' }}
  />
);
```

### iOS design

```tsx
import React, { useState } from 'react';
import { QuantityStepper, ThemeProvider } from 'react-native-material-elements';

export const IOSStepper = () => {
  const [value, setValue] = useState(2);

  return (
    <ThemeProvider design="ios">
      <QuantityStepper value={value} onIncrement={() => setValue(value + 1)} onDecrement={() => setValue(value - 1)} />
      <QuantityStepper value={value} design="material" />
    </ThemeProvider>
  );
};
```
