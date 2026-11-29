# Box

The `Box` component is a versatile container element that allows for easy layout and styling in React Native applications.

![Box component](https://docs-assets.developer.apple.com/published/5bb27442fab3a3bddc6f5949f1f343d9/components-box-intro~dark@2x.png)

## Best practices

**Prefer keeping a box relatively small in comparison with its containing view**. As a box’s size gets close to the size of the containing window or screen, it becomes less effective at communicating the separation of grouped content, and it can crowd other content.

**Consider using padding and alignment to communicate additional grouping within a box**. A box’s border is a distinct visual element — adding nested boxes to define subgroups can make your interface feel busy and constrained.

## Props

| Property       | Type                         | Description                                                                                   |
| -------------- | ---------------------------- | --------------------------------------------------------------------------------------------- |
| `sx`           | [Styles](/utils/base-styles) | Object containing style properties for the Box (uses BaseStyles from styleTypes)              |
| `children`     | ReactNode                    | React node(s) to be rendered inside the Box.                                                  |
| `style`        | `StyleProp<ViewStyle>`       | Custom styles for the Box, applied after `sx`.                                                |
| `animatedView` | `boolean`                    | Renders an `Animated.View` instead of a `View` (default `false`).                             |
| `design`       | `'material' \| 'ios'`        | Accepted for API consistency, see [Design](#design-material-vs-ios). It has no visual effect. |

## Examples

```tsx
<Box sx={{ f: 1, d: 'flex', items: 'center', content: 'center' }}>
  <Box
    sx={{
      w: 50,
      h: 50,
      bg: 'white',
      r: 10,
      sColor: 'red',
      sOffset: { width: 0, height: 1 },
      sOpacity: 0.8,
      sRadius: 1,
    }}
  />
</Box>
```

## Design: Material vs iOS

Every component has a `design` prop that accepts `'material'` (default) or `'ios'`, set per component or for the whole app with the `design` prop of the [ThemeProvider](/components/theme-provider). See [iOS design](/ios-design) for the full overview.

`Box` is a purely structural component: it does not set any colors, shapes or shadows, so it looks the same in both designs. The `design` prop is accepted (and not forwarded to the native view) so it can be spread uniformly across components. Style a `Box` for iOS with `sx` / `style` and the iOS tokens (`useIOSColors`, `iosRadius`, `getIOSShadow`).

## Container

`Container` centers its content in a full width wrapper and optionally limits the width. It renders two nested `View`s: a wrapper (`testID` + `_outer` when a `testID` is passed) and the content container that receives the remaining props.

```tsx
import { Container, Text } from 'react-native-material-elements';

<Container maxWidth="md">
  <Text>Centered content</Text>
</Container>;
```

| Property          | Type                                   | Default                                   | Description                                                                                                                          |
| ----------------- | -------------------------------------- | ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `maxWidth`        | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `undefined`                               | Width of the container as a percentage of the parent: `40%`, `50%`, `70%`, `80%` and `90%`. Without it the container is `100%` wide. |
| `disableGutters`  | `boolean`                              | `undefined`                               | Removes the default padding (`10`) of the container.                                                                                 |
| `flex`            | `number`                               | `undefined`                               | `flex` value applied to the wrapper and to the container.                                                                            |
| `containerStyles` | `ViewStyle`                            | `undefined`                               | Styles of the outer wrapper.                                                                                                         |
| `sx`              | [Styles](/utils/base-styles)           | `undefined`                               | Additional styles of the content container.                                                                                          |
| `style`           | `StyleProp<ViewStyle>`                 | `undefined`                               | Custom styles of the content container.                                                                                              |
| `design`          | `'material' \| 'ios'`                  | ThemeProvider `design`, else `'material'` | Accepted for API consistency. No visual effect, same as `Box`.                                                                       |

`Container` also accepts every `View` prop and flat style props.
