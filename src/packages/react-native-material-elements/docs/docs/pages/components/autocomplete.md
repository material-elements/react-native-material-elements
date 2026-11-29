# Autocomplete

The `Autocomplete` component is a text input with a list of suggestions that is filtered while the user types. It is built on [TextField](/components/text-field) and renders the suggestions in a list right below the input. Use it when the user picks one value out of many (a country, a city, a user) or, with `freeSolo`, types any text and only gets suggestions.

## Import

```tsx
import { Autocomplete } from 'react-native-material-elements';
```

## Usage

The selection and the text can be uncontrolled, or controlled with `value` and `inputValue`.

```tsx
import React, { useState } from 'react';
import { Autocomplete } from 'react-native-material-elements';

const fruits = ['Apple', 'Apricot', 'Banana', 'Blueberry', 'Cherry'];

export const Example = () => {
  const [fruit, setFruit] = useState<string | null>(null);

  return <Autocomplete placeholder="Fruit" options={fruits} value={fruit} onChange={option => setFruit(option)} />;
};
```

Options can be objects. The default label is the `label` property, use `getOptionLabel` for anything else.

```tsx
type Country = { label: string; code: string };

<Autocomplete<Country>
  placeholder="Country"
  options={countries}
  getOptionLabel={option => `${option.label} (${option.code})`}
  getOptionKey={option => option.code}
  onSelect={option => console.log(option.code)}
/>;
```

> Put the `Autocomplete` in a `ScrollView` with `keyboardShouldPersistTaps="handled"`, otherwise the first tap on a suggestion only dismisses the keyboard.

## Props

`Autocomplete<T>` is generic over the option type (`string` by default). It accepts the props of [TextField](/components/text-field) (for example `placeholder`, `variant`, `error`) except `value`, `defaultValue`, `onChange`, `onChangeText`, `style`, `startAdornment` and `endAdornment`. The `ref` points to the container view. Accessibility props passed by the consumer win and are applied to the input.

| Property                   | Type                                                                        | Default             | Description                                                                                                                                                                   |
| -------------------------- | --------------------------------------------------------------------------- | ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `options`                  | `T[]`                                                                       | -                   | Suggestions the user can pick from.                                                                                                                                           |
| `value?`                   | `T \| null`                                                                 | -                   | Selected option. Makes the selection controlled.                                                                                                                              |
| `defaultValue?`            | `T \| null`                                                                 | -                   | Option selected initially when the selection is uncontrolled.                                                                                                                 |
| `inputValue?`              | `string`                                                                    | -                   | Text of the input. Makes the text controlled.                                                                                                                                 |
| `defaultInputValue?`       | `string`                                                                    | label of the value  | Text initially shown when the text is uncontrolled.                                                                                                                           |
| `onInputChange?`           | `(text: string, reason: 'input' \| 'select' \| 'clear' \| 'reset') => void` | -                   | Called when the text changes: typed (`input`), set by a selection (`select`), cleared with the clear button (`clear`) or synced to a new `value` (`reset`).                   |
| `onSelect?`                | `(option: T, index: number) => void`                                        | -                   | Called when the user picks an option from the list.                                                                                                                           |
| `onChange?`                | `(option: T \| null) => void`                                               | -                   | Called with the picked option, or `null` when the input is cleared (clear button or emptying the text).                                                                       |
| `onSubmit?`                | `(text: string) => void`                                                    | -                   | Called with the text when the user submits from the keyboard. Useful with `freeSolo`.                                                                                         |
| `getOptionLabel?`          | `(option: T) => string`                                                     | see description     | Text of an option. Defaults to the option itself for strings and numbers and to its `label` property for objects.                                                             |
| `getOptionKey?`            | `(option: T, index: number) => string`                                      | label and index     | Unique key of an option.                                                                                                                                                      |
| `isOptionEqualToValue?`    | `(option: T, value: T) => boolean`                                          | `===` or same label | Decides whether an option is the selected `value`.                                                                                                                            |
| `filterOptions?`           | `(options: T[], state: { inputValue: string }) => T[]`                      | label contains      | Returns the options to show. The default is a case-insensitive "label contains the text". Pass `options => options` to disable filtering, for example for server side search. |
| `renderOption?`            | `(option: T, state: { selected: boolean; index: number }) => ReactNode`     | -                   | Custom content of an option row.                                                                                                                                              |
| `freeSolo?`                | `boolean`                                                                   | `false`             | Lets the user enter any text. The list is hidden when nothing matches instead of showing `noOptionsText`.                                                                     |
| `loading?`                 | `boolean`                                                                   | `false`             | Shows `loadingText` in the list and a spinner in the input.                                                                                                                   |
| `loadingText?`             | `string`                                                                    | `'Loading…'`        | Text shown in the list while loading.                                                                                                                                         |
| `noOptionsText?`           | `string`                                                                    | `'No options'`      | Text shown when the text matches no option.                                                                                                                                   |
| `openOnFocus?`             | `boolean`                                                                   | `true`              | Opens the list when the input gets focus. When `false` it opens once the user types.                                                                                          |
| `clearable?`               | `boolean`                                                                   | `true`              | Shows a clear button while the input has text (iOS design: the built-in clear button of the text field).                                                                      |
| `clearAccessibilityLabel?` | `string`                                                                    | `'Clear'`           | Accessibility label of the clear button.                                                                                                                                      |
| `maxOptions?`              | `number`                                                                    | `100`               | Maximum number of options rendered.                                                                                                                                           |
| `listMaxHeight?`           | `number`                                                                    | `240`               | Maximum height of the list, it scrolls beyond it.                                                                                                                             |
| `disabled?`                | `boolean`                                                                   | `false`             | Disables the input, the list never opens.                                                                                                                                     |
| `startIcon?`               | `ReactNode \| (theme) => ReactNode`                                         | -                   | Icon at the start of the input.                                                                                                                                               |
| `endIcon?`                 | `ReactNode \| (theme) => ReactNode`                                         | -                   | Icon at the end of the input, after the clear button.                                                                                                                         |
| `style?`                   | `StyleProp<ViewStyle>`                                                      | -                   | Styles of the container holding the input and the list.                                                                                                                       |
| `sx?`                      | [Styles](/utils/base-styles)                                                | -                   | Additional styles of the container using the base styles.                                                                                                                     |
| `listStyle?`               | `StyleProp<ViewStyle>`                                                      | -                   | Styles of the suggestion list.                                                                                                                                                |
| `optionStyle?`             | `StyleProp<ViewStyle>`                                                      | -                   | Styles of each option row.                                                                                                                                                    |
| `testID?`                  | `string`                                                                    | `'autocomplete'`    | `testID` of the container. Parts use `<testID>-input`, `-list`, `-option-<index>`, `-clear`, `-loading` and `-no-options`.                                                    |
| `design?`                  | `'material' \| 'ios'`                                                       | `'material'`        | Visual language of the input and the list. Takes precedence over the `ThemeProvider` `design`.                                                                                |

