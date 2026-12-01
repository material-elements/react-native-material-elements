import Accordion from './screens/Accordion';
import ActionSheet from './screens/ActionSheet';
import ActivityIndicator from './screens/ActivityIndicator';
import Alert from './screens/Alert';
import AppAlert from './screens/AppAlert';
import AppBar from './screens/AppBar';
import Autocomplete from './screens/Autocomplete';
import Avatar from './screens/Avatar';
import Backdrop from './screens/Backdrop';
import BackgroundFill from './screens/BackgroundFill';
import Badge from './screens/Badge';
import Banner from './screens/Banner';
import BottomSheet from './screens/BottomSheet';
import Box from './screens/Box';
import Breadcrumbs from './screens/Breadcrumbs';
import Button from './screens/Button';
import Card from './screens/Card';
import Carousel from './screens/Carousel';
import CheckBox from './screens/CheckBox';
import Chip from './screens/Chip';
import Collapse from './screens/Collapse';
import DataTable from './screens/DataTable';
import DateTimePicker from './screens/DateTimePicker';
import Dialog from './screens/Dialog';
import Divider from './screens/Divider';
import Drawer from './screens/Drawer';
import DropDown from './screens/DropDown';
import EmptyState from './screens/EmptyState';
import FormField from './screens/FormField';
import Fab from './screens/Fab';
import Grid from './screens/Grid';
import Image from './screens/Image';
import Link from './screens/Link';
import List from './screens/List';
import Menu from './screens/Menu';
import NavigationBar from './screens/NavigationBar';
import Pagination from './screens/Pagination';
import Portal from './screens/Portal';
import ProgressBar from './screens/ProgressBar';
import QuantityStepper from './screens/QuantityStepper';
import Radio from './screens/Radio';
import Rating from './screens/Rating';
import SearchBar from './screens/SearchBar';
import SegmentedControl from './screens/SegmentedControl';
import Skeleton from './screens/Skeleton';
import Slider from './screens/Slider';
import Snackbar from './screens/Snackbar';
import Stack from './screens/Stack';
import StepProgress from './screens/StepProgress';
import Switch from './screens/Switch';
import Tabs from './screens/Tabs';
import Text from './screens/Text';
import TextField from './screens/TextField';
import Timeline from './screens/Timeline';
import Toast from './screens/Toast';
import ToggleButtonGroup from './screens/ToggleButtonGroup';
import Tooltip from './screens/Tooltip';
import TreeView from './screens/TreeView';
import { GalleryEntry } from './types';

