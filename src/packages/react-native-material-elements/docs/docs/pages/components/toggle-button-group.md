# ToggleButtonGroup

The `ToggleButtonGroup` shows a set of related toggle buttons. In the default exclusive mode at most one button is selected, like a radio group (for example text alignment). With `multiple` any number of buttons can be selected, like a toolbar (for example bold, italic and underline).

Use [SegmentedControl](/components/segmented-control) when exactly one option must always be selected and it switches a view.

## Import

```tsx
import { ToggleButtonGroup } from 'react-native-material-elements';
```

## Usage

Exclusive selection. The group is uncontrolled with `defaultValue`, or controlled with `value` and `onChange`. Pressing the selected button deselects it and reports `null`.

```tsx
import React, { useState } from 'react';
import { ToggleButtonGroup } from 'react-native-material-elements';

export const Example = () => {
  const [align, setAlign] = useState<string | number | null>('left');

  return (
    <ToggleButtonGroup
      value={align}
      onChange={value => setAlign(value)}
      items={[
        { value: 'left', label: 'Left' },
        { value: 'center', label: 'Center' },
        { value: 'right', label: 'Right' },
      ]}
    />
  );
};
```

Multiple selection. `value` and `onChange` use an array, in the order of `items`.

```tsx
const [formats, setFormats] = useState<(string | number)[]>(['bold']);

<ToggleButtonGroup
  multiple
  value={formats}
  onChange={value => setFormats(value)}
  items={[
    { value: 'bold', startIcon: ({ color }) => <BoldIcon color={color} />, accessibilityLabel: 'Bold' },
    { value: 'italic', startIcon: ({ color }) => <ItalicIcon color={color} />, accessibilityLabel: 'Italic' },
  ]}
/>;
```

## Props

`ToggleButtonGroup` accepts every prop of React Native's `View` except `children`. The `ref` points to the container view. Accessibility props passed by the consumer win over the defaults. The props of the selection depend on `multiple`:

| Property        | Exclusive (`multiple` unset or `false`)                             | Multiple (`multiple: true`)                                     |
| --------------- | ------------------------------------------------------------------- | --------------------------------------------------------------- |
| `value?`        | `string \| number \| null`                                          | `(string \| number)[]`                                          |
| `defaultValue?` | `string \| number \| null`                                          | `(string \| number)[]`                                          |
| `onChange?`     | `(value: string \| number \| null, item: ToggleButtonItem) => void` | `(value: (string \| number)[], item: ToggleButtonItem) => void` |

| Property       | Type                             | Default                 | Description                                                                                     |
| -------------- | -------------------------------- | ----------------------- | ----------------------------------------------------------------------------------------------- |
| `items`        | `ToggleButtonItem[]`             | -                       | Buttons of the group, see [ToggleButtonItem](#togglebuttonitem).                                |
| `multiple?`    | `boolean`                        | `false`                 | Lets any number of buttons be selected.                                                         |
| `orientation?` | `'horizontal' \| 'vertical'`     | `'horizontal'`          | Lays the buttons out in a row or in a column.                                                   |
| `size?`        | `'small' \| 'medium' \| 'large'` | `'medium'`              | Height (`32`, `40`, `48`) and text size of the buttons.                                         |
| `disabled?`    | `boolean`                        | `false`                 | Disables every button.                                                                          |
| `fullWidth?`   | `boolean`                        | `false`                 | The buttons share the width of the group equally (horizontal) or fill it (vertical).            |
| `allowEmpty?`  | `boolean`                        | `true`                  | Allows deselecting the last selected button. Pass `false` to keep at least one button selected. |
| `color?`       | `string`                         | -                       | Color of the selected buttons. Defaults to the theme primary tint (iOS design: system blue).    |
| `style?`       | `StyleProp<ViewStyle>`           | -                       | Styles of the group container.                                                                  |
| `sx?`          | [Styles](/utils/base-styles)     | -                       | Additional styles of the group container using the base styles.                                 |
| `buttonStyle?` | `StyleProp<ViewStyle>`           | -                       | Styles of each button.                                                                          |
| `labelStyle?`  | `StyleProp<TextStyle>`           | -                       | Styles of each label.                                                                           |
| `testID?`      | `string`                         | `'toggle-button-group'` | `testID` of the container. The buttons use `<testID>-button-<index>`.                           |
| `design?`      | `'material' \| 'ios'`            | `'material'`            | Visual language of the group. Takes precedence over the `ThemeProvider` `design`.               |

### ToggleButtonItem

| Property              | Type               | Default | Description                                                                               |
| --------------------- | ------------------ | ------- | ----------------------------------------------------------------------------------------- |
| `value`               | `string \| number` | -       | Unique value of the button, reported by `onChange`.                                       |
| `label?`              | `string`           | -       | Text of the button.                                                                       |
| `startIcon?`          | `ToggleButtonIcon` | -       | Icon before the label: a node, or a function `({ color, selected }) => node`.             |
| `endIcon?`            | `ToggleButtonIcon` | -       | Icon after the label.                                                                     |
| `disabled?`           | `boolean`          | `false` | Disables the button: it is dimmed and cannot be toggled.                                  |
| `testID?`             | `string`           | -       | `testID` of the button, defaults to `<testID>-button-<index>`.                            |
| `accessibilityLabel?` | `string`           | -       | Accessibility label of the button, defaults to the label. Required for icon-only buttons. |

## Design: Material vs iOS

Set the design for the whole app with `<ThemeProvider design="ios">`, or for a single component with its `design` prop. The component prop always wins.

| Aspect            | Material                                                   | iOS                                                 |
| ----------------- | ---------------------------------------------------------- | --------------------------------------------------- |
| Container         | `1` px theme gray border, `8` radius, hairline separators. | Rounded (`10`) without border, hairline separators. |
| Selected button   | Theme primary tint with a dark primary label.              | System blue with a white label.                     |
| Unselected button | Transparent with a gray label.                             | Tertiary fill with a blue label.                    |
| Feedback          | Android ripple.                                            | The pressed button fades to `0.3` opacity.          |
| Disabled          | `0.38` opacity.                                            | `0.4` opacity.                                      |

## Notes

- In exclusive mode the group has `accessibilityRole="radiogroup"` and the buttons `"radio"`. With `multiple` the group is a `"toolbar"` and the buttons are `"togglebutton"`. Each button exposes `checked`, `selected` and `disabled` in its accessibility state.
- Separators between the buttons use the logical `borderStart` edge (`borderTop` when vertical), so the group mirrors in right-to-left languages.
- Buttons shorter than `44` (the `small` size) get a vertical `hitSlop`, so the touch target stays at least `44`.
- Controlled groups do not change their selection until `value` changes.
- The group has no animation.
