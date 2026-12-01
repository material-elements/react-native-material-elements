# Roadmap

A living list of what we plan to work on. Open an issue to propose or discuss an item; items link to issues once they exist.

## Now

- Extend the accessibility contract test (`__test__/Accessibility.test.tsx`) to every interactive component.
- Fix the React Native type conflicts reported by `skipLibCheck: false` consumers (`ImageProps`, `StylePalette`, `ListItemTextProps`).

## Next

- Visual regression tests (Detox screenshots) for every theme version, light/dark and `material`/`ios`.
- Detox specs for the newest components (`Autocomplete`, `DataTable`, `EmptyState`, `NavigationBar`, `ToggleButtonGroup`, `Timeline`, `Carousel`, `TreeView`, `FormField`).
- Generate the props tables in the docs from the TypeScript types.
- Unit test matrix against the oldest supported React Native version.
- Playground (Expo Snack or a web build of `gallery/`) linked from the docs.

## Later

- Range selection in `DatePickerModal`.
- `Select` with search and multi-select chips.
- Optional `reanimated` powered gestures for `BottomSheet`.
- Starter template and migration guides.

## Done recently

- Zero ESLint warnings (`--max-warnings 0`), consumer type check, `publint` and `arethetypeswrong` in CI.
- New components: `Timeline`, `Carousel`, `TreeView`, `FormField`.
- Five theme versions, iOS design, `createTheme` and `createThemeFromSeed`.
- Accessibility, RTL and reduced-motion pass over all components.
- New components: `Tabs`, `Slider`, `Toast`, `BottomSheet`, `NavigationBar`, `DataTable`, `Autocomplete` and more.
- Package ships CommonJS, ES module and type declaration builds.