/** Every component screen of the gallery. Keep `id` in sync with the e2e spec file name (`e2e/specs/<id>.e2e.ts`). */
export const registry: GalleryEntry[] = [
  { id: 'button', title: 'Button', group: 'Actions', Screen: Button },
  { id: 'fab', title: 'Fab', group: 'Actions', Screen: Fab },
  { id: 'link', title: 'Link', group: 'Actions', Screen: Link },
  { id: 'chip', title: 'Chip', group: 'Actions', Screen: Chip },
  { id: 'menu', title: 'Menu', group: 'Actions', Screen: Menu },
  { id: 'drop-down', title: 'DropDown', group: 'Actions', Screen: DropDown },
  { id: 'segmented-control', title: 'SegmentedControl', group: 'Actions', Screen: SegmentedControl },
  { id: 'quantity-stepper', title: 'QuantityStepper', group: 'Actions', Screen: QuantityStepper },
  { id: 'pagination', title: 'Pagination', group: 'Actions', Screen: Pagination },
  { id: 'toggle-button-group', title: 'ToggleButtonGroup', group: 'Actions', Screen: ToggleButtonGroup },
  { id: 'text-field', title: 'TextField', group: 'Inputs', Screen: TextField },
  { id: 'form-field', title: 'FormField', group: 'Inputs', Screen: FormField },
  { id: 'search-bar', title: 'SearchBar', group: 'Inputs', Screen: SearchBar },
  { id: 'autocomplete', title: 'Autocomplete', group: 'Inputs', Screen: Autocomplete },
  { id: 'switch', title: 'Switch', group: 'Inputs', Screen: Switch },
  { id: 'check-box', title: 'CheckBox', group: 'Inputs', Screen: CheckBox },
  { id: 'radio', title: 'Radio', group: 'Inputs', Screen: Radio },
  { id: 'slider', title: 'Slider', group: 'Inputs', Screen: Slider },
  { id: 'rating', title: 'Rating', group: 'Inputs', Screen: Rating },
  { id: 'date-time-picker', title: 'DatePicker / TimePicker', group: 'Inputs', Screen: DateTimePicker },
  { id: 'tabs', title: 'Tabs', group: 'Navigation', Screen: Tabs },
  { id: 'breadcrumbs', title: 'Breadcrumbs', group: 'Navigation', Screen: Breadcrumbs },
  { id: 'drawer', title: 'Drawer', group: 'Navigation', Screen: Drawer },
  { id: 'step-progress', title: 'StepProgress', group: 'Navigation', Screen: StepProgress },
  { id: 'app-bar', title: 'AppBar', group: 'Navigation', Screen: AppBar },
  { id: 'navigation-bar', title: 'NavigationBar', group: 'Navigation', Screen: NavigationBar },
  { id: 'alert', title: 'Alert', group: 'Feedback', Screen: Alert },
  { id: 'app-alert', title: 'AppAlert', group: 'Feedback', Screen: AppAlert },
  { id: 'banner', title: 'Banner', group: 'Feedback', Screen: Banner },
  { id: 'toast', title: 'Toast', group: 'Feedback', Screen: Toast },
  { id: 'snackbar', title: 'Snackbar', group: 'Feedback', Screen: Snackbar },
  { id: 'dialog', title: 'Dialog', group: 'Feedback', Screen: Dialog },
  { id: 'activity-indicator', title: 'ActivityIndicator', group: 'Feedback', Screen: ActivityIndicator },
  { id: 'progress-bar', title: 'ProgressBar', group: 'Feedback', Screen: ProgressBar },
  { id: 'skeleton', title: 'Skeleton', group: 'Feedback', Screen: Skeleton },
  { id: 'empty-state', title: 'EmptyState', group: 'Feedback', Screen: EmptyState },
  { id: 'badge', title: 'Badge', group: 'Feedback', Screen: Badge },
  { id: 'action-sheet', title: 'ActionSheet', group: 'Overlays', Screen: ActionSheet },
  { id: 'bottom-sheet', title: 'BottomSheet', group: 'Overlays', Screen: BottomSheet },
  { id: 'tooltip', title: 'Tooltip / Popover', group: 'Overlays', Screen: Tooltip },
  { id: 'portal', title: 'Portal', group: 'Overlays', Screen: Portal },
  { id: 'backdrop', title: 'Backdrop', group: 'Overlays', Screen: Backdrop },
  { id: 'card', title: 'Card', group: 'Surfaces', Screen: Card },
  { id: 'carousel', title: 'Carousel', group: 'Surfaces', Screen: Carousel },
  { id: 'list', title: 'List', group: 'Surfaces', Screen: List },
  { id: 'accordion', title: 'Accordion', group: 'Surfaces', Screen: Accordion },
  { id: 'collapse', title: 'Collapse', group: 'Surfaces', Screen: Collapse },
  { id: 'avatar', title: 'Avatar', group: 'Surfaces', Screen: Avatar },
  { id: 'divider', title: 'Divider', group: 'Surfaces', Screen: Divider },
  { id: 'image', title: 'Image', group: 'Surfaces', Screen: Image },
  { id: 'data-table', title: 'DataTable', group: 'Surfaces', Screen: DataTable },
  { id: 'timeline', title: 'Timeline', group: 'Surfaces', Screen: Timeline },
  { id: 'tree-view', title: 'TreeView', group: 'Surfaces', Screen: TreeView },
  { id: 'text', title: 'Text', group: 'Typography', Screen: Text },
  { id: 'box', title: 'Box / Container', group: 'Layout', Screen: Box },
  { id: 'stack', title: 'Stack', group: 'Layout', Screen: Stack },
  { id: 'grid', title: 'Grid / FlatGrid', group: 'Layout', Screen: Grid },
  { id: 'background-fill', title: 'BackgroundFill', group: 'Layout', Screen: BackgroundFill },
];
