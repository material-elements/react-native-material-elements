# Fab

The `Fab` (floating action button) represents the primary action of a screen. It is a circular icon button, or an extended button with an icon and a label, that floats over the content in a corner of its parent.

## Import

```tsx
import { Fab } from 'react-native-material-elements';
```

## Usage

The `Fab` positions itself absolutely inside its parent, so place it in a container that fills the screen (for example a `View` with `flex: 1`).

```tsx
import React from 'react';
import { Text, View } from 'react-native';
import { Fab } from 'react-native-material-elements';

export const Example = () => (
  <View style={{ flex: 1 }}>
    <Text>Notes</Text>
    <Fab
      icon={<Text style={{ color: '#fff', fontSize: 24 }}>+</Text>}
      accessibilityLabel="New note"
      onPress={() => console.log('create')}
    />
  </View>
);
```

## Props

`Fab` accepts the props of React Native's `TouchableWithoutFeedback` (for example `onLongPress` or `testID`) and the `scaleAnimation*` props of the [Button](/components/button) base. The `ref` points to the view that positions the button.

| Property                 | Type                                                        | Default         | Description                                                                                                                                |
| ------------------------ | ----------------------------------------------------------- | --------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `icon?`                  | `ReactNode \| ({ color }) => ReactNode`                     | -               | Icon of the button. A function receives the content color of the button so the icon can be tinted.                                         |
| `label?`                 | `string`                                                    | -               | Label of the button. Providing it renders the extended button (icon and label). It is also the default accessibility label.                |
| `size?`                  | `'small' \| 'medium' \| 'large'`                            | `'medium'`      | Size of the button.                                                                                                                        |
| `color?`                 | `VariantTypes`                                              | `'primary'`     | Theme color of the button: `primary`, `secondary`, `success`, `error`, `info`, `warning`, `gray` or `lightGray`.                           |
| `backgroundColor?`       | `ColorValue`                                                | -               | Background color of the button. Takes precedence over `color`.                                                                             |
| `contentColor?`          | `string`                                                    | -               | Color of the label, also passed to the `icon` function. Defaults to a color that contrasts with the background.                            |
| `position?`              | `'bottomRight' \| 'bottomLeft' \| 'bottomCenter' \| 'none'` | `'bottomRight'` | Where the button floats inside its parent. `none` renders it in the normal layout flow.                                                    |
| `offset?`                | `number`                                                    | `16`            | Distance in dp between the button and the edges of its parent when it is positioned.                                                       |
| `disabled?`              | `boolean`                                                   | `false`         | Disables the button: it is dimmed, loses its shadow and ignores presses.                                                                   |
| `onPress?`               | `(event: GestureResponderEvent) => void`                    | -               | Called when the button is pressed.                                                                                                         |
| `style?`                 | `StyleProp<ViewStyle>`                                      | -               | Styles of the element positioning the button. Use it to move the button, for example `{ bottom: 80 }`.                                     |
| `sx?`                    | [Styles](/utils/base-styles)                                | -               | Additional styles of the positioning element using the base styles.                                                                        |
| `buttonStyle?`           | `StyleProp<ViewStyle>`                                      | -               | Styles of the pressable surface of the button.                                                                                             |
| `labelStyle?`            | `StyleProp<TextStyle>`                                      | -               | Styles of the label.                                                                                                                       |
| `scaleAnimationValue?`   | `number`                                                    | `0.99`          | Scale reached while pressing in Material design.                                                                                           |
| `disableScaleAnimation?` | `boolean`                                                   | `false`         | Disables the press scale animation of the Material design.                                                                                 |
| `testID?`                | `string`                                                    | `'fab'`         | `testID` of the pressable button. The positioning element uses `<testID>-container` and the shape behind the button `<testID>-surface`.    |
| `accessibilityLabel?`    | `string`                                                    | `label`         | Accessibility label. Provide it for an icon only button.                                                                                   |
| `design?`                | `'material' \| 'ios'`                                       | `'material'`    | Visual language of the button. Takes precedence over the `ThemeProvider` `design`. See [Design: Material vs iOS](#design-material-vs-ios). |

## Design: Material vs iOS

Every component can be rendered with one of two visual languages:

- `'material'` (default) - the Material look.
- `'ios'` - an Apple Human Interface Guidelines look that is rendered the same on iOS and Android.

Set the design for the whole app with `<ThemeProvider design="ios">`, or for a single component with its `design` prop. The component prop always wins over the `ThemeProvider` setting.

| Aspect         | Material                                                                               | iOS                                                                         |
| -------------- | -------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| Shape          | Rounded square: `small` `40` (radius `12`), `medium` `56` (`16`), `large` `96` (`28`). | Circle: `small` `44`, `medium` `56`, `large` `72`.                          |
| Extended       | `40` / `56` / `72` tall rounded rectangle.                                             | `36` / `50` / `60` tall pill.                                               |
| Color          | Theme color of the `color` variant.                                                    | iOS system color of the variant (`primary` and `secondary` are systemBlue). |
| Elevation      | Elevated (`elevation: 6`), no elevation when disabled.                                 | Soft iOS shadow instead of an Android elevation.                            |
| Press feedback | Ripple and a scale animation from the base button.                                     | Opacity fade to `0.3`, no ripple.                                           |
| Label          | `500` weight.                                                                          | `600` weight with the system font.                                          |
| Disabled       | `0.38` opacity.                                                                        | `0.4` opacity.                                                              |

## Examples

### Extended button

```tsx
<Fab icon={<PlusIcon />} label="Compose" position="bottomRight" onPress={compose} />
```

### Positions, sizes and colors

```tsx
<Fab icon={<ShareIcon />} size="small" color="secondary" position="bottomLeft" accessibilityLabel="Share" />
<Fab icon={<PlusIcon />} size="large" color="success" position="bottomCenter" offset={32} accessibilityLabel="Add" />
```

### Tinted icon and a custom spot above a tab bar

```tsx
<Fab
  icon={({ color }) => <Icon name="camera" size={24} color={color} />}
  accessibilityLabel="Take a photo"
  style={{ bottom: 80 }}
  onPress={takePhoto}
/>
```

### iOS design

```tsx
import { Fab, ThemeProvider } from 'react-native-material-elements';

export const App = () => (
  <ThemeProvider design="ios">
    <Screen />
    {/* The component prop wins over the ThemeProvider */}
    <Fab design="material" icon={<PlusIcon />} accessibilityLabel="Add" />
  </ThemeProvider>
);
```

## Notes

- Without a `label` the button is icon only: set `accessibilityLabel` so screen readers can announce it.
- `position="bottomCenter"` stretches the positioning element over the width of the parent (it does not intercept touches outside the button) and centers the button.
- When the `Fab` is used with `position="none"` it behaves like a regular element and is sized by its content.
- The default `bottom` offset does not account for safe areas or tab bars: increase `offset` or set `style={{ bottom }}`.
