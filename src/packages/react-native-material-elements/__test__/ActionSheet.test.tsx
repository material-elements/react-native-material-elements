import React from 'react';
import { Modal, StyleSheet, Text as RNText, View } from 'react-native';
import { ActionSheet, ActionSheetOption } from '../src';
import { act, fireEvent, render } from './test-utils';

const flatten = (style: unknown) => StyleSheet.flatten(style as any) ?? {};

const makeOptions = (): ActionSheetOption[] => [
  { label: 'Share', onPress: jest.fn() },
  { label: 'Delete', onPress: jest.fn(), destructive: true },
  { label: 'Archive', onPress: jest.fn(), disabled: true },
];

describe('ActionSheet', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.clearAllTimers();
    jest.useRealTimers();
  });

  it('should render nothing while hidden', () => {
    const { queryByTestId } = render(<ActionSheet visible={false} options={makeOptions()} />);
    expect(queryByTestId('action-sheet')).toBeNull();
  });

  it('should render the title, message and options when visible', () => {
    const { getByText, getByTestId } = render(
      <ActionSheet visible title="Photo" message="Choose an action" options={makeOptions()} testID="sheet" />,
    );

    expect(getByText('Photo')).toBeTruthy();
    expect(getByText('Choose an action')).toBeTruthy();
    expect(getByText('Share')).toBeTruthy();
    expect(getByTestId('sheet-option-1')).toBeTruthy();
    expect(getByTestId('sheet-root').props.accessibilityViewIsModal).toBe(true);
  });

  it('should call onClose and then the option onPress', () => {
    const order: string[] = [];
    const onClose = jest.fn(() => order.push('close'));
    const options = [{ label: 'Share', onPress: jest.fn(() => order.push('press')) }];
    const { getByText } = render(<ActionSheet visible onClose={onClose} options={options} />);

    fireEvent.press(getByText('Share'));

    expect(order).toEqual(['close', 'press']);
  });

  it('should not close on option press when closeOnOptionPress is false', () => {
    const onClose = jest.fn();
    const options = makeOptions();
    const { getByText } = render(<ActionSheet visible onClose={onClose} closeOnOptionPress={false} options={options} />);

    fireEvent.press(getByText('Share'));

    expect(options[0].onPress).toHaveBeenCalledTimes(1);
    expect(onClose).not.toHaveBeenCalled();
  });

  it('should ignore presses on a disabled option', () => {
    const onClose = jest.fn();
    const options = makeOptions();
    const { getByTestId } = render(<ActionSheet visible onClose={onClose} options={options} />);

    fireEvent.press(getByTestId('action-sheet-option-2'));

    expect(options[2].onPress).not.toHaveBeenCalled();
    expect(onClose).not.toHaveBeenCalled();
    expect(getByTestId('action-sheet-option-2').props.accessibilityState).toEqual({ disabled: true });
  });

  it('should render an option without onPress and an icon', () => {
    const onClose = jest.fn();
    const { getByText, getByTestId } = render(
      <ActionSheet
        visible
        onClose={onClose}
        options={[{ label: 'Info', icon: <RNText>icon</RNText>, testID: 'custom-option' }]}
      />,
    );

    expect(getByText('icon')).toBeTruthy();
    fireEvent.press(getByTestId('custom-option'));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('should render only the header and cancel without options', () => {
    const { getByText, queryByTestId } = render(<ActionSheet visible design="ios" title="Nothing here" options={[]} />);

    expect(getByText('Nothing here')).toBeTruthy();
    expect(getByText('Cancel')).toBeTruthy();
    expect(queryByTestId('action-sheet-option-0')).toBeNull();
  });

  it('should render without options and without a header', () => {
    const { toJSON } = render(<ActionSheet visible />);
    expect(toJSON()).toBeTruthy();
  });

  describe('dismissal', () => {
    it('should call onClose when the backdrop is pressed', () => {
      const onClose = jest.fn();
      const { getByTestId } = render(<ActionSheet visible onClose={onClose} options={makeOptions()} />);

      fireEvent.press(getByTestId('action-sheet-backdrop'));

      expect(onClose).toHaveBeenCalledTimes(1);
    });

    it('should ignore the backdrop when dismissOnBackdropPress is false', () => {
      const onClose = jest.fn();
      const { getByTestId } = render(
        <ActionSheet visible onClose={onClose} dismissOnBackdropPress={false} options={makeOptions()} />,
      );

      fireEvent.press(getByTestId('action-sheet-backdrop'));

      expect(onClose).not.toHaveBeenCalled();
    });

    it('should call onClose on the hardware back button', () => {
      const onClose = jest.fn();
      const { UNSAFE_getByType } = render(<ActionSheet visible onClose={onClose} />);

      act(() => UNSAFE_getByType(Modal).props.onRequestClose());

      expect(onClose).toHaveBeenCalledTimes(1);
    });

    it('should not throw without onClose', () => {
      const { getByTestId } = render(<ActionSheet visible options={makeOptions()} />);
      expect(() => fireEvent.press(getByTestId('action-sheet-backdrop'))).not.toThrow();
    });

    it('should unmount the modal after the exit animation', () => {
      const { rerender, queryByTestId } = render(<ActionSheet visible options={makeOptions()} />);
      expect(queryByTestId('action-sheet')).toBeTruthy();

      rerender(<ActionSheet visible={false} options={makeOptions()} />);
      act(() => {
        jest.runAllTimers();
      });

      expect(queryByTestId('action-sheet')).toBeNull();
    });

    it('should show the sheet when visible turns true', () => {
      const { rerender, queryByTestId } = render(<ActionSheet visible={false} options={makeOptions()} />);

      rerender(<ActionSheet visible options={makeOptions()} />);
      act(() => {
        jest.runAllTimers();
      });

      expect(queryByTestId('action-sheet')).toBeTruthy();
    });
  });

  describe('cancel action', () => {
    it('should hide the cancel action by default in the material design', () => {
      const { queryByText } = render(<ActionSheet visible options={makeOptions()} />);
      expect(queryByText('Cancel')).toBeNull();
    });

    it('should show the cancel action by default in the iOS design and close on press', () => {
      const onClose = jest.fn();
      const { getByTestId } = render(<ActionSheet visible design="ios" onClose={onClose} options={makeOptions()} />);

      fireEvent.press(getByTestId('action-sheet-cancel'));

      expect(onClose).toHaveBeenCalledTimes(1);
    });

    it('should show a custom cancel label when showCancel is set in the material design', () => {
      const { getByText } = render(<ActionSheet visible showCancel cancelLabel="Dismiss" options={makeOptions()} />);
      expect(getByText('Dismiss')).toBeTruthy();
    });

    it('should hide the cancel action in the iOS design when showCancel is false', () => {
      const { queryByText } = render(<ActionSheet visible design="ios" showCancel={false} options={makeOptions()} />);
      expect(queryByText('Cancel')).toBeNull();
    });
  });

  describe('design', () => {
    const hasRoundedGroup = (view: ReturnType<typeof render>) =>
      view.UNSAFE_getAllByType(View).some(node => flatten(node.props.style).borderRadius === 14);

    it('should render the Material bottom sheet by default', () => {
      const view = render(<ActionSheet visible title="Title" options={makeOptions()} />);

      expect(flatten(view.getByTestId('action-sheet').props.style)).toMatchObject({
        borderTopLeftRadius: 28,
        borderTopRightRadius: 28,
      });
      expect(hasRoundedGroup(view)).toBe(false);
      expect(flatten(view.getByText('Delete').props.style).color).toBe('#F44336');
    });

    it('should render the iOS action sheet with the design prop', () => {
      const view = render(<ActionSheet visible design="ios" title="Title" options={makeOptions()} />);

      expect(hasRoundedGroup(view)).toBe(true);
      expect(flatten(view.getByText('Delete').props.style).color).toBe('#FF3B30');
      expect(flatten(view.getByText('Share').props.style).color).toBe('#007AFF');
      expect(flatten(view.getByText('Cancel').props.style).fontWeight).toBe('600');
    });

    it('should use the ThemeProvider design', () => {
      const view = render(<ActionSheet visible options={makeOptions()} />, { themeProps: { design: 'ios' } });
      expect(hasRoundedGroup(view)).toBe(true);
    });

    it('should let the design prop win over the ThemeProvider design', () => {
      const view = render(<ActionSheet visible design="material" options={makeOptions()} />, { themeProps: { design: 'ios' } });
      expect(hasRoundedGroup(view)).toBe(false);
    });

    it('should use the iOS dark colors in dark mode', () => {
      const view = render(<ActionSheet visible design="ios" options={makeOptions()} />, { themeProps: { mode: 'dark' } });
      expect(flatten(view.getByText('Delete').props.style).color).toBe('#FF453A');
    });

    it.each(['v1', 'v2', 'v3', 'v4', 'v5'] as const)('should render the theme version %s in light and dark mode', version => {
      (['light', 'dark'] as const).forEach(mode => {
        const view = render(<ActionSheet visible title="Title" showCancel options={makeOptions()} />, {
          themeProps: { themeVersion: version, mode },
        });
        expect(view.getByTestId('action-sheet')).toBeTruthy();
        view.unmount();
      });
    });
  });

  describe('styling', () => {
    it('should apply style, sx, extra view props and the ref to the sheet', () => {
      const ref = React.createRef<View>();
      const { getByTestId } = render(
        <ActionSheet
          visible
          ref={ref}
          style={{ marginTop: 3 }}
          sx={{ p: 4 }}
          accessibilityLabel="Photo actions"
          options={makeOptions()}
        />,
      );

      const sheet = getByTestId('action-sheet');
      expect(flatten(sheet.props.style)).toMatchObject({ marginTop: 3, padding: 4 });
      expect(sheet.props.accessibilityLabel).toBe('Photo actions');
      expect(ref.current).toBeTruthy();
    });

    it('should measure the sheet height on layout', () => {
      const { getByTestId, UNSAFE_getAllByType } = render(<ActionSheet visible options={makeOptions()} />);
      const animated = UNSAFE_getAllByType(View).find(node => node.props.onLayout);

      act(() => animated?.props.onLayout({ nativeEvent: { layout: { height: 240 } } }));

      expect(getByTestId('action-sheet')).toBeTruthy();
    });
  });
});
