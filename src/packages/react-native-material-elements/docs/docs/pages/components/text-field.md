# TextField

The `TextField` component is a text input with an animated floating label, outline or filled container, start and end adornments and a loading indicator. This page also documents the related `IconInput`, `OTPInput`, `BaseInput` and `InputLabel` components.

Use `TextField` for form fields, `IconInput` for compact inputs with a label above and icons, and `OTPInput` for one-time codes.

## Import

```tsx
import { TextField, IconInput, OTPInput, BaseInput, InputLabel } from 'react-native-material-elements';
```

## Usage

```tsx
import React, { useState } from 'react';
import { TextField } from 'react-native-material-elements';

export const Example = () => {
  const [email, setEmail] = useState('');

  return <TextField placeholder="Email" value={email} onChangeText={setEmail} keyboardType="email-address" />;
};
```

## Props

### TextField

`TextField` accepts every React Native `TextInput` prop (for example `value`, `onChangeText`, `multiline`, `editable`, `keyboardType`) plus the props below. The `ref` points to the outline container view.

| Property                           | Type                                                         | Default                        | Description                                                                                                                                    |
| ---------------------------------- | ------------------------------------------------------------ | ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| `placeholder?`                     | `string`                                                     | -                              | In the Material design it is shown as the floating label. In the iOS design (or with `hideLabel`) it is the native placeholder.                |
| `variant?`                         | `'outlined' \| 'filled'`                                     | `'outlined'`                   | Container style. Both variants look the same in iOS design.                                                                                    |
| `error?`                           | `boolean`                                                    | -                              | Shows the error state (red border and label).                                                                                                  |
| `errorColor?`                      | `ColorValue`                                                 | -                              | Color of the error state. Falls back to the theme, then to red.                                                                                |
| `activeColor?`                     | `ColorValue`                                                 | -                              | Color of the focused outline and label. Falls back to the theme, then to light blue. In iOS design it adds a focus border only when it is set. |
| `isFocused?`                       | `boolean`                                                    | -                              | Forces the focused state of the label animation.                                                                                               |
| `editable?`                        | `boolean`                                                    | `true`                         | Whether the input can be edited. A non editable field is dimmed unless `ignoreOpacityOnNonEditable` is set.                                    |
| `ignoreOpacityOnNonEditable?`      | `boolean`                                                    | `false`                        | Do not dim the field when it is not editable.                                                                                                  |
| `overrideRootIgnoreOpacity?`       | `boolean`                                                    | `false`                        | Use the component `ignoreOpacityOnNonEditable` instead of the theme value.                                                                     |
| `square?`                          | `boolean`                                                    | `false`                        | Removes the border radius. Falls back to the theme `square`.                                                                                   |
| `borderRadius?`                    | `number`                                                     | `5` (iOS: `10`)                | Border radius of the container.                                                                                                                |
| `height?`                          | `DimensionValue`                                             | `35` (iOS: `44`)               | Minimum height of the input. Falls back to the theme height.                                                                                   |
| `hideLabel?`                       | `boolean`                                                    | `false`                        | Hide the floating label and use `placeholder` as a native placeholder.                                                                         |
| `overrideRootHideLabel?`           | `boolean`                                                    | `false`                        | Use the component `hideLabel` instead of the theme value.                                                                                      |
| `inputLabelProps?`                 | `InputLabelProps`                                            | -                              | Props passed to the label (see [InputLabel](#inputlabel)). Not used in iOS design.                                                             |
| `animatedDuration?`                | `number`                                                     | `120`                          | Duration in milliseconds of the label animation.                                                                                               |
| `overrideRootAnimationDuration?`   | `boolean`                                                    | `false`                        | Use the component `animatedDuration` instead of the theme value.                                                                               |
| `startAdornment?`                  | `ThemedIconProp`                                             | -                              | Node (or `(theme) => node` function) rendered before the input.                                                                                |
| `startAdornmentContainerProps?`    | `Omit<BoxProps, 'children'>`                                 | -                              | Props of the start adornment container.                                                                                                        |
| `endAdornment?`                    | `ThemedIconProp`                                             | -                              | Node (or `(theme) => node` function) rendered after the input. It replaces the loading indicator.                                              |
| `endAdornmentContainerProps?`      | `Omit<BoxProps, 'children'>`                                 | -                              | Props of the end adornment container.                                                                                                          |
| `loading?`                         | `boolean`                                                    | `false`                        | Shows an [ActivityIndicator](/components/activity-indicator) at the end of the field.                                                          |
| `showLoadingIndicatorWhenFocused?` | `boolean`                                                    | `false`                        | Only show the loading indicator while the field is focused.                                                                                    |
| `loadingIndicatorProps?`           | `ActivityIndicatorProps`                                     | -                              | Props of the loading indicator.                                                                                                                |
| `inputStyles?`                     | `StyleProp<TextStyle>`                                       | -                              | Styles of the inner text input.                                                                                                                |
| `style?`                           | `StyleProp<ViewStyle>`                                       | -                              | Styles of the outline container.                                                                                                               |
| `sx?`                              | [Styles](/utils/base-styles)                                 | -                              | Additional styles of the outline container.                                                                                                    |
| `outlineProps?`                    | `OutlineProps`                                               | -                              | Props spread on the outline container view.                                                                                                    |
| `outlineContainerTestId?`          | `string`                                                     | -                              | `testID` of the outline container.                                                                                                             |
| `clearButtonMode?`                 | `'never' \| 'while-editing' \| 'unless-editing' \| 'always'` | `'while-editing'` (iOS design) | When the clear (x) button is shown. Only used in iOS design, the Material design leaves the native `TextInput` behaviour untouched.            |
| `design?`                          | `'material' \| 'ios'`                                        | `'material'`                   | Visual language of the field. Takes precedence over the `ThemeProvider` `design`. See [Design: Material vs iOS](#design-material-vs-ios).      |

### IconInput

`IconInput` accepts every `TextInput` prop. The `ref` points to the wrapper view and the `testID` is used as `testID` of the input, `${testID}-wrapper`, `${testID}-start-adornment-container` and `${testID}-end-adornment-container`.

| Property                         | Type                             | Default      | Description                                                             |
| -------------------------------- | -------------------------------- | ------------ | ----------------------------------------------------------------------- |
| `label?`                         | `string`                         | -            | Label rendered above the input.                                         |
| `labelContainerStyles?`          | `ViewStyle`                      | -            | Styles of the label container.                                          |
| `labelStyles?`                   | `TextStyle`                      | -            | Styles of the label text.                                               |
| `startAdornment?`                | `ThemedIconProp`                 | -            | Node (or `(theme) => node` function) rendered before the input.         |
| `startAdornmentContainerStyles?` | `ViewStyle`                      | -            | Styles of the start adornment container.                                |
| `endAdornment?`                  | `ThemedIconProp`                 | -            | Node (or `(theme) => node` function) rendered after the input.          |
| `endAdornmentContainerStyles?`   | `ViewStyle`                      | -            | Styles of the end adornment container.                                  |
| `inputWrapperStyles?`            | `ViewStyle`                      | -            | Styles of the wrapper around the input.                                 |
| `inputHeight?`                   | `'small' \| 'medium' \| 'large'` | `'medium'`   | Minimum height of the input. Material: 30 / 35 / 40. iOS: 36 / 44 / 52. |
| `style?`                         | `StyleProp<TextStyle>`           | -            | Styles of the text input.                                               |
| `sx?`                            | [Styles](/utils/base-styles)     | -            | Additional styles of the wrapper.                                       |
| `design?`                        | `'material' \| 'ios'`            | `'material'` | Visual language of the input.                                           |

### OTPInput

`OTPInput` accepts the `TextInput` props except `onChange`, `value`, `onChangeText` and `defaultValue`, which it manages itself. Every box gets the `testID` `${testID}-${index}`.

| Property              | Type                         | Default       | Description                                             |
| --------------------- | ---------------------------- | ------------- | ------------------------------------------------------- |
| `length`              | `number`                     | -             | Number of boxes (required).                             |
| `onChange?`           | `(otp: string) => void`      | -             | Called with the complete code whenever a box changes.   |
| `defaultValue?`       | `number \| string`           | -             | Prefilled code. Throws when it is longer than `length`. |
| `variation?`          | `'outlined' \| 'underlined'` | `'outlined'`  | Boxes with a full border or only an underline.          |
| `variant?`            | `VariantTypes`               | `'secondary'` | Color of the focused box. Ignored in iOS design.        |
| `tintColor?`          | `ColorValue`                 | -             | Color of the focused box.                               |
| `offTintColor?`       | `ColorValue`                 | -             | Color of the unfocused boxes.                           |
| `error?`              | `boolean`                    | `false`       | Shows the error state (red border).                     |
| `square?`             | `boolean`                    | `false`       | Removes the border radius.                              |
| `inputStyles?`        | `TextStyle`                  | -             | Styles of every box.                                    |
| `otpContainerStyles?` | `ViewStyle`                  | -             | Styles of the container around the boxes.               |
| `testID?`             | `string`                     | `'otp-input'` | Prefix of the box test ids.                             |
| `design?`             | `'material' \| 'ios'`        | `'material'`  | Visual language of the boxes.                           |

### BaseInput

`BaseInput` is the bare styled `TextInput` used by the other inputs. It accepts every `TextInput` prop plus `variant` (`'outlined' \| 'filled'`), `height` (`DimensionValue`, minimum height) and `design`. `ref` points to the `TextInput`.

### InputLabel

`InputLabel` is the floating label of `TextField`. It accepts the [Text](/components/text) props (except `children`) plus:

| Property                      | Type                     | Default      | Description                                              |
| ----------------------------- | ------------------------ | ------------ | -------------------------------------------------------- |
| `placeholder?`                | `string`                 | -            | Label text.                                              |
| `labelAnimatedValue?`         | `Animated.Value`         | -            | Animated value (0 to 1) that moves and scales the label. |
| `translateYAnimatedPosition?` | `number`                 | `-28`        | Vertical position of the label when it floats.           |
| `placeholderLeftPosition?`    | `number`                 | `8`          | Left position of the label.                              |
| `labelContainerStyles?`       | `ViewStyle`              | -            | Styles of the label container.                           |
| `variant?`                    | `'outlined' \| 'filled'` | `'outlined'` | Variant of the parent field.                             |
| `error?`, `errorColor?`       | `boolean`, `ColorValue`  | -            | Error state and color.                                   |
| `activeColor?`                | `ColorValue`             | -            | Color of the active label.                               |
| `editable?`                   | `boolean`                | -            | Whether the parent field is editable.                    |
| `ignoreOpacityOnNonEditable?` | `boolean`                | -            | Keep full opacity for non editable fields.               |
| `design?`                     | `'material' \| 'ios'`    | `'material'` | Visual language of the label.                            |

## Design: Material vs iOS

Every component can be rendered with one of two visual languages:

- `'material'` (default) - the Material look.
- `'ios'` - an Apple Human Interface Guidelines look that is rendered the same on iOS and Android.

Set the design for the whole app with `<ThemeProvider design="ios">`, or for a single component with its `design` prop. The component prop always wins over the `ThemeProvider` setting.

**TextField / BaseInput**

- A rounded (`10`) rectangle filled with the iOS tertiary fill color, without outline border and without the floating Material label. The `placeholder` is the native placeholder in the iOS placeholder color; `inputLabelProps` and `variant` have no visual effect.
- The input uses the system font at 17pt in the label color, a blue caret / selection and a minimum height of 44.
- Focus does not change the border. `error` adds a red `1.5` border, and `activeColor` adds a `1.5` border while focused when it is set.
- A circular clear (x) button is shown according to `clearButtonMode` (`while-editing` by default). It also works for uncontrolled fields.
- A non editable field is dimmed to `0.4` unless `ignoreOpacityOnNonEditable` is set. The loading indicator uses the iOS spinner and the end adornment has no trailing margin.
- `style`, `sx`, `inputStyles`, `borderRadius`, `square`, `height` and the theme configuration are still applied on top of the iOS defaults.

**InputLabel** is a static label (iOS subhead type, secondary label color, red when `error`) without animation or background.

**IconInput** has a rounded `10` wrapper with the tertiary fill color, a subhead label in the secondary label color above it, 36 / 44 / 52 `inputHeight` values and iOS text and placeholder colors.

**OTPInput** renders `48` x `56` rounded boxes filled with the tertiary fill color and 22pt semibold digits. The focused box gets a `1.5` border in `tintColor` or system blue, `error` uses system red and `offTintColor` colors the unfocused border. With `variation="underlined"` the boxes are transparent with a `2` px underline. `variant` is ignored.

## Theming

The `textFieldProps` key of the `ThemeProvider` `components` prop configures every `TextField`:

| Key                          | Description                                                                                |
| ---------------------------- | ------------------------------------------------------------------------------------------ |
| `style`, `inputStyles`       | Default styles of the container and of the input.                                          |
| `height`                     | Default minimum height.                                                                    |
| `activeColor`, `errorColor`  | Default focused and error colors.                                                          |
| `animatedDuration`           | Default label animation duration.                                                          |
| `hideLabel`                  | Hide the floating label everywhere.                                                        |
| `ignoreOpacityOnNonEditable` | Do not dim non editable fields.                                                            |
| `square`                     | Remove the border radius.                                                                  |
| `outlined`, `filled`         | Per variant overrides of `activeColor`, `errorColor`, `inputStyles`, `style` and `height`. |

The `iconInputProps` key configures every `IconInput` (`inputWrapperStyles`, `startAdornmentContainerStyles`, `endAdornmentContainerStyles`).

```tsx
<ThemeProvider components={{ textFieldProps: { height: 48, outlined: { activeColor: 'tomato' } } }}>
  <App />
</ThemeProvider>
```

Component props override the theme values, except for `animatedDuration`, `hideLabel` and `ignoreOpacityOnNonEditable`, where the theme wins unless the matching `overrideRoot...` prop is `true`.

## Examples

### Outlined and filled with adornments

```tsx
<TextField placeholder="Search" variant="filled" startAdornment={<SearchIcon />} />
<TextField placeholder="Password" secureTextEntry endAdornment={<EyeIcon />} error={!!error} />
```

### Loading state

```tsx
<TextField placeholder="Username" value={name} onChangeText={setName} loading={checking} showLoadingIndicatorWhenFocused />
```

### IconInput and OTPInput

```tsx
<IconInput label="Name" placeholder="Jane Doe" inputHeight="large" startAdornment={<UserIcon />} />

<OTPInput length={6} onChange={code => setCode(code)} error={invalid} />
```

### iOS design

```tsx
import { IconInput, OTPInput, TextField, ThemeProvider } from 'react-native-material-elements';

export const App = () => (
  <ThemeProvider design="ios">
    <TextField placeholder="Email" value={email} onChangeText={setEmail} clearButtonMode="always" />
    <IconInput label="Name" placeholder="Jane Doe" />
    <OTPInput length={4} onChange={setCode} />
    {/* The component prop wins over the ThemeProvider */}
    <TextField design="material" placeholder="Material field" />
  </ThemeProvider>
);
```
