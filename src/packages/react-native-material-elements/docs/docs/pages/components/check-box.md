# CheckBox

The `CheckBox` component lets people select or deselect an item. It is a controlled component, can show a label, a sub label or any custom adornment next to the box, and supports Material and iOS looks.

Use it for independent on/off choices in forms and lists. For a single setting that takes effect immediately, prefer a [Switch](/components/switch).

## Import

```tsx
import { CheckBox } from 'react-native-material-elements';
```

## Usage

```tsx
import React, { useState } from 'react';
import { CheckBox } from 'react-native-material-elements';

export const Example = () => {
  const [checked, setChecked] = useState(false);

  return <CheckBox isChecked={checked} onPress={() => setChecked(prev => !prev)} label="Accept terms" />;
};
```

## Props

`CheckBox` accepts every prop of React Native's `TouchableWithoutFeedback` (for example `testID` and `hitSlop`) plus any flat style prop such as `margin` or `backgroundColor`, which is applied to the root container.

| Property                    | Type                                     | Default      | Description                                                                                                                                                                                                              |
| --------------------------- | ---------------------------------------- | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `isChecked?`                | `boolean`                                | `false`      | Whether the checkbox is checked.                                                                                                                                                                                         |
| `onPress?`                  | `(event: GestureResponderEvent) => void` | -            | Called when the checkbox is pressed. When `actionType` is `root` it is also called when the label or the adornment is pressed.                                                                                           |
| `checkBoxColor?`            | `string`                                 | -            | Color of the checked box. Takes precedence over `variant` and the theme.                                                                                                                                                 |
| `variant?`                  | `VariantTypes`                           | -            | Color variant of the checked box: `primary`, `secondary`, `success`, `error`, `info`, `warning`, `gray` or `lightGray`. When it is not set the Material look uses the secondary color and the iOS look uses system blue. |
| `size?`                     | `'small' \| 'medium'`                    | `'medium'`   | Size of the checkbox. Material: 20 / 30. iOS: 20 / 24.                                                                                                                                                                   |
| `disabled?`                 | `boolean`                                | `false`      | Disables the checkbox and dims it (opacity `0.5`, `0.4` in iOS design).                                                                                                                                                  |
| `label?`                    | `string`                                 | -            | Primary label rendered next to the box.                                                                                                                                                                                  |
| `labelStyles?`              | `TextStyle`                              | -            | Styles of the label text.                                                                                                                                                                                                |
| `subLabel?`                 | `string`                                 | -            | Secondary text rendered below the label.                                                                                                                                                                                 |
| `subLabelStyles?`           | `TextStyle`                              | -            | Styles of the sub label text.                                                                                                                                                                                            |
| `labelContainerStyles?`     | `ViewStyle`                              | -            | Styles of the container that holds the label and the sub label.                                                                                                                                                          |
| `adornment?`                | `ThemedIconProp`                         | -            | Custom node (or `(theme) => node` function) rendered instead of the label and sub label.                                                                                                                                 |
| `adornmentContainerStyles?` | `ViewStyle`                              | -            | Styles of the container that holds the `adornment`.                                                                                                                                                                      |
| `adornmentType?`            | `'start' \| 'end'`                       | `'end'`      | Whether the label / adornment is placed before (`start`) or after (`end`) the box.                                                                                                                                       |
| `actionType?`               | `'root' \| 'element'`                    | `'root'`     | `root`: pressing the label or the adornment also triggers `onPress`. `element`: only the box triggers it.                                                                                                                |
| `checkBoxWrapperStyles?`    | `ViewStyle`                              | -            | Styles of the view that wraps the box.                                                                                                                                                                                   |
| `containerProps?`           | `Omit<ViewProps, 'children'>`            | -            | Props passed to the root container view.                                                                                                                                                                                 |
| `checkBoxImageTestId?`      | `string`                                 | -            | `testID` of the box (the image in Material design, the circle in iOS design).                                                                                                                                            |
| `adornmentTestId?`          | `string`                                 | -            | `testID` of the pressable that wraps the label / adornment.                                                                                                                                                              |
| `style?`                    | `StyleProp<ViewStyle>`                   | -            | Styles of the root container.                                                                                                                                                                                            |
| `design?`                   | `'material' \| 'ios'`                    | `'material'` | Visual language of the checkbox. Takes precedence over the `ThemeProvider` `design`. See [Design: Material vs iOS](#design-material-vs-ios).                                                                             |

## Design: Material vs iOS

Every component can be rendered with one of two visual languages:

- `'material'` (default) - the Material look.
- `'ios'` - an Apple Human Interface Guidelines look that is rendered the same on iOS and Android.

Set the design for the whole app with `<ThemeProvider design="ios">`, or for a single component with its `design` prop. The component prop always wins over the `ThemeProvider` setting.

In the iOS design the `CheckBox`:

- Renders a circle instead of the Material square image: `1.5` wide `gray3` outline when unchecked, a filled circle with a white checkmark when checked.
- Uses the iOS system blue for the checked state. `checkBoxColor` and then `variant` still take precedence when they are set.
- Is `24` px (`medium`) or `20` px (`small`) wide.
- Adds opacity press feedback: the box (`TouchableOpacity`), the label and the adornment fade to `0.3` opacity while pressed. The Material look has no press feedback.
- Dims to `0.4` opacity when `disabled`.
- Renders the label with the iOS body type (17pt, regular) and the sub label with the iOS subhead type in the secondary label color, with `10` px horizontal spacing around them.

`checkBoxWrapperStyles`, `labelStyles`, `style`, the theme configuration and every other prop are still applied on top of the iOS defaults.

## Theming

The `checkBoxProps` key of the `ThemeProvider` `components` prop configures every `CheckBox`:

| Key                        | Description                                                                  |
| -------------------------- | ---------------------------------------------------------------------------- |
| `checkBoxColor`            | Default color of the checked box.                                            |
| `checkBoxWrapperStyles`    | Default styles of the box wrapper.                                           |
| `adornmentContainerStyles` | Default styles of the adornment container.                                   |
| `labelStyles`              | Default styles of the label.                                                 |
| `subLabelStyles`           | Default styles of the sub label.                                             |
| `labelContainerStyles`     | Default styles of the label container.                                       |
| `colors`                   | Variant colors, e.g. `{ primary: { color: '#6200ee' } }`, used by `variant`. |

```tsx
<ThemeProvider components={{ checkBoxProps: { checkBoxColor: 'tomato', labelStyles: { fontWeight: '600' } } }}>
  <App />
</ThemeProvider>
```

## Examples

### Label and sub label

```tsx
<CheckBox
  isChecked={subscribed}
  onPress={() => setSubscribed(prev => !prev)}
  label="Newsletter"
  subLabel="Receive a weekly summary by e-mail"
  variant="success"
/>
```

### Label before the box, press only on the box

```tsx
<CheckBox
  isChecked={remember}
  onPress={() => setRemember(prev => !prev)}
  adornmentType="start"
  actionType="element"
  size="small"
  label="Remember me"
/>
```

### Custom adornment

```tsx
<CheckBox
  isChecked={agree}
  onPress={() => setAgree(prev => !prev)}
  adornment={theme => <Text style={{ color: theme.primary[500] }}>I agree to the terms</Text>}
/>
```

### iOS design

```tsx
import { CheckBox, ThemeProvider } from 'react-native-material-elements';

export const App = () => (
  <ThemeProvider design="ios">
    <CheckBox isChecked={checked} onPress={() => setChecked(prev => !prev)} label="Notifications" />
    {/* The component prop wins over the ThemeProvider */}
    <CheckBox design="material" isChecked label="Material checkbox" />
  </ThemeProvider>
);
```
