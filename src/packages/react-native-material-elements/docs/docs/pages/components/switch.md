# Switch

The `Switch` component is a customizable toggle switch for React Native applications. It allows users to toggle between `on` and `off` states with smooth animations and customizable styles.

![Switch Component](https://docs-assets.developer.apple.com/published/cc66d1a475f346d564730f7487ab960c/components-toggles-intro~dark@2x.png)

**Use the switch toggle style only in a list row**. You don’t need to supply a label in this situation because the content in the row provides the context for the state the switch controls.

**Change the default color of a switch only if necessary**. The default green color tends to work well in most cases, but you might want to use your app’s accent color instead. Be sure to use a color that provides enough contrast with the uncolored appearance to be perceptible.

<p align="center">
  <img src="https://docs-assets.developer.apple.com/published/8ce57307653c7f4c45bd658c804617df/switches-default~dark@2x.png"  />
</p>

## Import

```tsx
import { Switch } from 'react-native-material-elements';
```

## Usage

The `Switch` is a controlled component: keep the state yourself, pass it as `isActive` and flip it in `onToggle`.

```tsx
import React, { useState } from 'react';
import { Switch } from 'react-native-material-elements';

export const Example = () => {
  const [isOn, setIsOn] = useState(false);

  return <Switch isActive={isOn} onToggle={() => setIsOn(prev => !prev)} />;
};
```

## Props

`Switch` accepts every prop of React Native's `TouchableWithoutFeedback` (for example `disabled` and `testID`) except `onPress` and `style`. The `ref` points to the wrapper view.

| Property                        | Type                             | Default      | Description                                                                                                                                               |
| ------------------------------- | -------------------------------- | ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `isActive?`                     | `boolean`                        | `false`      | Whether the switch is on.                                                                                                                                 |
| `onToggle?`                     | `() => void`                     | -            | Called when the switch is pressed. Update your state here.                                                                                                |
| `variant?`                      | `VariantTypes`                   | `'primary'`  | Track color when the switch is on: `primary`, `secondary`, `success`, `error`, `info`, `warning`, `gray` or `lightGray`. Ignored in iOS design.           |
| `size?`                         | `'small' \| 'medium' \| 'large'` | `'medium'`   | Size of the switch.                                                                                                                                       |
| `type?`                         | `'ios' \| 'android'`             | `'ios'`      | Shape of the Material switch: `ios` is a wide track with an inset thumb, `android` is a slim track with a thumb that overflows it. Ignored in iOS design. |
| `wrapperActiveBgColor?`         | `string`                         | -            | Track color when the switch is on. Takes precedence over `variant`.                                                                                       |
| `wrapperDefaultBgColor?`        | `string`                         | -            | Track color when the switch is off. Defaults to the theme gray (iOS design: the iOS fill color).                                                          |
| `thumbIcon?`                    | `ThemedIconProp`                 | -            | Node (or `(theme) => node` function) rendered inside the thumb.                                                                                           |
| `thumbStyles?`                  | `ViewStyle`                      | -            | Styles of the thumb (the movable part).                                                                                                                   |
| `style?`                        | `ViewStyle`                      | -            | Styles of the switch track.                                                                                                                               |
| `sx?`                           | [Styles](/utils/base-styles)     | -            | Additional styles of the switch track using the base styles.                                                                                              |
| `toggleDuration?`               | `number`                         | `220`        | Duration in milliseconds of the thumb animation.                                                                                                          |
| `overrideRootToggleDuration?`   | `boolean`                        | `false`      | Use the component `toggleDuration` instead of the theme value.                                                                                            |
| `toggleWrapperBgDuration?`      | `number`                         | `200`        | Duration in milliseconds of the track color animation.                                                                                                    |
| `overrideRootToggleBgDuration?` | `boolean`                        | `false`      | Use the component `toggleDuration` for the track color animation instead of the theme value.                                                              |
| `containerTestID?`              | `string`                         | -            | `testID` of the track.                                                                                                                                    |
| `thumbTestID?`                  | `string`                         | -            | `testID` of the thumb.                                                                                                                                    |
| `design?`                       | `'material' \| 'ios'`            | `'material'` | Visual language of the switch. Takes precedence over the `ThemeProvider` `design`. See [Design: Material vs iOS](#design-material-vs-ios).                |

## Design: Material vs iOS

Every component can be rendered with one of two visual languages:

- `'material'` (default) - the Material look.
- `'ios'` - an Apple Human Interface Guidelines look that is rendered the same on iOS and Android.

Set the design for the whole app with `<ThemeProvider design="ios">`, or for a single component with its `design` prop. The component prop always wins over the `ThemeProvider` setting.

In the iOS design the `Switch` is the native iOS toggle:

- A pill shaped `51` x `31` track (`small`: `41` x `25`, `large`: `61` x `37`) with a `27` px white thumb (`22` and `32` px for `small` and `large`) that casts a soft iOS shadow instead of an Android elevation.
- The track is the iOS fill color when off and system green when on. `wrapperDefaultBgColor` and `wrapperActiveBgColor` still override them, and the theme colors apply as in the Material design.
- `type` and `variant` are ignored.
- `disabled` dims the switch to `0.4` opacity.

`thumbStyles`, `style`, `sx`, `thumbIcon` and the theme configuration are still applied on top of the iOS defaults.

## Theming

The `switchProps` key of the `ThemeProvider` `components` prop configures every `Switch`:

| Key                       | Description                                                                         |
| ------------------------- | ----------------------------------------------------------------------------------- |
| `style`, `thumbStyles`    | Default styles of the track and of the thumb.                                       |
| `wrapperDefaultBgColor`   | Default track color when off.                                                       |
| `wrapperActiveBgColor`    | Default track color when on.                                                        |
| `toggleDuration`          | Default thumb animation duration (use `overrideRootToggleDuration` to override it). |
| `toggleWrapperBgDuration` | Default track color animation duration.                                             |
| `colors`                  | Variant colors, e.g. `{ success: { color: '#2e7d32' } }`, used by `variant`.        |

```tsx
<ThemeProvider components={{ switchProps: { wrapperDefaultBgColor: '#ddd', colors: { primary: { color: '#6200ee' } } } }}>
  <App />
</ThemeProvider>
```

## Examples

### Variants, sizes and types

```tsx
<Switch isActive={on} onToggle={toggle} variant="success" />
<Switch isActive={on} onToggle={toggle} variant="error" size="large" />
<Switch isActive={on} onToggle={toggle} type="android" size="small" />
```

### Custom colors and thumb icon

```tsx
<Switch
  isActive={on}
  onToggle={toggle}
  wrapperActiveBgColor="#6200ee"
  wrapperDefaultBgColor="#ccc"
  thumbIcon={<CheckIcon />}
  thumbStyles={{ backgroundColor: '#fafafa' }}
/>
```

### iOS design in a settings row

```tsx
import { Switch, Text, ThemeProvider } from 'react-native-material-elements';

export const App = () => (
  <ThemeProvider design="ios">
    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
      <Text variation="body1">Airplane Mode</Text>
      <Switch isActive={airplane} onToggle={() => setAirplane(prev => !prev)} />
    </View>
    {/* The component prop wins over the ThemeProvider */}
    <Switch design="material" isActive={airplane} onToggle={() => setAirplane(prev => !prev)} />
  </ThemeProvider>
);
```
