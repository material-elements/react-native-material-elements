# Theming guide

## Quick start

```tsx
import { ThemeProvider } from 'react-native-material-elements';

<ThemeProvider themeVersion="v2" design="material">
  <App />
</ThemeProvider>;
```

The provider follows the device light/dark setting until you force a mode with `mode="light" | "dark"`. Read the resolved mode anywhere with `useThemeMode()`, it follows the system color scheme whenever no mode is set (even outside of a `ThemeProvider`).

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

## Create a complete theme

`createTheme(overrides, base?)` deep-merges partial overrides into a base theme and returns a complete theme: the light and dark colors **and** the size tokens. The base is a [theme version](./theme-versions) (default `v1`) or another theme, it is never mutated. Pass the result to the `theme` prop of the `ThemeProvider`.

```tsx
import { ThemeProvider, createTheme } from 'react-native-material-elements';

const theme = createTheme(
  {
    name: 'Brand',
    light: { colors: { primary: { 500: '#6750a4' } } },
    dark: { colors: { primary: { 500: '#d0bcff' } } },
    dimensions: { spacing: { xs: 6 }, font: { md: 17 } },
  },
  'v2',
);

<ThemeProvider theme={theme}>
  <App />
</ThemeProvider>;
```

| Overrides    | Description                                                                   |
| ------------ | ----------------------------------------------------------------------------- |
| `name`       | Display name of the theme                                                     |
| `light`      | `{ colors }`, partial palettes (any subset of the `50`-`900` shades)          |
| `dark`       | `{ colors }`, same as `light`                                                 |
| `dimensions` | Partial `font`, `spacing`, `latterSpacing`, `lineHeight`, `fontWeight` tokens |

`lightTheme`, `darkTheme` and `dimensions` props of the provider still take precedence over `theme`. The previous `createTheme('light' | 'dark', { colors }, version)` signature keeps working.

## Theme from a seed color

`createThemeFromSeed(seedColor, options?)` derives a Material You like light and dark palette from one brand color, with pure JS (an HSL tonal palette approximation, no dependencies).

```tsx
import { ThemeProvider, createThemeFromSeed } from 'react-native-material-elements';

const theme = createThemeFromSeed('#0061A4');

<ThemeProvider theme={theme}>
  <App />
</ThemeProvider>;

theme.roles.light.primary; // primary color of the light scheme
theme.roles.dark.onSurface; // text color on surfaces in the dark scheme
```

The derived palettes use the existing color token names:

| Token              | Derived from the seed                             |
| ------------------ | ------------------------------------------------- |
| `primary`          | The seed hue                                      |
| `secondary`        | The seed hue, muted                               |
| `accent`           | The tertiary palette, the seed hue shifted by 60° |
| `gray`, `blueGrey` | Neutral and neutral variant (surfaces, outlines)  |
| `red`              | Error                                             |

The dark theme reverses the shades of the derived palettes, like the theme versions do. Every other palette and the size tokens come from `options.base` (default `v2`).

`theme.roles.light` and `theme.roles.dark` expose the Material You color roles: `primary`, `onPrimary`, `primaryContainer`, `onPrimaryContainer`, the same four for `secondary`, `tertiary` and `error`, plus `background`, `onBackground`, `surface`, `onSurface`, `surfaceVariant`, `onSurfaceVariant`, `outline` and `outlineVariant`. Every `on*` color is picked for readable contrast.

| Option       | Description                                                         |
| ------------ | ------------------------------------------------------------------- |
| `name`       | Display name, defaults to `Seed #RRGGBB`                            |
| `base`       | Theme version or theme providing the size tokens and other palettes |
| `errorColor` | Color of the `red` (error) palette                                  |

The seed accepts `#RGB`, `#RRGGBB` (the `#` is optional). An invalid seed never throws, it falls back to the baseline purple `#6750A4` (`DEFAULT_SEED_COLOR`), read `theme.seed` to see which seed was used.

## Export design tokens

`themeToTokens(theme)` exports a theme (a version such as `'v2'`, or a theme from `createTheme` / `createThemeFromSeed`) as a plain JSON-serialisable object, for docs sites, design tools or CSS pipelines. It has no React Native dependency at runtime and never shares references with the theme.

```ts
import { themeToTokens, createThemeFromSeed } from 'react-native-material-elements';

const tokens = themeToTokens('v2');
tokens.colors.light.primary['500']; // '#6750A4'
tokens.dimensions.spacing.xs;

// { name, colors: { light, dark }, dimensions, roles? }
const json = JSON.stringify(themeToTokens(createThemeFromSeed('#0061A4')), null, 2);
```

`roles` is only present for themes created with `createThemeFromSeed`.

## Per component defaults

The `components` prop sets default props/styles for a component everywhere (for example every `Button`), without wrapping it.
See the [ThemeProvider page](./components/theme-provider) for the list of themeable components.

## Hooks

| Hook                                                         | Returns                                                                                     |
| ------------------------------------------------------------ | ------------------------------------------------------------------------------------------- |
| `useThemeMode()`                                             | `{ mode: 'light' \| 'dark', isDark }`, follows the system color scheme unless `mode` is set |
| `useThemeVersion()`                                          | The active theme version (`v1` ... `v5`)                                                    |
| `useDesign()`                                                | `material` or `ios`                                                                         |
| `useThemeColorsSelector()`, `useThemeSpacingSelector()`, ... | Individual token groups (components re-render selectively)                                  |
| `useReducedMotion()`                                         | `true` when the OS "Reduce Motion" setting is on                                            |
