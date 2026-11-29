# Theming guide

## Quick start

```tsx
import { ThemeProvider } from 'react-native-material-elements';

<ThemeProvider themeVersion="v2" design="material">
  <App />
</ThemeProvider>;
```

The provider follows the device light/dark setting. Force a mode with `mode="light" | "dark"` and read it anywhere with `useThemeMode()`.

## Build a custom theme

`createTheme` deep-merges your tokens into the light or dark theme of a theme version.

```tsx
import { ThemeProvider, createTheme, createThemeDimensions, createColorShades } from 'react-native-material-elements';

const lightTheme = createTheme('light', {
  colors: { primary: createColorShades({ themePropertyName: 'primary', shades: { 500: '#6750a4' } }) },
});
const darkTheme = createTheme('dark', { colors: { primary: { 500: '#d0bcff' } } });
const dimensions = createThemeDimensions({ spacing: { xs: 6 } });

<ThemeProvider lightTheme={lightTheme} darkTheme={darkTheme} dimensions={dimensions}>
  <App />
</ThemeProvider>;
```

## Per component defaults

The `components` prop sets default props/styles for a component everywhere (for example every `Button`), without wrapping it.
See the [ThemeProvider page](./components/theme-provider) for the list of themeable components.

## Hooks

| Hook                                                         | Returns                                                    |
| ------------------------------------------------------------ | ---------------------------------------------------------- |
| `useThemeMode()`                                             | `{ mode: 'light' \| 'dark', isDark }`                      |
| `useThemeVersion()`                                          | The active theme version (`v1` ... `v5`)                   |
| `useDesign()`                                                | `material` or `ios`                                        |
| `useThemeColorsSelector()`, `useThemeSpacingSelector()`, ... | Individual token groups (components re-render selectively) |
| `useReducedMotion()`                                         | `true` when the OS "Reduce Motion" setting is on           |
