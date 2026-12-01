# React Native Material Elements

Material Design and iOS style UI components for React Native, with light/dark themes, five theme versions, RTL support, accessibility built in and full TypeScript types.

[![npm](https://img.shields.io/npm/v/react-native-material-elements.svg)](https://www.npmjs.com/package/react-native-material-elements)
[![license](https://img.shields.io/npm/l/react-native-material-elements.svg)](./src/packages/react-native-material-elements/LICENSE.md)

## Features

- 60+ components: inputs, navigation, overlays, data display, feedback and layout.
- Two designs, `material` and `ios`, switchable for the whole app or per component.
- Light and dark mode and five theme versions (`v1` Default, `v2` Material You, `v3` iOS, `v4` Modern, `v5` High Contrast), plus `createTheme` and `createThemeFromSeed` for your own.
- Accessibility roles, states and labels, 44pt touch targets, RTL layouts and reduced-motion support.
- Pure JS, no native modules to link. Tree-shakeable (`sideEffects: false`).

## Install

```bash
yarn add react-native-material-elements
# or
npm install react-native-material-elements
```

`react` (>= 18) and `react-native` (>= 0.72) are peer dependencies.

## Quick start

```tsx
import React from 'react';
import { Button, ThemeProvider } from 'react-native-material-elements';

export const App = () => (
  <ThemeProvider themeVersion="v2" design="material">
    <Button label="Continue" onPress={() => {}} />
  </ThemeProvider>
);
```

## Documentation

- [Library README](./src/packages/react-native-material-elements/README.md)
- [Component docs](./src/packages/react-native-material-elements/docs/docs/pages/components) - usage, props tables and examples for every component
- [Theming](./src/packages/react-native-material-elements/docs/docs/pages/theming.md) and [theme versions](./src/packages/react-native-material-elements/docs/docs/pages/theme-versions.md)
- [Accessibility, RTL and motion](./src/packages/react-native-material-elements/docs/docs/pages/accessibility.md)
- [API conventions](./src/packages/react-native-material-elements/docs/docs/pages/api-conventions.md)

## Try the gallery

The `gallery/` folder is a demo app with one screen per component.

```bash
yarn install
cd ios && bundle install && bundle exec pod install && cd ..
yarn start
yarn ios     # or: yarn android
```

## Repository layout

| Path                                          | What it is                                                         |
| --------------------------------------------- | ------------------------------------------------------------------ |
| `src/packages/react-native-material-elements` | The published library (`src`, unit tests in `__test__`, docs site) |
| `gallery/`                                    | The demo app screens, one per component                            |
| `e2e/`                                        | Detox end-to-end specs                                             |

## Development

```bash
yarn lint
yarn typecheck
yarn test            # coverage thresholds are enforced
yarn build:lib
yarn check:docs      # every component needs docs and a gallery screen
yarn check:consumer  # type-checks the packed library from a consumer project
```

Read [CONTRIBUTING](./CONTRIBUTING.md) before opening a pull request, and see the [roadmap](./ROADMAP.md) for what is planned. Releases are automated with [changesets](https://github.com/changesets/changesets).

## Community

- [Code of conduct](./CODE_OF_CONDUCT.md)
- [Security policy](./SECURITY.md)
- [Support](./SUPPORT.md)

## License

MIT
