# Radio

The `Radio` component lets people pick one option from a set. It renders the radio button together with an optional label, description or custom adornment, and is fully controlled through `isActive`.

Use it for mutually exclusive choices; render one `Radio` per option and keep the selected value in your own state.

## Import

```tsx
import { Radio } from 'react-native-material-elements';
```

## Usage

```tsx
import React, { useState } from 'react';
import { Radio } from 'react-native-material-elements';

export const Example = () => {
  const [selected, setSelected] = useState('small');

  return (
    <>
      <Radio label="Small" isActive={selected === 'small'} onPress={() => setSelected('small')} />
      <Radio label="Large" isActive={selected === 'large'} onPress={() => setSelected('large')} />
    </>
  );
};
```

## Props

`Radio` accepts every `View` prop and any flat style prop such as `margin` or `backgroundColor`, which is applied to the root view.

| Property                    | Type                                               | Default                | Description                                                                                                                                                                           |
| --------------------------- | -------------------------------------------------- | ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `isActive?`                 | `boolean`                                          | `false`                | Whether the radio is selected.                                                                                                                                                        |
| `onPress?`                  | `(event: GestureResponderEvent) => void`           | -                      | Called when the radio is pressed.                                                                                                                                                     |
| `disabled?`                 | `boolean`                                          | `false`                | Disables the radio.                                                                                                                                                                   |
| `label?`                    | `string`                                           | -                      | Label rendered next to the radio.                                                                                                                                                     |
| `labelProps?`               | `Omit<TextProps, 'children'>`                      | -                      | Props passed to the label [Text](/components/text).                                                                                                                                   |
| `description?`              | `string`                                           | -                      | Secondary text rendered below the label.                                                                                                                                              |
| `descriptionProps?`         | `Omit<TextProps, 'children'>`                      | -                      | Props passed to the description [Text](/components/text).                                                                                                                             |
| `labelContainerStyles?`     | `StyleProp<ViewStyle>`                             | -                      | Styles of the container that holds the label and the description.                                                                                                                     |
| `adornment?`                | `React.ReactNode`                                  | -                      | Custom content rendered instead of the label and description.                                                                                                                         |
| `adornmentContainerStyles?` | `StyleProp<ViewProps>`                             | -                      | Styles of the container that holds the `adornment`.                                                                                                                                   |
| `adornmentType?`            | `'start' \| 'end'`                                 | `'end'`                | Whether the label / adornment is placed before (`start`) or after (`end`) the radio. Ignored in iOS design.                                                                           |
| `actionType?`               | `'root' \| 'element'`                              | `'element'`            | `element`: only the radio calls `onPress`. `root`: pressing the label or adornment calls it too. Ignored in iOS design, where the whole row is pressable.                             |
| `variant?`                  | `VariantTypes`                                     | `'info'` (iOS: none)   | Color variant of the selected dot: `primary`, `secondary`, `success`, `error`, `info`, `warning`, `gray` or `lightGray`. In iOS design the checkmark is blue unless a variant is set. |
| `activeColor?`              | `string`                                           | -                      | Color of the selected dot (Material) or checkmark (iOS). Takes precedence over `variant`.                                                                                             |
| `size?`                     | `'small' \| 'medium' \| 'large'`                   | `'medium'`             | Size of the selected dot. Ignored in iOS design.                                                                                                                                      |
| `sizeConfig?`               | `{ small: number; medium: number; large: number }` | `14`, `18`, `22`       | Custom dot size for every `size`. Ignored in iOS design.                                                                                                                              |
| `animationDuration?`        | `number`                                           | `100`                  | Duration in milliseconds of the selection animation. Ignored in iOS design.                                                                                                           |
| `radioItem?`                | `React.ReactNode`                                  | -                      | Custom node shown when the radio is active, instead of the default dot / checkmark.                                                                                                   |
| `radioItemContainerStyles?` | `StyleProp<ViewStyle>`                             | -                      | Styles of the container that holds `radioItem`.                                                                                                                                       |
| `baseButtonStyles?`         | `StyleProp<ViewStyle>`                             | -                      | Styles of the pressable area that wraps the radio (the whole row in iOS design).                                                                                                      |
| `showDivider?`              | `boolean`                                          | `false`                | Material: vertical divider between the radio and the label. iOS: hairline separator below the row.                                                                                    |
| `dividerProps?`             | `DividerProps`                                     | -                      | Props of the divider. In iOS design only `style` is used.                                                                                                                             |
| `radioBaseButtonTestId?`    | `string`                                           | -                      | `testID` of the pressable area.                                                                                                                                                       |
| `radioItemTestId?`          | `string`                                           | `'radio-item-test-id'` | `testID` of the selected dot (Material) or checkmark (iOS). In iOS design it only exists while the radio is active.                                                                   |
| `style?`                    | `StyleProp<ViewStyle>`                             | -                      | Styles of the root view.                                                                                                                                                              |
| `design?`                   | `'material' \| 'ios'`                              | `'material'`           | Visual language of the radio. Takes precedence over the `ThemeProvider` `design`. See [Design: Material vs iOS](#design-material-vs-ios).                                             |

### RadioCircle

`RadioCircle` is the animated selected dot used by `Radio`. It is exported for building custom radios. It accepts `ViewProps` plus `isActive`, `animationDuration`, `size`, `sizeConfig`, `activeColor`, `variant` and `actionType` with the same meaning as above.

## Design: Material vs iOS

Every component can be rendered with one of two visual languages:

- `'material'` (default) - the Material look.
- `'ios'` - an Apple Human Interface Guidelines look that is rendered the same on iOS and Android.

Set the design for the whole app with `<ThemeProvider design="ios">`, or for a single component with its `design` prop. The component prop always wins over the `ThemeProvider` setting.

In the Material design the radio is a circular outline with an animated filled dot. In the iOS design the `Radio` becomes a list row, like a selection list in the iOS Settings app:

- The label (iOS body type) and the description (iOS subhead type, secondary label color) are on the left, a blue checkmark appears on the right only for the selected row (`activeColor`, then `variant`, then system blue).
- There is no circle, no ripple and no scale animation. The whole row (minimum height 44, `16` horizontal padding) is the pressable area and fades to `0.3` opacity while pressed.
- `showDivider` draws an inset hairline separator under the row.
- `disabled` dims the row to `0.4` opacity.
- `adornmentType`, `actionType`, `size`, `sizeConfig` and `animationDuration` are ignored. A custom `radioItem` replaces the checkmark and is shown when active.

`labelProps`, `descriptionProps`, `style`, `baseButtonStyles` and the theme configuration are still applied on top of the iOS defaults.

## Theming

The `radioProps` key of the `ThemeProvider` `components` prop configures every `Radio`:

| Key                        | Description                                                               |
| -------------------------- | ------------------------------------------------------------------------- |
| `style`                    | Default styles of the root view.                                          |
| `labelContainerStyles`     | Default styles of the label container.                                    |
| `radioItemContainerStyles` | Default styles of the `radioItem` container.                              |
| `baseButtonStyles`         | Default styles of the pressable area.                                     |
| `sizeConfig`               | Default dot sizes for `small`, `medium` and `large`.                      |
| `colors`                   | Variant colors, e.g. `{ info: { color: '#0a84ff' } }`, used by `variant`. |

```tsx
<ThemeProvider components={{ radioProps: { sizeConfig: { small: 12, medium: 16, large: 20 } } }}>
  <App />
</ThemeProvider>
```

## Examples

### Option group with descriptions

```tsx
const plans = [
  { id: 'free', label: 'Free', description: 'Basic features' },
  { id: 'pro', label: 'Pro', description: 'Everything in Free plus analytics' },
];

export const Plans = () => {
  const [plan, setPlan] = useState('free');

  return (
    <>
      {plans.map(item => (
        <Radio
          key={item.id}
          label={item.label}
          description={item.description}
          isActive={plan === item.id}
          onPress={() => setPlan(item.id)}
          variant="success"
        />
      ))}
    </>
  );
};
```

### Label before the radio and pressable label

```tsx
<Radio
  label="Cash on delivery"
  adornmentType="start"
  actionType="root"
  isActive={method === 'cash'}
  onPress={() => setMethod('cash')}
/>
```

### iOS design list

```tsx
import { Radio, ThemeProvider } from 'react-native-material-elements';

export const App = () => (
  <ThemeProvider design="ios">
    <Radio label="Automatic" isActive={mode === 'auto'} onPress={() => setMode('auto')} showDivider />
    <Radio label="Light" isActive={mode === 'light'} onPress={() => setMode('light')} showDivider />
    <Radio label="Dark" isActive={mode === 'dark'} onPress={() => setMode('dark')} />
  </ThemeProvider>
);
```
