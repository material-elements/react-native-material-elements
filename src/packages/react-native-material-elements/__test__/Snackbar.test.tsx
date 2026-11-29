import { AccessibilityInfo, DeviceEventEmitter, StyleSheet, View } from 'react-native';
import { HIDE_SNACK_BAR_MESSAGE, SHOW_SNACK_BAR_MESSAGE, Snackbar, snackbar, SnackbarProperties } from '../src';
import { act, render } from './test-utils';

describe('snackbar utils', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    jest.clearAllMocks();
  });

  afterEach(() => {
    jest.clearAllTimers();
  });

  it('should render with default props', () => {
    const { toJSON } = render(<Snackbar />);
    expect(toJSON()).toMatchSnapshot();
  });

  it('should called the snack bar show method with config', () => {
    snackbar.show({} as any);
    expect(DeviceEventEmitter.emit).toHaveBeenCalled();
  });

  it('should called the snack bar show method with snack properties config', () => {
    const config: SnackbarProperties = {
      message: 'Marked as read',
      showActionButton: true,
      shouldHideWhenClickedOnActionButton: false,
      type: 'warning',
    };
    snackbar.show(config);
    expect(DeviceEventEmitter.emit).toHaveBeenCalledTimes(1);
    expect(DeviceEventEmitter.emit).toHaveBeenCalledWith(SHOW_SNACK_BAR_MESSAGE, config);
  });

  it('should called the snack bar hide method', () => {
    snackbar.hide();
    expect(DeviceEventEmitter.emit).toHaveReturnedTimes(1);
    expect(DeviceEventEmitter.emit).toHaveBeenCalledWith(HIDE_SNACK_BAR_MESSAGE);
  });
});

describe('snackbar ios design', () => {
  let show: (config: SnackbarProperties) => void;

  beforeEach(() => {
    jest.useFakeTimers();
    jest.spyOn(DeviceEventEmitter, 'addListener').mockImplementation(((event: string, callback: typeof show) => {
      if (event === SHOW_SNACK_BAR_MESSAGE) {
        show = callback;
      }
      return { remove: jest.fn() };
    }) as any);
  });

  afterEach(() => {
    jest.clearAllTimers();
    jest.restoreAllMocks();
  });

  const config: SnackbarProperties = { message: 'Saved', type: 'success', showActionButton: true, actionButtonLabel: 'Undo' };
  const flatten = (style: unknown) => StyleSheet.flatten(style as any);

  it('should render a rounded system banner without the android elevation', () => {
    const { UNSAFE_getAllByType, getByText } = render(<Snackbar design="ios" />);
    act(() => show(config));

    const banner = UNSAFE_getAllByType(View).find(view => flatten(view.props.style)?.borderRadius === 14);

    expect(flatten(banner?.props.style)).toEqual(expect.objectContaining({ elevation: 0, backgroundColor: '#FFFFFF' }));
    expect(flatten(getByText('Saved').props.style)).toEqual(expect.objectContaining({ fontSize: 15, color: '#000000' }));
    expect(flatten(getByText('Undo').props.style)).toEqual(expect.objectContaining({ color: '#007AFF', fontWeight: '600' }));
  });

  it('should follow the ThemeProvider design and keep the material look when the prop says so', () => {
    const { UNSAFE_getAllByType, unmount } = render(<Snackbar />, { themeProps: { design: 'ios' } });
    act(() => show(config));
    expect(UNSAFE_getAllByType(View).some(view => flatten(view.props.style)?.borderRadius === 14)).toBe(true);
    unmount();

    const material = render(<Snackbar design="material" />, { themeProps: { design: 'ios' } });
    act(() => show(config));
    expect(material.UNSAFE_getAllByType(View).some(view => flatten(view.props.style)?.borderRadius === 14)).toBe(false);
  });
});

describe('Snackbar accessibility', () => {
  let show: (config: SnackbarProperties) => void;

  beforeEach(() => {
    jest.useFakeTimers();
    jest.spyOn(DeviceEventEmitter, 'addListener').mockImplementation(((event: string, callback: typeof show) => {
      if (event === SHOW_SNACK_BAR_MESSAGE) {
        show = callback;
      }
      return { remove: jest.fn() };
    }) as any);
    (AccessibilityInfo.announceForAccessibility as jest.Mock).mockClear();
  });

  afterEach(() => {
    jest.clearAllTimers();
    jest.restoreAllMocks();
  });

  it('should render an assertive alert and announce the message', () => {
    const { getByRole } = render(<Snackbar />);

    act(() => show({ message: 'Upload failed', type: 'error' }));

    expect(getByRole('alert').props.accessibilityLiveRegion).toBe('assertive');
    expect(AccessibilityInfo.announceForAccessibility).toHaveBeenCalledWith('Upload failed');
  });

  it('should not group the alert when it contains an action button', () => {
    const { UNSAFE_getAllByProps } = render(<Snackbar />);

    act(() => show({ message: 'Deleted', type: 'info', showActionButton: true, actionButtonLabel: 'Undo' }));

    expect(UNSAFE_getAllByProps({ accessibilityRole: 'alert' })[0].props.accessible).toBe(false);
  });
});
