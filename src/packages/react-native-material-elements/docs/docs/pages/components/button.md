# Button

The `Button` component provides an interactive element that users can tap to trigger an action in your React Native application.

![Button Component](https://docs-assets.developer.apple.com/published/aff6e888243b2f283363a44a8b71513c/components-buttons-intro~dark@2x.png)

Versatile and highly customizable, buttons give people simple, familiar ways to do tasks in your app. In general, a button combines three attributes to clearly communicate its function:

- **Style**. A visual style based on size, color, and shape.
- **Content**. The symbol (or interface icon), text label, or both that a button displays to convey its purpose.
- **Role**. A system-defined role that identifies a button’s semantic meaning and can affect its appearance.

## Best practices

When buttons are instantly recognizable and easy to understand, an app tends to feel intuitive and well designed.

Make buttons easy for people to use. It’s essential to include enough space around a button so that people can visually distinguish it from surrounding components and content. Giving a button enough space is also critical for helping people select or activate it, regardless of the method of input they use. As a general rule, a button needs a hit region of at least 44x44 pt — in visionOS, 60x60 pt — to ensure that people can select it easily, whether they use a fingertip, a pointer, their eyes, or a remote.

Ensure that each button clearly communicates its purpose. A button always includes a text label or a symbol (or interface icon) — and sometimes a combination of both — to help people predict what it does.

![Button Component](https://docs-assets.developer.apple.com/published/238e255a125e6800e8c70e0f2f20e9d9/button-activity-indicator-hidden~dark@2x.png)

## Props

| Property                   | Type                                       | Description                                                                                                                                              |
| -------------------------- | ------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `disabled`                 | `boolean`                                  | Determines whether the button is disabled. When `true`, the button becomes non-interactive.                                                              |
| `children`                 | `ReactNode`                                | The content to be displayed inside the button, such as text, icons, or other components.                                                                 |
| `disableRipple`            | `boolean`                                  | Determines whether the ripple effect is disabled. If `true`, the button will not display a ripple effect on press.                                       |
| `rippleProps`              | `RippleProps`                              | Props for configuring the ripple effect, such as ripple color, duration, and radius.                                                                     |
| `rippleEdge`               | `RipplePosition`                           | Determines the position of the ripple effect relative to the button. Options include `center`, `topLeft`, `topRight`, `bottomLeft`, and `bottomRight`.   |
| `sx`                       | [Styles](/utils/base-styles)               | Additional styles for the button container using the BaseStyles type from styleTypes.                                                                    |
| `variation`                | `ButtonVariations`                         | Specifies the visual style variation of the button. Can be `contained`, `outlined`, or `text`.                                                           |
| `fullWidth`                | `boolean`                                  | Specifies whether the button should take up the full width available.                                                                                    |
| `disableElevation`         | `boolean`                                  | Specifies whether to disable elevation for the button. Elevation adds a shadow effect to the button.                                                     |
| `buttonColor`              | `ButtonColorTypes`                         | Specifies the color variation of the button. Can be `primary`, `secondary`, `success`, `error`, `info`, or `warning`.                                    |
| `square`                   | `boolean`                                  | props for flexible shape styling.                                                                                                                        |
| `label`                    | `string`                                   | Button label. Ignored when `children` are passed.                                                                                                        |
| `labelStyles`              | `TextStyle`                                | Custom styles for the label.                                                                                                                             |
| `labelColor`               | `ColorValue`                               | Color of the label.                                                                                                                                      |
| `backgroundColor`          | `ColorValue`                               | Background color of the `contained` button.                                                                                                              |
| `size`                     | `'small' \| 'medium' \| 'large'`           | Size of the button, defaults to `medium`.                                                                                                                |
| `sizeConfig`               | `ButtonSizeConfig`                         | Overrides the `height` and `fontSize` of each size.                                                                                                      |
| `loading`                  | `boolean`                                  | Shows a spinner in place of the start icon and disables the button.                                                                                      |
| `startIcon`                | `ReactNode \| (theme: Theme) => ReactNode` | Icon rendered before the label.                                                                                                                          |
| `endIcon`                  | `ReactNode \| (theme: Theme) => ReactNode` | Icon rendered after the label.                                                                                                                           |
| `overrideRootSquareConfig` | `boolean`                                  | Use the `square` prop instead of the `square` from the `buttonProps` theme config.                                                                       |
| `disableScaleAnimation`    | `boolean`                                  | Disables the scale animation on press (Material only).                                                                                                   |
| `scaleAnimationValue`      | `number`                                   | Scale the button animates to on press, defaults to `0.99` (Material only).                                                                               |
| `buttonContainerStyle`     | `StyleProp<ViewStyle>`                     | Styles for the container that wraps the button.                                                                                                          |
| `design`                   | `'material' \| 'ios'`                      | Visual design of the button. Defaults to the `design` of the `ThemeProvider`, then `'material'`. See [Design: Material vs iOS](#design-material-vs-ios). |

## Design: Material vs iOS

Every component can be rendered with the Material look (default) or with the Apple HIG look on every platform, including Android. The design is resolved in this order:

1. the `design` prop of the component (`'material'` or `'ios'`),
2. the `design` prop of the `ThemeProvider`,
3. `'material'`.

Because the component prop wins, you can set `<ThemeProvider design="ios">` once and still opt individual buttons back to `design="material"`.

In the iOS design `Button` behaves like a native iOS button:

- **Variations map to the iOS button styles.** `contained` is a _filled_ button (system tint background, white label), `outlined` is a _tinted_ button (the tint color at 15% opacity as background, tint label, no border) and `text` is a _plain_ button (transparent, tint label).
- **System colors.** `buttonColor` maps to the iOS system colors (`primary` and `secondary` → systemBlue, `success` → systemGreen, `error` → systemRed, `warning` → systemOrange, `info` → systemTeal, `gray` → systemGray, `lightGray` → systemGray5 with a primary label). The colors follow light and dark mode.
- **Shape and size.** `small`, `medium` and `large` are 32, 44 and 50 pt high (`sizeConfig` heights still win). Corners are 14 pt, `small` buttons are capsules and `square` gives a 0 radius. Buttons without icons get 16 pt horizontal label padding.
- **Typography.** The label uses the system font at 15 pt (`small`) or 17 pt, with a semibold weight (regular for plain buttons). `sizeConfig` font sizes still win.
- **Press feedback.** There is no Material ripple and no scale animation, the button fades to 30% opacity while it is pressed. A disabled button is shown at 40% opacity.
- **Ignored props.** `disableRipple`, `rippleProps`, `rippleEdge`, `disableScaleAnimation`, `scaleAnimationValue` and `scaleAnimationDuration` have no effect. `backgroundColor` still only applies to the `contained` variation.

Your own `style`, `labelStyles`, `labelColor`, `sx` and the `buttonProps` theme config are applied on top of the iOS defaults.

```tsx
<ThemeProvider design="ios">
  <Button label="Filled" />
  <Button label="Tinted" variation="outlined" />
  <Button label="Plain" variation="text" />
  <Button label="Material again" design="material" />
</ThemeProvider>
```

## Examples

```tsx
<Button onPress={() => console.log('pressed')}>
  <Text>Click here</Text>
</Button>
```

## Theming

`Button` reads the `buttonProps` key of the `ThemeProvider` `components` config (`disableRipple`, `labelStyles`, `square`, `labelColor`, `disableScaleAnimation`, `scaleAnimationValue`, `rippleEdge`, `buttonContainerStyle`, `rippleProps`, `style`, `sizeConfig`, plus `contained`, `outlined` and `text` entries with their own `style` and `labelStyles`). `IconButton` reads `iconButtonProps` (`variation`, `disableRipple`, `rippleProps`, `rippleEdge`, `style`, plus `roundedIconButton` and `squareIconButton` entries with a `style`).

## IconButton

`IconButton` is a circular (or square) pressable that hosts an icon. It is built on top of `BaseButton`, so it shares the press handling and the ripple.

```tsx
import { IconButton, Text } from 'react-native-material-elements';

<IconButton icon={<Text>♥</Text>} onPress={() => console.log('liked')} />;
```

| Property                          | Type                                        | Default             | Description                                                                                                          |
| --------------------------------- | ------------------------------------------- | ------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `icon`                            | `ReactNode \| (theme: Theme) => ReactNode`  | -                   | The icon to render. When it is not passed `children` are rendered instead.                                           |
| `variation`                       | `'roundedIconButton' \| 'squareIconButton'` | `roundedIconButton` | Shape of the button: a circle or a square with rounded corners.                                                      |
| `overrideRootVariation`           | `boolean`                                   | `false`             | Use the `variation` prop instead of the `variation` from the `iconButtonProps` theme config.                         |
| `disableRipple`                   | `boolean`                                   | `false`             | Disables the ripple effect.                                                                                          |
| `overrideRootDisableRippleEffect` | `boolean`                                   | `false`             | Use the `disableRipple` prop instead of the theme config value.                                                      |
| `rippleEdge`                      | `RipplePosition`                            | `center`            | Position the ripple starts from.                                                                                     |
| `overrideRootRippleEdge`          | `boolean`                                   | `false`             | Use the `rippleEdge` prop instead of the theme config value.                                                         |
| `rippleProps`                     | `RippleProps`                               | -                   | Props to configure the ripple effect.                                                                                |
| `design`                          | `'material' \| 'ios'`                       | ThemeProvider       | Visual design of the button.                                                                                         |
| `disabled`, `style`, `onPress`, … | -                                           | -                   | All the `BaseButton` props (see below) and the flat style props from [Styles](/utils/base-styles) are also accepted. |

In the iOS design the ripple and scale animation are skipped, the icon button fades to 30% opacity while pressed, a disabled button is shown at 40% opacity, `roundedIconButton` stays circular and `squareIconButton` gets a 10 pt radius.

## BaseButton

`BaseButton` is the low level pressable used by `Button`, `IconButton`, `Chip`, `Pagination` and the segmented control. It wraps `TouchableWithoutFeedback` and adds the ripple and scale animation. It accepts every `TouchableWithoutFeedback` prop plus:

| Property                 | Type                         | Default       | Description                                                                           |
| ------------------------ | ---------------------------- | ------------- | ------------------------------------------------------------------------------------- |
| `sx`                     | [Styles](/utils/base-styles) | -             | Styles applied to the container `Box`.                                                |
| `style`                  | `StyleProp<ViewStyle>`       | -             | Styles applied to the pressable surface.                                              |
| `buttonContainerStyle`   | `StyleProp<ViewStyle>`       | -             | Styles applied to the container that wraps the pressable.                             |
| `disableRipple`          | `boolean`                    | `false`       | Disables the ripple effect.                                                           |
| `rippleProps`            | `RippleProps`                | -             | Props to configure the ripple effect.                                                 |
| `rippleEdge`             | `RipplePosition`             | -             | Start the ripple from `center`, `topLeft`, `topRight`, `bottomLeft` or `bottomRight`. |
| `disableScaleAnimation`  | `boolean`                    | `false`       | Disables the scale animation on press.                                                |
| `scaleAnimationValue`    | `number`                     | `0.99`        | Scale the button animates to on press.                                                |
| `scaleAnimationDuration` | `number`                     | `200`         | Duration of the scale animation in milliseconds.                                      |
| `componentWrapperProps`  | `ViewProps`                  | -             | Props passed to the animated view that wraps the children.                            |
| `fullWidth`              | `boolean`                    | `false`       | Take the full width of the parent.                                                    |
| `design`                 | `'material' \| 'ios'`        | ThemeProvider | `ios` replaces the ripple and scale animation with a 30% opacity press feedback.      |
