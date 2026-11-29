# API conventions

Every component follows the same rules so props are predictable. New components and PRs are reviewed against this page.

| Topic            | Convention                                                                                                                                                    |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Design           | `design?: 'material' \| 'ios'` falls back to the `ThemeProvider` design (`useDesign`).                                                                        |
| Theme            | Colors and sizes come from the theme hooks. Never hard-code colors, so light/dark and `themeVersion` work.                                                    |
| Refs             | Components that render a native view use `forwardRef` and set a `displayName`.                                                                                |
| `testID`         | Forwarded to the root element. Parts get `testID` suffixes (`${testID}-label`).                                                                               |
| Styles           | `style` for the root. Parts use `<part>Styles` or `<part>ContainerStyles` (`labelContainerStyles`, `startIconContainerStyles`).                               |
| Icons            | `startIcon` / `endIcon` accept an element or `(theme) => element` (see `useThemedProps`). Inputs use `startAdornment` / `endAdornment`.                       |
| Events           | `onPress` for pressables, `onChange(value)` for controlled values, `onChangeText` for text inputs, `onClose` / `onDismiss` for overlays.                      |
| Controlled state | `value` + `onChange` (controlled) or `defaultValue` (uncontrolled). Overlays use `open` / `visible` + `onClose`.                                              |
| Disabled         | `disabled` blocks interaction, reduces opacity and sets `accessibilityState.disabled`.                                                                        |
| Accessibility    | Interactive elements have an `accessibilityRole` and `accessibilityState`. Consumer accessibility props are spread last so they win. Touch targets are >= 44. |
| RTL              | Use `start` / `end` (`marginStart`, `paddingEnd`, `start`, `end`) instead of `left` / `right`. Flip `translateX` math with `I18nManager.isRTL`.               |
| Motion           | Use `useReducedMotion()` and skip animations when it is `true`. Prefer `useNativeDriver: true` (transform, opacity).                                          |
| Types            | No `any` and no `@ts-ignore` (enforced by ESLint). Export every props type from the component `index.ts`.                                                     |
| Tests and docs   | Every component has unit tests, a docs page and a gallery screen (`yarn check:docs`).                                                                         |
