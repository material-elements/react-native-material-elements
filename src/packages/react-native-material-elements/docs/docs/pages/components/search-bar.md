# SearchBar

The `SearchBar` is a text field made for searching: a search icon, a clear button, an optional loading spinner and an optional "Cancel" button. In the iOS design it is the familiar rounded gray `36` pt field whose Cancel button slides in when the field gets focus, in the Material design it is an elevated pill with a leading icon.

## Import

```tsx
import { SearchBar } from 'react-native-material-elements';
```

## Usage

```tsx
import React, { useState } from 'react';
import { SearchBar } from 'react-native-material-elements';

export const Example = () => {
  const [query, setQuery] = useState('');

  return (
    <SearchBar value={query} onChangeText={setQuery} onSubmit={text => console.log('search', text)} placeholder="Search songs" />
  );
};
```

The search bar also works uncontrolled: omit `value` (optionally set `defaultValue`) and read the text from `onChangeText`.

## Props

`SearchBar` accepts every prop of React Native's `TextInput` (for example `maxLength`, `keyboardType` or `onFocus`) except `style` and `onSubmitEditing`. The `ref` points to the `TextInput`, so `ref.current.focus()` works.

| Property            | Type                         | Default                                   | Description                                                                                                                                                   |
| ------------------- | ---------------------------- | ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `value?`            | `string`                     | -                                         | Text of the search bar. Providing it makes the search bar controlled.                                                                                         |
| `defaultValue?`     | `string`                     | `''`                                      | Initial text when the search bar is uncontrolled.                                                                                                             |
| `onChangeText?`     | `(text: string) => void`     | -                                         | Called when the text changes, including when it is cleared by the clear or the cancel button.                                                                 |
| `onSubmit?`         | `(text: string) => void`     | -                                         | Called with the current text when the user submits the search from the keyboard (the return key is the "search" key).                                         |
| `onCancel?`         | `() => void`                 | -                                         | Called after the cancel button is pressed. The text is cleared and the input blurred before.                                                                  |
| `onClear?`          | `() => void`                 | -                                         | Called after the clear button is pressed. The input keeps focus.                                                                                              |
| `placeholder?`      | `string`                     | `'Search'`                                | Text shown while the search bar is empty. It is also the default accessibility label of the input.                                                            |
| `autoFocus?`        | `boolean`                    | `false`                                   | Focuses the input when the search bar is mounted.                                                                                                             |
| `loading?`          | `boolean`                    | `false`                                   | Shows a spinner next to the clear button, for example while the results are being fetched.                                                                    |
| `showCancelButton?` | `boolean`                    | `true` in iOS design, `false` in Material | Shows a "Cancel" button that slides in when the input gets focus. It stays until it is pressed, or until the input blurs while the text is empty.             |
| `cancelText?`       | `string`                     | `'Cancel'`                                | Label of the cancel button.                                                                                                                                   |
| `disabled?`         | `boolean`                    | `false`                                   | Makes the input not editable, hides the clear button and dims the search bar.                                                                                 |
| `style?`            | `StyleProp<ViewStyle>`       | -                                         | Styles of the container (the row holding the field and the cancel button).                                                                                    |
| `sx?`               | [Styles](/utils/base-styles) | -                                         | Additional styles of the container using the base styles.                                                                                                     |
| `fieldStyle?`       | `StyleProp<ViewStyle>`       | -                                         | Styles of the field, the rounded background holding the icon, the input and the clear button.                                                                 |
| `inputStyle?`       | `StyleProp<TextStyle>`       | -                                         | Styles of the text input.                                                                                                                                     |
| `testID?`           | `string`                     | `'search-bar'`                            | `testID` of the container. The other elements use `<testID>-field`, `-input`, `-icon`, `-clear-button`, `-loading`, `-cancel-container` and `-cancel-button`. |
| `design?`           | `'material' \| 'ios'`        | `'material'`                              | Visual language of the search bar. Takes precedence over the `ThemeProvider` `design`. See [Design: Material vs iOS](#design-material-vs-ios).                |

## Design: Material vs iOS

Every component can be rendered with one of two visual languages:

- `'material'` (default) - the Material look.
- `'ios'` - an Apple Human Interface Guidelines look that is rendered the same on iOS and Android.

Set the design for the whole app with `<ThemeProvider design="ios">`, or for a single component with its `design` prop. The component prop always wins over the `ThemeProvider` setting.

| Aspect        | Material                                                         | iOS                                                                      |
| ------------- | ---------------------------------------------------------------- | ------------------------------------------------------------------------ |
| Field         | `48` tall pill filled with the theme gray and a light elevation. | `36` tall, `10` radius, translucent gray fill, no shadow.                |
| Text          | Theme gray text at `16`.                                         | Label color at `17` with the system font.                                |
| Tint          | Theme primary color (caret, selection, cancel button).           | System blue.                                                             |
| Clear button  | A plain cross.                                                   | A gray round button with a cross.                                        |
| Cancel button | Off by default, same slide-in animation when enabled.            | On by default, slides in on focus; pressed state fades to `0.3` opacity. |
| Disabled      | `0.38` opacity.                                                  | `0.4` opacity.                                                           |

The search icon and the clear button are drawn with plain views, no icon library is needed.

## Examples

### Search with a loading state

```tsx
const [query, setQuery] = useState('');
const [loading, setLoading] = useState(false);

const search = async (text: string) => {
  setLoading(true);
  await fetchResults(text);
  setLoading(false);
};

<SearchBar value={query} onChangeText={setQuery} onSubmit={search} loading={loading} placeholder="Search the catalog" />;
```

### iOS search bar with Cancel

```tsx
import { SearchBar, ThemeProvider } from 'react-native-material-elements';

export const App = () => (
  <ThemeProvider design="ios">
    <SearchBar value={query} onChangeText={setQuery} onCancel={() => setResults([])} sx={{ p: 8 }} />
  </ThemeProvider>
);
```

### Material search bar with a cancel button and a focus ref

```tsx
const ref = useRef<TextInput>(null);

<>
  <SearchBar ref={ref} showCancelButton cancelText="Close" onSubmit={search} />
  <Button label="Focus search" onPress={() => ref.current?.focus()} />
</>;
```

## Notes

- The cancel button is always mounted when enabled but collapsed (zero width, hidden from accessibility, not pressable) until the input is focused, so a press on it is never swallowed by the input losing focus.
- Pressing the cancel button clears the text only if there is some, blurs the input and then calls `onCancel`.
- The container has `accessibilityRole="search"`, the clear and cancel buttons have the `button` role.
- `onFocus`, `onBlur` and the other `TextInput` props are forwarded to the input.
