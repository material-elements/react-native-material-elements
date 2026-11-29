# Card

The `Card` component is a surface that groups related content and actions, such as a title, an image, a description and a button. It comes with the sub-components `CardHeader`, `CardContent`, `CardMedia` and `CardAction` to compose the common card layouts.

## Import

```tsx
import { Card, CardHeader, CardContent, CardMedia, CardAction } from 'react-native-material-elements';
```

## Usage

```tsx
import React from 'react';
import { Card, CardContent, CardHeader, Text } from 'react-native-material-elements';

export const Example: React.FC = () => {
  return (
    <Card>
      <CardHeader>
        <Text variation="h3">Shrimp and Chorizo Paella</Text>
      </CardHeader>
      <CardContent>
        <Text variation="h5">
          This impressive paella is a perfect party dish and a fun meal to cook together with your guests.
        </Text>
      </CardContent>
    </Card>
  );
};
```

## Props

### Card

`Card` renders a `View`, so it accepts every React Native `View` prop (`testID`, `onLayout`, ...) and a `ref` to the underlying `View`. It also accepts flat style props such as `flex` or `alignItems` directly on the component.

| Property    | Type                         | Default                                   | Description                                                                                                                       |
| ----------- | ---------------------------- | ----------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `variation` | `'outlined'`                 | `undefined`                               | Variation of the card. `outlined` adds a border. Without a variation the card has no default visual style in the material design. |
| `sx`        | [Styles](/utils/base-styles) | `undefined`                               | Additional styles for the card using the `BaseStyles` type.                                                                       |
| `style`     | `StyleProp<ViewStyle>`       | `undefined`                               | Custom styles for the card. Applied after the design defaults, the `cardProps` theme style and the flat style props.              |
| `design`    | `'material' \| 'ios'`        | ThemeProvider `design`, else `'material'` | Visual language of the card. See [Design: Material vs iOS](#design-material-vs-ios).                                              |
| `children`  | `ReactNode`                  | `undefined`                               | Content of the card.                                                                                                              |

### CardHeader

Renders a `View` and accepts every `View` prop and flat style props.

| Property   | Type                         | Default                                   | Description                                                                            |
| ---------- | ---------------------------- | ----------------------------------------- | -------------------------------------------------------------------------------------- |
| `sx`       | [Styles](/utils/base-styles) | `undefined`                               | Additional styles for the header.                                                      |
| `style`    | `StyleProp<ViewStyle>`       | `undefined`                               | Custom styles for the header.                                                          |
| `design`   | `'material' \| 'ios'`        | ThemeProvider `design`, else `'material'` | Visual language of the header. See [Design: Material vs iOS](#design-material-vs-ios). |
| `children` | `ReactNode`                  | `undefined`                               | Content of the header, usually an avatar and some text.                                |

### CardContent

`CardContent` has the same props as `CardHeader`. By default it adds a padding of `10` in the material design.

### CardMedia

`CardMedia` renders an [Image](/components/image) and accepts all of its props (`source`, `size`, `width`, `height`, `variation`, `sx`, `expandToFill`, `design`, ...).

### CardAction

`CardAction` renders a pressable `BaseButton` (the building block of [Button](/components/button)) and accepts a `ref` and all of its props.

| Property                 | Type                         | Default                                   | Description                                                                            |
| ------------------------ | ---------------------------- | ----------------------------------------- | -------------------------------------------------------------------------------------- |
| `onPress`                | `(event) => void`            | `undefined`                               | Called when the action is pressed. All `TouchableWithoutFeedback` props are accepted.  |
| `disabled`               | `boolean`                    | `undefined`                               | Disables the action.                                                                   |
| `sx`                     | [Styles](/utils/base-styles) | `undefined`                               | Additional styles for the button container.                                            |
| `style`                  | `StyleProp<ViewStyle>`       | `undefined`                               | Styles of the pressable content wrapper.                                               |
| `buttonContainerStyle`   | `StyleProp<ViewStyle>`       | `undefined`                               | Styles of the button container.                                                        |
| `fullWidth`              | `boolean`                    | `undefined`                               | Makes the action take the full available width.                                        |
| `disableRipple`          | `boolean`                    | `undefined`                               | Disables the ripple effect.                                                            |
| `rippleProps`            | `RippleProps`                | `undefined`                               | Props for the ripple effect.                                                           |
| `rippleEdge`             | `RipplePosition`             | `undefined`                               | Position the ripple starts from.                                                       |
| `disableScaleAnimation`  | `boolean`                    | `false`                                   | Disables the scale animation on press.                                                 |
| `scaleAnimationValue`    | `number`                     | `0.99`                                    | Scale applied while pressed.                                                           |
| `scaleAnimationDuration` | `number`                     | `200`                                     | Duration of the press scale animation in milliseconds.                                 |
| `componentWrapperProps`  | `ViewProps`                  | `undefined`                               | Props for the view that wraps the children.                                            |
| `design`                 | `'material' \| 'ios'`        | ThemeProvider `design`, else `'material'` | Visual language of the action. See [Design: Material vs iOS](#design-material-vs-ios). |

## Design: Material vs iOS

Every component has a `design` prop that accepts `'material'` (default) or `'ios'`. The design can be set for the whole app with the `design` prop of the [ThemeProvider](/components/theme-provider), and the component's own `design` prop always wins over the ThemeProvider. See [iOS design](/ios-design) for the full overview.

In the `ios` design, on every platform (including Android):

- **Card** is a rounded surface (`borderRadius` 14) filled with the iOS elevated background color (white in light mode, `#1C1C1E` in dark mode) with a soft iOS shadow. The Android `elevation` is reset to `0` so no Material drop shadow is drawn.
- **`variation="outlined"`** renders a hairline border with the iOS separator color and no shadow instead of the Material border (`0.5` width, radius `5`).
- **CardHeader** gets a padding of `16` (`8` at the bottom) and **CardContent** gets a padding of `16` instead of `10`.
- **CardAction** has no ripple and no scale animation. It fades to `0.3` opacity while pressed, has a minimum height of `44`, a horizontal padding of `12` and a `10` corner radius.
- **CardMedia** renders an iOS [Image](/components/image), which rounds the corners with a radius of `10` unless a `variation` is set.
- Your `sx`, `style`, the `cardProps` theme style and flat style props are still applied on top of the iOS defaults, for example `<Card design="ios" sx={{ bg: 'red' }} />` has a red background.

## Theming

Use the `cardProps` and `cardHeaderProps` keys of the ThemeProvider `components` prop to style every `Card` and `CardHeader`. Both accept a `style`.

```tsx
<ThemeProvider
  components={{
    cardProps: { style: { backgroundColor: '#fff', padding: 8 } },
    cardHeaderProps: { style: { paddingVertical: 12 } },
  }}>
  <App />
</ThemeProvider>
```

## Examples

### Card with media and actions

```tsx
import React from 'react';
import { Avatar, Box, Card, CardAction, CardContent, CardHeader, CardMedia, Text } from 'react-native-material-elements';

export const MediaCard: React.FC = () => {
  return (
    <Card sx={{ maxW: 350, overflow: 'hidden', r: 10 }}>
      <CardHeader sx={{ p: 10, d: 'flex', items: 'center', fDirection: 'row', gap: 10 }}>
        <Avatar source={{ uri: 'your-image-source' }} size={40} variation="rounded" />
        <Box>
          <Text>Shrimp and Chorizo Paella</Text>
          <Text variation="h5">September 14, 2016</Text>
        </Box>
      </CardHeader>
      <CardMedia source={{ uri: 'your-image-source' }} sx={{ w: '100%' }} height={200} />
      <CardContent>
        <Text variation="h5">Add 1 cup of frozen peas along with the mussels, if you like.</Text>
      </CardContent>
      <CardAction onPress={() => console.log('share')}>
        <Text>Share</Text>
      </CardAction>
    </Card>
  );
};
```

### Outlined card

```tsx
<Card variation="outlined" sx={{ p: 10 }}>
  <Text>Outlined card</Text>
</Card>
```

### iOS card

```tsx
<Card design="ios" sx={{ m: 16 }}>
  <CardHeader>
    <Text variation="h3">Today</Text>
  </CardHeader>
  <CardContent>
    <Text variation="h5">A rounded surface with a soft shadow.</Text>
  </CardContent>
  <CardAction onPress={() => console.log('open')}>
    <Text>Open</Text>
  </CardAction>
</Card>
```

### iOS design for the whole app

```tsx
import { Card, CardContent, Text, ThemeProvider } from 'react-native-material-elements';

export const App = () => (
  <ThemeProvider design="ios">
    <Card>
      <CardContent>
        <Text>iOS card</Text>
      </CardContent>
    </Card>
    <Card design="material">
      <CardContent>
        <Text>This card keeps the material design</Text>
      </CardContent>
    </Card>
  </ThemeProvider>
);
```
