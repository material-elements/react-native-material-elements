# FormField

The `FormField` component wraps any input with a label, a required marker, a helper text and an error message. It does not render an input itself: pass a `TextField`, a `Switch`, a `Slider` or your own control as the child, and use the render function form to wire the accessibility props.

## Import

```tsx
import { FormField } from 'react-native-material-elements';
```

## Usage

```tsx
import React from 'react';
import { FormField, TextField } from 'react-native-material-elements';

export const Example = () => {
  const [email, setEmail] = React.useState('');
  const invalid = email.length > 0 && !email.includes('@');

  return (
    <FormField
      label="Email"
      required
      helperText="We never share your e-mail"
      error={invalid ? 'Enter a valid e-mail address' : undefined}>
      {({ id, hasError, disabled, accessibilityLabel }) => (
        <TextField
          nativeID={id}
          accessibilityLabel={accessibilityLabel}
          error={hasError}
          editable={!disabled}
          value={email}
          onChangeText={setEmail}
        />
      )}
    </FormField>
  );
};
```

`children` can also be a plain node, in that case the field only provides the layout and the messages.

## Props

`FormField` accepts every prop of React Native's `View` except `children`. The `ref` points to the container view.

| Property            | Type                                                      | Default        | Description                                                                                                                                    |
| ------------------- | --------------------------------------------------------- | -------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| `label?`            | `ReactNode`                                               | -              | Label shown above or before the input. A string or number is rendered with the label style, any other node is rendered as is.                  |
| `required?`         | `boolean`                                                 | `false`        | Shows a `*` marker after the label and adds `required` to the `accessibilityLabel` given to the render function.                               |
| `helperText?`       | `ReactNode`                                               | -              | Hint shown under the input. It is replaced by the error text while the field has an error message.                                             |
| `error?`            | `string \| boolean`                                       | -              | A string is shown under the input and announced to screen readers. `true` only marks the field as invalid (`hasError`), the helper text stays. |
| `disabled?`         | `boolean`                                                 | `false`        | Reduces the opacity, blocks touches on the input and sets `disabled` for the render function. Error messages are not announced while disabled. |
| `orientation?`      | `'vertical' \| 'horizontal'`                              | `'vertical'`   | `vertical` stacks the label above the input. `horizontal` places the label before the input and follows the layout direction.                  |
| `children?`         | `ReactNode \| (props: FormFieldRenderProps) => ReactNode` | -              | The input. A function receives `{ id, hasError, disabled, accessibilityLabel }`.                                                               |
| `id?`               | `string`                                                  | generated      | Id passed to the render function. The label, helper and error use `nativeID` `<id>-label`, `<id>-helper` and `<id>-error`.                     |
| `style?`            | `StyleProp<ViewStyle>`                                    | -              | Styles of the container.                                                                                                                       |
| `sx?`               | [Styles](/utils/base-styles)                              | -              | Additional styles of the container using the base styles.                                                                                      |
| `labelStyles?`      | `StyleProp<TextStyle>`                                    | -              | Styles of the label.                                                                                                                           |
| `helperTextStyles?` | `StyleProp<TextStyle>`                                    | -              | Styles of the helper text.                                                                                                                     |
| `errorStyles?`      | `StyleProp<TextStyle>`                                    | -              | Styles of the error text.                                                                                                                      |
| `testID?`           | `string`                                                  | `'form-field'` | `testID` of the container. The parts use `<testID>-label`, `-label-required`, `-body`, `-content`, `-helper` and `-error`.                     |
| `design?`           | `'material' \| 'ios'`                                     | `'material'`   | Visual language of the field. Takes precedence over the `ThemeProvider` `design`.                                                              |

### FormFieldRenderProps

| Property              | Type      | Description                                                                                                       |
| --------------------- | --------- | ----------------------------------------------------------------------------------------------------------------- |
| `id`                  | `string`  | Stable id of the field. Pass it to the input as `nativeID`.                                                       |
| `hasError`            | `boolean` | `true` when `error` is a non-empty string or `true`.                                                              |
| `disabled`            | `boolean` | The `disabled` prop of the field.                                                                                 |
| `accessibilityLabel?` | `string`  | The label text, followed by `, required` for required fields. `undefined` when `label` is not a string or number. |

## Design: Material vs iOS

| Aspect | Material                                        | iOS                                        |
| ------ | ----------------------------------------------- | ------------------------------------------ |
| Label  | Theme gray `700`, medium weight (`14` px).      | System label color (`15` pt).              |
| Helper | Theme gray `600` (`12` px).                     | System secondary label (`13` pt).          |
| Error  | Theme red `600` (`12` px), also the `*` marker. | System red (`13` pt), also the `*` marker. |
| Colors | Follow the theme version and light / dark mode. | Follow the iOS dark / light system colors. |

## Examples

### Horizontal layout

```tsx
<FormField label="Notifications" orientation="horizontal" helperText="Push and e-mail">
  <Switch isActive={enabled} onToggle={() => setEnabled(value => !value)} />
</FormField>
```

### Disabled

```tsx
<FormField label="Username" disabled helperText="You cannot change it">
  {({ disabled }) => <TextField editable={!disabled} defaultValue="dee" />}
</FormField>
```

### Error flag only

```tsx
<FormField label="Date" error>
  <DatePicker />
</FormField>
```

## Notes

- A string `error` is rendered with `accessibilityRole="alert"` and `accessibilityLiveRegion="polite"`. On iOS it is also announced with `AccessibilityInfo.announceForAccessibility`, through `useAnnounceForAccessibility`.
- The `*` marker is hidden from screen readers, `required` is part of the `accessibilityLabel` instead.
- The layout uses `start` / `end` spacing and a row direction, so the horizontal orientation mirrors in right-to-left languages.
- `FormField` has no animation.
