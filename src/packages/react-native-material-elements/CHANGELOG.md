# react-native-material-elements

## 1.2.0

### Minor Changes

- d6186c0: Accessibility, RTL and motion pass over all components: roles/states/labels and 44pt touch targets, logical `start`/`end` styles with mirrored animations in RTL, reduced-motion support via the new `useReducedMotion` hook, live-region announcements for Alert/Banner/Toast/Snackbar, and a `useThemeMode` hook. `DropDown`, `Radio` and `DatePicker` were split into smaller modules (public exports unchanged). `Portal` now closes on Android back by default and `Fab` `bottomRight`/`bottomLeft` follow the layout direction.
- d6186c0: Add five new components, each with Material and iOS designs, light/dark theme support, RTL layout, accessibility roles and states, and reduced-motion aware animations: `NavigationBar` (Material 3 bottom navigation bar with a pill indicator and badges, or an iOS tab bar), `EmptyState` (icon, title, description and primary/secondary actions), `ToggleButtonGroup` (exclusive or multiple selection toggle buttons), `Autocomplete` (text input with filtered suggestions, `freeSolo`, loading and custom options) and `DataTable` (sortable columns, row selection, pagination and horizontal scrolling).
- d6186c0: Ship a built package (CommonJS, ES modules and type declarations), declare `react` and `react-native` as peer dependencies, make `lodash` and `use-context-selector` regular dependencies, import lodash per method, and fix timer typings and `.ts` import paths that broke consumer type checks.
