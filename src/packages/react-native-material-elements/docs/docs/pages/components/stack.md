# Stack

The `Stack` component lays out its children in a single column or row with a fixed spacing between them. Use it instead of adding margins to every child.

## Import

```tsx
import { Stack } from 'react-native-material-elements';
```

## Usage

```tsx
import React from 'react';
import { Stack, Text } from 'react-native-material-elements';

export const Example: React.FC = () => {
  return (
    <Stack spacing={8}>
      <Text>First</Text>
      <Text>Second</Text>
      <Text>Third</Text>
    </Stack>
  );
};
```

## Props

`Stack` is built on [Box](/components/box), so it accepts every `Box` prop except `animatedView` (`sx`, `style`, `View` props, flat style props) and a `ref` to the underlying `View`. Each child is wrapped in its own `View`.

| Property    | Type                         | Default                                   | Description                                                                                               |
| ----------- | ---------------------------- | ----------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| `spacing`   | `number`                     | `0`                                       | Space between the children, in pixels. Applied as a top margin in a column and as a left margin in a row. |
| `direction` | `'row' \| 'column'`          | `'column'`                                | Layout direction. In a `row` every child takes an equal share of the width (`flex: 1`).                   |
| `stackKey`  | `string`                     | `'stack-key'`                             | Key used for the stack and its children, useful to force a re-mount.                                      |
| `sx`        | [Styles](/utils/base-styles) | `undefined`                               | Additional styles using the `BaseStyles` type.                                                            |
| `style`     | `StyleProp<ViewStyle>`       | `undefined`                               | Custom styles of the stack. The stack is `100%` wide by default.                                          |
| `design`    | `'material' \| 'ios'`        | ThemeProvider `design`, else `'material'` | Accepted for API consistency. See [Design: Material vs iOS](#design-material-vs-ios).                     |
| `children`  | `ReactNode`                  | `undefined`                               | The elements to stack.                                                                                    |

## Design: Material vs iOS

Every component has a `design` prop that accepts `'material'` (default) or `'ios'`. The design can be set for the whole app with the `design` prop of the [ThemeProvider](/components/theme-provider), and the component's own `design` prop always wins over the ThemeProvider. See [iOS design](/ios-design) for the full overview.

`Stack` is a purely structural layout component, so it looks and behaves the same in both designs. The `design` prop is accepted so it can be spread uniformly across components and is not forwarded to the native view. The children follow their own design.

## Examples

### Vertical stack of buttons

```tsx
<Stack spacing={12}>
  <Button onPress={() => console.log('save')}>
    <Text>Save</Text>
  </Button>
  <Button variation="outlined" onPress={() => console.log('cancel')}>
    <Text>Cancel</Text>
  </Button>
</Stack>
```

### Horizontal stack

```tsx
<Stack direction="row" spacing={8}>
  <Avatar source={{ uri: 'your-image-source' }} size={40} variation="rounded" />
  <Text>Alex</Text>
</Stack>
```

### iOS stack

```tsx
<ThemeProvider design="ios">
  <Stack spacing={16}>
    <Card>
      <CardContent>
        <Text>Rounded iOS card</Text>
      </CardContent>
    </Card>
    <Button onPress={() => {}}>
      <Text>Continue</Text>
    </Button>
  </Stack>
</ThemeProvider>
```
