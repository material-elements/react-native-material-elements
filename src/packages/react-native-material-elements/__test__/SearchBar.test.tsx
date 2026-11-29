import React from 'react';
import { I18nManager, StyleSheet, TextInput } from 'react-native';
import { SearchBar, gray, primary } from '../src';
import { act, configure, fireEvent, render } from './test-utils';

// the icons and the collapsed cancel button are hidden from accessibility on purpose
configure({ defaultIncludeHiddenElements: true });

const flat = (element: { props: { style?: unknown } }) => StyleSheet.flatten(element.props.style as never) as Record<string, any>;

describe('SearchBar Component', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.clearAllTimers();
    jest.useRealTimers();
  });

  it('should render the search icon, the input and the default placeholder', () => {
    const { getByTestId, getByPlaceholderText } = render(<SearchBar />);

    expect(getByTestId('search-bar').props.accessibilityRole).toBe('search');
    expect(getByTestId('search-bar-icon')).toBeTruthy();
    expect(getByPlaceholderText('Search')).toBe(getByTestId('search-bar-input'));
    expect(getByTestId('search-bar-input').props.accessibilityLabel).toBe('Search');
  });

  it('should forward the ref to the text input', () => {
    const ref = React.createRef<TextInput>();
    render(<SearchBar ref={ref} />);

    expect(ref.current).toBeTruthy();
  });

  it('should apply placeholder, autoFocus and extra TextInput props', () => {
    const { getByTestId } = render(<SearchBar placeholder="Find a song" autoFocus maxLength={10} />);
    const input = getByTestId('search-bar-input');

    expect(input.props.placeholder).toBe('Find a song');
    expect(input.props.autoFocus).toBe(true);
    expect(input.props.maxLength).toBe(10);
    expect(input.props.returnKeyType).toBe('search');
  });

  it('should work uncontrolled and report the text changes', () => {
    const onChangeText = jest.fn();
    const { getByTestId } = render(<SearchBar defaultValue="ab" onChangeText={onChangeText} />);
    const input = getByTestId('search-bar-input');
    expect(input.props.value).toBe('ab');

    fireEvent.changeText(input, 'abc');

    expect(onChangeText).toHaveBeenCalledWith('abc');
    expect(getByTestId('search-bar-input').props.value).toBe('abc');
  });

  it('should be controlled by the value prop', () => {
    const onChangeText = jest.fn();
    const { getByTestId, rerender } = render(<SearchBar value="one" onChangeText={onChangeText} />);

    fireEvent.changeText(getByTestId('search-bar-input'), 'two');
    expect(onChangeText).toHaveBeenCalledWith('two');
    expect(getByTestId('search-bar-input').props.value).toBe('one');

    rerender(<SearchBar value="two" onChangeText={onChangeText} />);
    expect(getByTestId('search-bar-input').props.value).toBe('two');
  });

  it('should call onSubmit with the submitted text', () => {
    const onSubmit = jest.fn();
    const { getByTestId } = render(<SearchBar value="query" onSubmit={onSubmit} />);

    fireEvent(getByTestId('search-bar-input'), 'submitEditing', { nativeEvent: { text: 'query' } });

    expect(onSubmit).toHaveBeenCalledWith('query');
  });

  it('should fall back to the current text when the submit event has none', () => {
    const onSubmit = jest.fn();
    const { getByTestId } = render(<SearchBar value="current" onSubmit={onSubmit} />);

    fireEvent(getByTestId('search-bar-input'), 'submitEditing', { nativeEvent: {} });

    expect(onSubmit).toHaveBeenCalledWith('current');
  });

  it('should not throw when submitting without an onSubmit handler', () => {
    const { getByTestId } = render(<SearchBar />);

    expect(() => fireEvent(getByTestId('search-bar-input'), 'submitEditing', { nativeEvent: { text: 'a' } })).not.toThrow();
  });

  describe('clear button', () => {
    it('should only be visible when there is text', () => {
      const { getByTestId, queryByTestId } = render(<SearchBar />);
      expect(queryByTestId('search-bar-clear-button')).toBeNull();

      fireEvent.changeText(getByTestId('search-bar-input'), 'a');

      expect(getByTestId('search-bar-clear-button').props.accessibilityRole).toBe('button');
    });

    it('should clear the text, refocus the input and call onClear', () => {
      const onChangeText = jest.fn();
      const onClear = jest.fn();
      const focus = jest.spyOn(TextInput.prototype as any, 'focus').mockImplementation(() => undefined);
      const { getByTestId, queryByTestId } = render(
        <SearchBar defaultValue="hello" onChangeText={onChangeText} onClear={onClear} />,
      );

      fireEvent.press(getByTestId('search-bar-clear-button'));

      expect(onChangeText).toHaveBeenCalledWith('');
      expect(onClear).toHaveBeenCalledTimes(1);
      expect(getByTestId('search-bar-input').props.value).toBe('');
      expect(queryByTestId('search-bar-clear-button')).toBeNull();
      focus.mockRestore();
    });

    it('should not clear a controlled value by itself, nor render when disabled', () => {
      const onChangeText = jest.fn();
      const { getByTestId, rerender, queryByTestId } = render(<SearchBar value="keep" onChangeText={onChangeText} />);

      fireEvent.press(getByTestId('search-bar-clear-button'));
      expect(onChangeText).toHaveBeenCalledWith('');
      expect(getByTestId('search-bar-input').props.value).toBe('keep');

      rerender(<SearchBar value="keep" disabled />);
      expect(queryByTestId('search-bar-clear-button')).toBeNull();
    });
  });

  describe('loading', () => {
    it('should show the spinner only while loading', () => {
      const { getByTestId, queryByTestId, rerender } = render(<SearchBar />);
      expect(queryByTestId('search-bar-loading')).toBeNull();

      rerender(<SearchBar loading />);
      expect(getByTestId('search-bar-loading')).toBeTruthy();
    });

    it('should keep the clear button next to the spinner', () => {
      const { getByTestId } = render(<SearchBar loading value="a" />);

      expect(getByTestId('search-bar-loading')).toBeTruthy();
      expect(getByTestId('search-bar-clear-button')).toBeTruthy();
    });
  });

  describe('cancel button', () => {
    const settle = () =>
      act(() => {
        jest.advanceTimersByTime(500);
      });

    it('should be rendered in iOS design but hidden until the input is focused', () => {
      const { getByTestId } = render(<SearchBar design="ios" />);
      const container = getByTestId('search-bar-cancel-container');

      expect(container.props.pointerEvents).toBe('none');
      expect(container.props.accessibilityElementsHidden).toBe(true);
      expect(getByTestId('search-bar-cancel-button').props.accessibilityState).toEqual(
        expect.objectContaining({ disabled: true }),
      );
    });

    it('should slide in on focus using the measured width', () => {
      const { getByTestId, getByText } = render(<SearchBar design="ios" />);
      fireEvent(getByTestId('search-bar-input'), 'focus');
      fireEvent(getByTestId('search-bar-cancel-button'), 'layout', {
        nativeEvent: { layout: { x: 0, y: 0, width: 80, height: 36 } },
      });
      settle();
      const container = getByTestId('search-bar-cancel-container');
      expect(container.props.pointerEvents).toBe('auto');
      expect(flat(container)).toEqual(expect.objectContaining({ width: 80, opacity: 1 }));
      expect(getByText('Cancel')).toBeTruthy();
    });

    it('should clear the text, blur and call onCancel when pressed', () => {
      const onCancel = jest.fn();
      const onChangeText = jest.fn();
      const blur = jest.spyOn(TextInput.prototype as any, 'blur').mockImplementation(() => undefined);
      const { getByTestId } = render(
        <SearchBar design="ios" defaultValue="abc" onCancel={onCancel} onChangeText={onChangeText} />,
      );
      fireEvent(getByTestId('search-bar-input'), 'focus');
      settle();

      fireEvent.press(getByTestId('search-bar-cancel-button'));
      settle();

      expect(onChangeText).toHaveBeenCalledWith('');
      expect(onCancel).toHaveBeenCalledTimes(1);
      expect(getByTestId('search-bar-input').props.value).toBe('');
      expect(getByTestId('search-bar-cancel-container').props.pointerEvents).toBe('none');
      blur.mockRestore();
    });

    it('should not call onChangeText when cancelling an empty field', () => {
      const onChangeText = jest.fn();
      const { getByTestId } = render(<SearchBar design="ios" onChangeText={onChangeText} />);
      fireEvent(getByTestId('search-bar-input'), 'focus');
      settle();

      fireEvent.press(getByTestId('search-bar-cancel-button'));

      expect(onChangeText).not.toHaveBeenCalled();
    });

    it('should stay visible after blur while there is text and hide after blur when empty', () => {
      const { getByTestId } = render(<SearchBar design="ios" defaultValue="abc" />);
      const input = getByTestId('search-bar-input');
      const container = () => getByTestId('search-bar-cancel-container');

      fireEvent(input, 'focus');
      fireEvent(input, 'blur');
      expect(container().props.pointerEvents).toBe('auto');

      fireEvent.changeText(input, '');
      fireEvent(input, 'blur');
      expect(container().props.pointerEvents).toBe('none');
    });

    it('should forward onFocus and onBlur', () => {
      const onFocus = jest.fn();
      const onBlur = jest.fn();
      const { getByTestId } = render(<SearchBar onFocus={onFocus} onBlur={onBlur} />);

      fireEvent(getByTestId('search-bar-input'), 'focus');
      fireEvent(getByTestId('search-bar-input'), 'blur');

      expect(onFocus).toHaveBeenCalledTimes(1);
      expect(onBlur).toHaveBeenCalledTimes(1);
    });

    it('should be opt-in in Material design and opt-out in iOS design', () => {
      const { queryByTestId, rerender } = render(<SearchBar />);
      expect(queryByTestId('search-bar-cancel-button')).toBeNull();

      rerender(<SearchBar showCancelButton cancelText="Close" />);
      expect(queryByTestId('search-bar-cancel-button')?.props.accessibilityLabel).toBe('Close');

      rerender(<SearchBar design="ios" showCancelButton={false} />);
      expect(queryByTestId('search-bar-cancel-button')).toBeNull();
    });
  });

  describe('disabled', () => {
    it('should make the input not editable and dim the field', () => {
      const { getByTestId } = render(<SearchBar disabled />);

      expect(getByTestId('search-bar-input').props.editable).toBe(false);
      expect(flat(getByTestId('search-bar-field')).opacity).toBe(0.38);
    });

    it('should dim the iOS field with the iOS opacity', () => {
      const { getByTestId } = render(<SearchBar design="ios" disabled />);

      expect(flat(getByTestId('search-bar-field')).opacity).toBe(0.4);
    });
  });

  describe('styling', () => {
    it('should use a custom testID for every element', () => {
      const { getByTestId } = render(<SearchBar testID="find" value="a" loading showCancelButton />);

      ['find', 'find-input', 'find-icon', 'find-clear-button', 'find-loading', 'find-cancel-button'].forEach(id =>
        expect(getByTestId(id)).toBeTruthy(),
      );
    });

    it('should apply style, sx, fieldStyle and inputStyle', () => {
      const { getByTestId } = render(
        <SearchBar
          style={{ backgroundColor: 'pink' }}
          sx={{ m: 4 }}
          fieldStyle={{ borderWidth: 2 }}
          inputStyle={{ letterSpacing: 1 }}
        />,
      );

      expect(flat(getByTestId('search-bar'))).toEqual(expect.objectContaining({ backgroundColor: 'pink', margin: 4 }));
      expect(flat(getByTestId('search-bar-field')).borderWidth).toBe(2);
      expect(flat(getByTestId('search-bar-input')).letterSpacing).toBe(1);
    });

    it.each(['v1', 'v2', 'v3', 'v4', 'v5'] as const)('should render in dark mode with theme version %s', themeVersion => {
      const { getByTestId } = render(<SearchBar value="a" loading showCancelButton />, {
        themeProps: { themeVersion, mode: 'dark' },
      });

      expect(getByTestId('search-bar-input')).toBeTruthy();
    });
  });

  describe('design', () => {
    it('should render the Material pill with the theme colors', () => {
      const { getByTestId } = render(<SearchBar />);
      const field = flat(getByTestId('search-bar-field'));
      const input = getByTestId('search-bar-input');

      expect(field).toEqual(expect.objectContaining({ height: 48, borderRadius: 24, backgroundColor: gray[100], elevation: 1 }));
      expect(flat(input)).toEqual(expect.objectContaining({ color: gray[900], fontSize: 16 }));
      expect(input.props.selectionColor).toBe(primary[500]);
      expect(input.props.placeholderTextColor).toBe(gray[500]);
    });

    it('should render the iOS rounded gray 36pt field', () => {
      const { getByTestId } = render(<SearchBar design="ios" value="a" />);
      const field = flat(getByTestId('search-bar-field'));

      expect(field).toEqual(expect.objectContaining({ height: 36, borderRadius: 10, backgroundColor: 'rgba(118,118,128,0.12)' }));
      expect(field.elevation).toBeUndefined();
      expect(flat(getByTestId('search-bar-input'))).toEqual(expect.objectContaining({ color: '#000000', fontSize: 17 }));
      expect(getByTestId('search-bar-input').props.selectionColor).toBe('#007AFF');
    });

    it('should use the iOS dark colors', () => {
      const { getByTestId } = render(<SearchBar design="ios" />, { themeProps: { mode: 'dark' } });

      expect(flat(getByTestId('search-bar-input')).color).toBe('#FFFFFF');
      expect(flat(getByTestId('search-bar-field')).backgroundColor).toBe('rgba(118,118,128,0.24)');
    });

    it('should dim a pressed iOS clear button', () => {
      const { getByTestId } = render(<SearchBar design="ios" value="a" />);

      fireEvent(getByTestId('search-bar-clear-button'), 'responderGrant', { nativeEvent: {}, persist: jest.fn() });
      act(() => {
        jest.advanceTimersByTime(200);
      });

      expect(flat(getByTestId('search-bar-clear-button')).opacity).toBe(0.3);
    });

    it('should resolve the design from the ThemeProvider and let the prop win', () => {
      const { getByTestId } = render(
        <>
          <SearchBar testID="themed" />
          <SearchBar testID="material" design="material" />
        </>,
        { themeProps: { design: 'ios' } },
      );

      expect(flat(getByTestId('themed-field')).height).toBe(36);
      expect(flat(getByTestId('material-field')).height).toBe(48);
    });
  });
});

describe('SearchBar accessibility and RTL', () => {
  // isRTL is a plain value in the RN mock, expose it as a getter so it can be spied on
  beforeAll(() => {
    Object.defineProperty(I18nManager, 'isRTL', { get: () => false, configurable: true });
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('should expose the disabled and busy state on the input', () => {
    const { getByTestId } = render(<SearchBar disabled loading />);

    expect(getByTestId('search-bar-input').props.accessibilityState).toMatchObject({ disabled: true, busy: true });
    expect(getByTestId('search-bar-loading').props.accessibilityLabel).toBe('Loading');
  });

  it('should give the clear button a 44px touch target', () => {
    const { getByTestId } = render(<SearchBar defaultValue="abc" />);

    expect(getByTestId('search-bar-clear-button').props.hitSlop).toBe(14);
  });

  it('should mirror the search icon in RTL', () => {
    jest.spyOn(I18nManager, 'isRTL', 'get').mockReturnValue(true);
    const { getByTestId } = render(<SearchBar />);

    expect(StyleSheet.flatten(getByTestId('search-bar-icon').props.style)).toMatchObject({ transform: [{ scaleX: -1 }] });
  });
});
