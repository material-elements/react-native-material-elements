# Text

The `Text` component is used to display text content with various typographic styles and options. This page also documents `FormHelperText`.

![Text component](https://docs-assets.developer.apple.com/published/96bbd9cca40c156991117a5222d7c5a1/components-label-intro~dark@2x.png)

Labels display text throughout the interface, in buttons, menu items, and views, helping people understand the current context and what they can do next.

The term label refers to uneditable text that can appear in various places. For example:

- Within a button, a label generally conveys what the button does, such as Edit, Cancel, or Send.
- Within many lists, a label can describe each item, often accompanied by a symbol or an image.
- Within a view, a label might provide additional context by introducing a control or describing a common action or task that people can perform in the view.

## Best practices

Use a label to display a small amount of text that people don’t need to edit. If you need to let people edit a small amount of text, use a text field. If you need to display a large amount of text, and optionally let people edit it, use a **text view**.

Prefer system fonts. A label can display plain or styled text, and it supports Dynamic Type (where available) by default. If you adjust the style of a label or use custom fonts, make sure the text remains legible.

Use system-provided label colors to communicate relative importance. The system defines four label colors that vary in appearance to help you give text different levels of visual importance. For additional guidance, see **Color**.

## Import

```tsx
import { Text, FormHelperText } from 'react-native-material-elements';
```

## Usage

```tsx
import { Text } from 'react-native-material-elements';

export const Example = () => <Text variation="body1">Lorem ipsum dolor sit</Text>;
```

## Props

`Text` accepts every prop of React Native's `Text` (the `ref` points to the underlying `Animated.Text`) and any flat style prop such as `marginTop` or `fontSize`, which is merged into the text style.

| Property                          | Type                                                                                                       | Default      | Description                                                                                                                                          |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------- | ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `children`                        | `ReactNode`                                                                                                | -            | The content to be displayed within the text component.                                                                                               |
| `variation?`                      | `'body1' \| 'body2' \| 'caption' \| 'h1' \| 'h2' \| 'h3' \| 'h4' \| 'h5' \| 'h6'`                          | -            | Typographic variation. Without it only the color is set, so the text keeps the React Native default size.                                            |
| `color?`                          | `ColorValue`                                                                                               | -            | Color of the text.                                                                                                                                   |
| `mode?`                           | `'light' \| 'dark'`                                                                                        | -            | `light` renders white text and `dark` renders black text. Without it the Material design follows the system color scheme.                            |
| `sx?`                             | [Styles](/utils/base-styles) & text styles (`color`, `family`, `size`, `style`, `weight`, `lSpacing`, ...) | -            | Custom styles applied on top of the generated ones.                                                                                                  |
| `style?`                          | `StyleProp<TextStyle>`                                                                                     | -            | Text styles applied last.                                                                                                                            |
| `gutterBottom?`                   | `boolean`                                                                                                  | `false`      | Adds a bottom margin.                                                                                                                                |
| `gutterBottomSpace?`              | `number`                                                                                                   | `10`         | Size of the bottom margin used by `gutterBottom`. Falls back to the theme value.                                                                     |
| `overrideRootGutterBottomConfig?` | `boolean`                                                                                                  | `false`      | Use the component `gutterBottomSpace` instead of the theme value.                                                                                    |
| `maxLength?`                      | `number`                                                                                                   | -            | Truncates a string child to this length and appends `...`. Falls back to the theme value. `children` must be a string, otherwise an error is thrown. |
| `error?`                          | `boolean`                                                                                                  | -            | Error state: red text.                                                                                                                               |
| `errorColor?`                     | `ColorValue`                                                                                               | -            | Color of the error state. Falls back to the theme, then to red.                                                                                      |
| `isActive?`                       | `boolean`                                                                                                  | -            | Active state: colored text.                                                                                                                          |
| `activeColor?`                    | `ColorValue`                                                                                               | -            | Color of the active state. Falls back to the theme, then to the secondary color (iOS design: system blue).                                           |
| `disabled?`                       | `boolean`                                                                                                  | `false`      | Dims the text (opacity `0.3`, `0.4` in iOS design).                                                                                                  |
| `design?`                         | `'material' \| 'ios'`                                                                                      | `'material'` | Visual language of the text. Takes precedence over the `ThemeProvider` `design`. See [Design: Material vs iOS](#design-material-vs-ios).             |

### FormHelperText

`FormHelperText` renders helper or validation text below a form control. It accepts exactly the same props as `Text`.

## Design: Material vs iOS

Every component can be rendered with one of two visual languages:

- `'material'` (default) - the Material look.
- `'ios'` - an Apple Human Interface Guidelines look that is rendered the same on iOS and Android.

Set the design for the whole app with `<ThemeProvider design="ios">`, or for a single component with its `design` prop. The component prop always wins over the `ThemeProvider` setting.

In the iOS design `Text` follows the Apple type scale with the system font (San Francisco on iOS, the platform default font on Android) and no letter spacing:

| Variation | iOS style | Size | Weight   | Line height |
| --------- | --------- | ---- | -------- | ----------- |
| `h1`      | Title 1   | 28   | bold     | 34          |
| `h2`      | Title 2   | 22   | bold     | 28          |
| `h3`      | Title 3   | 20   | semibold | 25          |
| `h4`      | Headline  | 17   | semibold | 22          |
| `h5`      | Subhead   | 15   | regular  | 20          |
| `h6`      | Footnote  | 13   | regular  | 18          |
| `body1`   | Body      | 17   | regular  | 22          |
| `body2`   | Callout   | 16   | regular  | 21          |
| `caption` | Caption 1 | 12   | regular  | 16          |

Colors come from the iOS system colors and follow the light or dark mode of the `ThemeProvider`:

- Text uses the iOS label color (`caption` uses the secondary label color). `mode="light"` and `mode="dark"` still force white and black text.
- `error` uses system red, `isActive` uses system blue and `disabled` uses `0.4` opacity.

`color`, `errorColor`, `activeColor`, `style`, `sx`, `gutterBottom`, `maxLength` and the theme configuration (including the per variation `fontSize`) are still applied on top of the iOS defaults.

`FormHelperText` in the iOS design renders a footnote (13pt) in the secondary label color. Pass `variation` or `color` to change it.

## Theming

The `textProps` key of the `ThemeProvider` `components` prop configures every `Text`:

| Key                                                             | Description                                              |
| --------------------------------------------------------------- | -------------------------------------------------------- |
| `gutterBottomSpace`                                             | Default size of the bottom margin.                       |
| `maxLength`                                                     | Default maximum length of string children.               |
| `color`                                                         | Default text color.                                      |
| `errorColor`, `activeColor`                                     | Default error and active colors.                         |
| `style`                                                         | Default styles applied to every text.                    |
| `body1`, `body2`, `caption`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6` | `{ fontSize }` of every variation. Used by both designs. |

```tsx
<ThemeProvider components={{ textProps: { h1: { fontSize: 32 }, gutterBottomSpace: 16 } }}>
  <App />
</ThemeProvider>
```

## Internal logic

- **Max length**: if `maxLength` is passed and `children` isn't a string, the component throws `maxLength props must be used with string`.
- **Memoized children**: the truncated children are only recomputed when `children` or `maxLength` change.
- **Style props**: flat style props are extracted with [`useRestyle`](/hooks/use-restyle) and merged into the final style array, in this order: generated styles, theme `style`, style props, `style`.

## Examples

### Variations and states

```tsx
<Text variation="h1">Heading</Text>
<Text variation="body1" gutterBottom>Body text with a bottom margin</Text>
<Text variation="caption" color="gray">Caption</Text>
<Text error>Something went wrong</Text>
<Text isActive activeColor="blue">Active</Text>
<Text disabled>Disabled</Text>
<Text maxLength={20}>Lorem ipsum dolor sit amet consectetur adipisicing elit.</Text>
```

### Custom styles

```tsx
<Text style={{ fontSize: 30, fontWeight: '400' }}>Using style</Text>
<Text sx={{ size: 30, weight: '400' }}>Using sx</Text>
```

### Helper text

```tsx
<TextField placeholder="Email" error={!!error} />
<FormHelperText error={!!error}>{error ?? 'We never share your e-mail'}</FormHelperText>
```

### iOS design

```tsx
import { Text, ThemeProvider } from 'react-native-material-elements';

export const App = () => (
  <ThemeProvider design="ios">
    <Text variation="h1">Settings</Text>
    <Text variation="body1">Uses the iOS body style and label color</Text>
    {/* The component prop wins over the ThemeProvider */}
    <Text design="material" variation="body1">
      Material text
    </Text>
  </ThemeProvider>
);
```
