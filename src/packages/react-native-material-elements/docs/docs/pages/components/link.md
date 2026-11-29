# Link

The `Link` component is a pressable inline text link built on the library [Text](/components/text). Give it an `href` and it opens the URL with `Linking.openURL`, or handle the press yourself with `onPress`. It can be used on its own or nested inside a `Text`.

## Import

```tsx
import { Link } from 'react-native-material-elements';
```

## Usage

```tsx
import React from 'react';
import { Link, Text } from 'react-native-material-elements';

export const Example = () => (
  <Text>
    Read the <Link href="https://github.com">documentation</Link> to learn more.
  </Text>
);
```

## Props

`Link` accepts every prop of the library [Text](/components/text) (including `variation`, `sx`, `style`, `maxLength` and `numberOfLines`) except `onPress`, `isActive`, `activeColor`, `error` and `errorColor`. The `ref` points to the text.

| Property       | Type                                     | Default                            | Description                                                                                                                                                                                 |
| -------------- | ---------------------------------------- | ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `children`     | `ReactNode`                              | -                                  | Content of the link.                                                                                                                                                                        |
| `href?`        | `string`                                 | -                                  | URL opened with `Linking.openURL` when the link is pressed and no `onPress` is provided.                                                                                                    |
| `onPress?`     | `(event: GestureResponderEvent) => void` | -                                  | Called when the link is pressed. When provided it replaces the default behaviour of opening the `href`.                                                                                     |
| `onOpenError?` | `(error: unknown) => void`               | -                                  | Called when the `href` could not be opened (for example no app can handle the URL). Without it the failure is ignored.                                                                      |
| `underline?`   | `boolean`                                | `true` in Material, `false` in iOS | Underlines the link.                                                                                                                                                                        |
| `variant?`     | `VariantTypes`                           | `'primary'`                        | Theme color of the link: `primary`, `secondary`, `success`, `error`, `info`, `warning`, `gray` or `lightGray`. In iOS design it maps on the iOS system colors. Ignored when `color` is set. |
| `color?`       | `ColorValue`                             | -                                  | Color of the link. Takes precedence over `variant`.                                                                                                                                         |
| `disabled?`    | `boolean`                                | `false`                            | Dims the link and makes it not pressable.                                                                                                                                                   |
| `variation?`   | `TextVariation`                          | -                                  | Typography of the text (`body1`, `h4`, ...), see [Text](/components/text).                                                                                                                  |
| `style?`       | `StyleProp<TextStyle>`                   | -                                  | Styles of the link.                                                                                                                                                                         |
| `sx?`          | [Styles](/utils/base-styles)             | -                                  | Additional styles of the link using the base styles.                                                                                                                                        |
| `testID?`      | `string`                                 | `'link'`                           | `testID` of the link.                                                                                                                                                                       |
| `design?`      | `'material' \| 'ios'`                    | `'material'`                       | Visual language of the link. Takes precedence over the `ThemeProvider` `design`. See [Design: Material vs iOS](#design-material-vs-ios).                                                    |

## Design: Material vs iOS

Every component can be rendered with one of two visual languages:

- `'material'` (default) - the Material look.
- `'ios'` - an Apple Human Interface Guidelines look that is rendered the same on iOS and Android.

Set the design for the whole app with `<ThemeProvider design="ios">`, or for a single component with its `design` prop. The component prop always wins over the `ThemeProvider` setting.

| Aspect         | Material                                        | iOS                                                                                 |
| -------------- | ----------------------------------------------- | ----------------------------------------------------------------------------------- |
| Color          | Theme primary color (`variant` palette).        | systemBlue (`variant` maps on the iOS system colors, dark mode uses the dark blue). |
| Underline      | Underlined (the underline uses the link color). | Not underlined, unless `underline` is set.                                          |
| Press feedback | Fades to `0.7` opacity while pressed.           | Fades to `0.3` opacity while pressed.                                               |
| Disabled       | `0.3` opacity.                                  | `0.4` opacity.                                                                      |
| Typography     | Material text styles of the theme.              | iOS type scale and system font.                                                     |

## Examples

### Handle the press yourself

```tsx
import { Link } from 'react-native-material-elements';

<Link onPress={() => navigation.navigate('Terms')}>Terms of service</Link>;
```

### Colors, variants and no underline

```tsx
<Link href="https://example.com/delete" variant="error">Delete account</Link>
<Link href="https://example.com" color="#6200ee" underline={false}>Custom color</Link>
```

### Report a link that cannot be opened

```tsx
<Link href="myapp://settings" onOpenError={() => Alert.alert('The app is not installed')} variation="body1">
  Open settings
</Link>
```

### iOS design

```tsx
import { Link, Text, ThemeProvider } from 'react-native-material-elements';

export const Footer = () => (
  <ThemeProvider design="ios">
    <Text>
      By continuing you agree to the <Link href="https://example.com/terms">Terms</Link> and the{' '}
      <Link href="https://example.com/privacy">Privacy Policy</Link>.
    </Text>
  </ThemeProvider>
);
```

## Notes

- The link has `accessibilityRole="link"` and exposes its `disabled` state.
- A `Link` without `href` and `onPress` renders as plain text in the link color and shows no press feedback.
- `onPressIn` and `onPressOut` are forwarded, the press feedback is applied in addition.