## Design: Material vs iOS

| Aspect          | Material                                         | iOS                                                                               |
| --------------- | ------------------------------------------------ | --------------------------------------------------------------------------------- |
| Input           | The Material `TextField` with a floating label.  | The iOS `TextField` (rounded gray field).                                         |
| List            | Elevated surface, `4` radius, `48` tall options. | Elevated background with a soft shadow, `44` tall options separated by hairlines. |
| Selected option | Theme primary `100` background, semibold text.   | Tertiary fill background, semibold text.                                          |
| Clear           | A cross button in the field.                     | The built-in clear button of the text field.                                      |

## Examples

### Free solo

```tsx
<Autocomplete freeSolo placeholder="Favorite fruit" options={fruits} onSubmit={text => save(text)} />
```

### Server side search

The options come from a request, so the built-in filtering is turned off.

```tsx
const [text, setText] = useState('');
const { options, loading } = useSearch(text);

<Autocomplete
  placeholder="Search users"
  options={options}
  loading={loading}
  filterOptions={items => items}
  inputValue={text}
  onInputChange={value => setText(value)}
  noOptionsText="Type to search"
/>;
```

### Custom option

```tsx
<Autocomplete<Country>
  options={countries}
  renderOption={(option, { selected }) => <Text>{`${option.flag} ${option.label}${selected ? ' ✓' : ''}`}</Text>}
/>
```

## Notes

- The input has `accessibilityRole="combobox"` and exposes `expanded`, `busy` and `disabled` in its accessibility state. The list is a `"menu"`, each option a `"menuitem"` with its `selected` state, and the loading and empty messages are polite live regions.
- When the text equals the label of the selected option the whole list is shown again, so the user can change the selection.
- The list closes shortly (`150` ms) after the input blurs so that the press on an option is still delivered.
- Emptying the text clears the selection and reports `onChange(null)`.
- The list is an in-flow `FlatList` below the input, it pushes the content below it down while open. Layout uses start and end edges, so it mirrors in right-to-left languages.
