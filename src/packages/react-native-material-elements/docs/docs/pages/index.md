# React Native Material Elements

A collection of React Native components and utilities for building polished mobile applications.

## Getting started

Wrap your application with the [ThemeProvider](/components/theme-provider). Choose the default Material look, or give every component an iOS look on both iOS and Android with the [iOS design](/ios-design). Pick one of the ready made color and size sets (Material You, iOS, Modern, High Contrast) with the [theme versions](/theme-versions).

```tsx
import { ThemeProvider, Button } from 'react-native-material-elements';

export default function App() {
  return (
    <ThemeProvider design="ios">
      <Button label="Continue" />
    </ThemeProvider>
  );
}
```

## Components

- Actions: [Button](/components/button), [Fab](/components/fab), [Link](/components/link), [Chip](/components/chip), [Menu](/components/menu), [DropDown](/components/drop-down), [SegmentedControl](/components/segmented-control), [QuantityStepper](/components/quantity-stepper), [Pagination](/components/pagination), [ToggleButtonGroup](/components/toggle-button-group)
- Inputs: [TextField](/components/text-field), [SearchBar](/components/search-bar), [Autocomplete](/components/autocomplete), [Switch](/components/switch), [CheckBox](/components/check-box), [Radio](/components/radio), [Slider](/components/slider), [Rating](/components/rating), [DatePicker and TimePicker](/components/date-time-picker)
- Navigation: [Tabs](/components/tabs), [Breadcrumbs](/components/breadcrumbs), [Drawer](/components/drawer), [StepProgress](/components/step-progress), [AppBar](/components/app-bar), [NavigationBar](/components/navigation-bar)
- Feedback: [Alert](/components/alert), [AppAlert](/components/app-alert), [Banner](/components/banner), [Toast](/components/toast), [Dialog](/components/dialog), [Snackbar](/components/snackbar), [ActivityIndicator](/components/activity-indicator), [ProgressBar](/components/progress-bar), [Skeleton](/components/skeleton), [Badge](/components/badge), [EmptyState](/components/empty-state)
- Overlays: [ActionSheet](/components/action-sheet), [BottomSheet](/components/bottom-sheet), [Tooltip and Popover](/components/tooltip), [Portal](/components/portal), [Backdrop](/components/backdrop)
- Surfaces: [Card](/components/card), [List](/components/list), [Accordion](/components/accordion), [Collapse](/components/collapse), [Avatar](/components/avatar), [Divider](/components/divider), [Image](/components/image), [DataTable](/components/data-table), [Carousel](/components/carousel), [Timeline](/components/timeline), [TreeView](/components/tree-view)
- Layout: [Box](/components/box), [Stack](/components/stack), [Grid](/components/grid), [BackgroundFill](/components/background-fill)
- Typography: [Text](/components/text)

## Hooks and utilities

- [useRestyle](/hooks/use-restyle)
- [useThemed](/hooks/use-themed)
- [BaseStyles](/utils/base-styles)
