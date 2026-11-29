import React from 'react';
import { AccessibilityInfo, StyleSheet, Text as RnText, View } from 'react-native';
import { Autocomplete, primary } from '../src';
import { act, fireEvent, render } from './test-utils';

const flat = (element: { props: { style?: unknown } }) => StyleSheet.flatten(element.props.style as never) as Record<string, any>;

const fruits = ['Apple', 'Apricot', 'Banana', 'Blueberry', 'Cherry'];

type Country = { label: string; code: string };
const countries: Country[] = [
  { label: 'India', code: 'IN' },
  { label: 'Indonesia', code: 'ID' },
  { label: 'Iceland', code: 'IS' },
];

const focus = (input: Parameters<typeof fireEvent>[0]) => fireEvent(input, 'focus');

describe('Autocomplete Component', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    jest.spyOn(AccessibilityInfo, 'isReduceMotionEnabled').mockReturnValue(new Promise(() => undefined));
  });

  afterEach(() => {
    act(() => {
      jest.runOnlyPendingTimers();
    });
    jest.restoreAllMocks();
    jest.clearAllTimers();
    jest.useRealTimers();
  });

  it('should render a collapsed combobox until the input gets focus', () => {
    const { getByTestId, queryByTestId } = render(<Autocomplete options={fruits} placeholder="Fruit" />);

    expect(getByTestId('autocomplete-input').props.accessibilityRole).toBe('combobox');
    expect(getByTestId('autocomplete-input').props.accessibilityState).toEqual(expect.objectContaining({ expanded: false }));
    expect(queryByTestId('autocomplete-list')).toBeNull();

    focus(getByTestId('autocomplete-input'));
    expect(getByTestId('autocomplete-list')).toBeTruthy();
    expect(getByTestId('autocomplete-input').props.accessibilityState).toEqual(expect.objectContaining({ expanded: true }));
    expect(getByTestId('autocomplete-option-4')).toBeTruthy();
  });

  it('should forward the ref and let consumer accessibility props win on the input', () => {
    const ref = React.createRef<View>();
    const { getByTestId } = render(
      <Autocomplete ref={ref} options={fruits} accessibilityLabel="Pick a fruit" accessibilityRole="search" />,
    );

    expect(ref.current).toBeInstanceOf(View);
    expect(getByTestId('autocomplete-input').props.accessibilityLabel).toBe('Pick a fruit');
    expect(getByTestId('autocomplete-input').props.accessibilityRole).toBe('search');
  });

  it('should not open on focus when openOnFocus is false, but open when typing', () => {
    const { getByTestId, queryByTestId } = render(<Autocomplete options={fruits} openOnFocus={false} />);

    focus(getByTestId('autocomplete-input'));
    expect(queryByTestId('autocomplete-list')).toBeNull();

    fireEvent.changeText(getByTestId('autocomplete-input'), 'b');
    expect(getByTestId('autocomplete-list')).toBeTruthy();
  });

  it('should filter the options case-insensitively while typing', () => {
    const onInputChange = jest.fn();
    const { getByTestId, queryByTestId, getByLabelText } = render(
      <Autocomplete options={fruits} onInputChange={onInputChange} />,
    );

    fireEvent.changeText(getByTestId('autocomplete-input'), 'AP');

    expect(onInputChange).toHaveBeenCalledWith('AP', 'input');
    expect(getByLabelText('Apple')).toBeTruthy();
    expect(getByLabelText('Apricot')).toBeTruthy();
    expect(queryByTestId('autocomplete-option-2')).toBeNull();
  });

  it('should select an option: fill the input, close the list and report it', () => {
    const onSelect = jest.fn();
    const onChange = jest.fn();
    const onInputChange = jest.fn();
    const { getByTestId, queryByTestId } = render(
      <Autocomplete options={fruits} onSelect={onSelect} onChange={onChange} onInputChange={onInputChange} />,
    );

    focus(getByTestId('autocomplete-input'));
    fireEvent.press(getByTestId('autocomplete-option-2'));

    expect(onSelect).toHaveBeenCalledWith('Banana', 2);
    expect(onChange).toHaveBeenCalledWith('Banana');
    expect(onInputChange).toHaveBeenCalledWith('Banana', 'select');
    expect(getByTestId('autocomplete-input').props.value).toBe('Banana');
    expect(queryByTestId('autocomplete-list')).toBeNull();
  });

  it('should keep the list open until the delayed blur closes it, and let a press cancel the close', () => {
    const { getByTestId, queryByTestId } = render(<Autocomplete options={fruits} />);

    focus(getByTestId('autocomplete-input'));
    fireEvent(getByTestId('autocomplete-input'), 'blur');
    expect(getByTestId('autocomplete-list')).toBeTruthy();

    act(() => {
      jest.advanceTimersByTime(200);
    });
    expect(queryByTestId('autocomplete-list')).toBeNull();

    focus(getByTestId('autocomplete-input'));
    fireEvent(getByTestId('autocomplete-input'), 'blur');
    fireEvent.press(getByTestId('autocomplete-option-0'));
    act(() => {
      jest.advanceTimersByTime(200);
    });
    expect(getByTestId('autocomplete-input').props.value).toBe('Apple');
  });

  it('should show every option again when the text is the label of the selected option', () => {
    const { getByTestId } = render(<Autocomplete options={fruits} defaultValue="Banana" />);

    expect(getByTestId('autocomplete-input').props.value).toBe('Banana');
    focus(getByTestId('autocomplete-input'));
    expect(getByTestId('autocomplete-option-4')).toBeTruthy();
    expect(getByTestId('autocomplete-option-2').props.accessibilityState).toEqual(expect.objectContaining({ selected: true }));
  });

  it('should support controlled value and inputValue', () => {
    const onInputChange = jest.fn();
    const onSelect = jest.fn();
    const { getByTestId, rerender } = render(
      <Autocomplete options={fruits} value={null} inputValue="ch" onInputChange={onInputChange} onSelect={onSelect} />,
    );

    focus(getByTestId('autocomplete-input'));
    expect(getByTestId('autocomplete-option-0').props.accessibilityLabel).toBe('Cherry');

    fireEvent.changeText(getByTestId('autocomplete-input'), 'chx');
    expect(onInputChange).toHaveBeenCalledWith('chx', 'input');
    expect(getByTestId('autocomplete-input').props.value).toBe('ch');

    fireEvent.press(getByTestId('autocomplete-option-0'));
    expect(onSelect).toHaveBeenCalledWith('Cherry', 0);
    expect(getByTestId('autocomplete-input').props.value).toBe('ch');

    rerender(<Autocomplete options={fruits} value="Cherry" inputValue="Cherry" onInputChange={onInputChange} />);
    expect(getByTestId('autocomplete-input').props.value).toBe('Cherry');
  });

  it('should sync the text to a new controlled value', () => {
    const onInputChange = jest.fn();
    const { getByTestId, rerender } = render(<Autocomplete options={fruits} value="Apple" onInputChange={onInputChange} />);
    expect(getByTestId('autocomplete-input').props.value).toBe('Apple');

    rerender(<Autocomplete options={fruits} value="Cherry" onInputChange={onInputChange} />);
    expect(getByTestId('autocomplete-input').props.value).toBe('Cherry');
    expect(onInputChange).toHaveBeenCalledWith('Cherry', 'reset');
  });

  it('should work with object options, getOptionLabel, getOptionKey and renderOption', () => {
    const onSelect = jest.fn();
    const { getByTestId, getByText } = render(
      <Autocomplete<Country>
        options={countries}
        getOptionLabel={option => `${option.label} (${option.code})`}
        getOptionKey={option => option.code}
        renderOption={(option, { selected }) => <RnText>{`${option.code}${selected ? '*' : ''}`}</RnText>}
        onSelect={onSelect}
      />,
    );

    fireEvent.changeText(getByTestId('autocomplete-input'), 'indo');
    expect(getByText('ID')).toBeTruthy();
    expect(getByTestId('autocomplete-option-0').props.accessibilityLabel).toBe('Indonesia (ID)');

    fireEvent.press(getByTestId('autocomplete-option-0'));
    expect(onSelect).toHaveBeenCalledWith(countries[1], 0);
    expect(getByTestId('autocomplete-input').props.value).toBe('Indonesia (ID)');
  });

  it('should use the label property of object options by default', () => {
    const { getByTestId } = render(<Autocomplete<Country> options={countries} />);

    fireEvent.changeText(getByTestId('autocomplete-input'), 'ice');
    expect(getByTestId('autocomplete-option-0').props.accessibilityLabel).toBe('Iceland');
  });

  it('should honour a custom filterOptions and maxOptions', () => {
    const filterOptions = jest.fn((options: string[]) => options);
    const { getByTestId, queryByTestId } = render(<Autocomplete options={fruits} filterOptions={filterOptions} maxOptions={2} />);

    fireEvent.changeText(getByTestId('autocomplete-input'), 'zzz');
    expect(filterOptions).toHaveBeenCalledWith(fruits, { inputValue: 'zzz' });
    expect(getByTestId('autocomplete-option-1')).toBeTruthy();
    expect(queryByTestId('autocomplete-option-2')).toBeNull();
  });

  it('should show noOptionsText when nothing matches, unless freeSolo', () => {
    const { getByTestId, getByText, queryByTestId, rerender } = render(
      <Autocomplete options={fruits} noOptionsText="Nothing found" />,
    );

    fireEvent.changeText(getByTestId('autocomplete-input'), 'zzz');
    expect(getByText('Nothing found')).toBeTruthy();
    expect(getByTestId('autocomplete-no-options').props.accessibilityLiveRegion).toBe('polite');

    rerender(<Autocomplete options={fruits} noOptionsText="Nothing found" freeSolo />);
    expect(queryByTestId('autocomplete-list')).toBeNull();
  });

  it('should keep free text and report it on submit in freeSolo mode', () => {
    const onSubmit = jest.fn();
    const { getByTestId } = render(<Autocomplete options={fruits} freeSolo onSubmit={onSubmit} />);

    fireEvent.changeText(getByTestId('autocomplete-input'), 'Mango');
    expect(getByTestId('autocomplete-input').props.value).toBe('Mango');
    fireEvent(getByTestId('autocomplete-input'), 'submitEditing', { nativeEvent: { text: 'Mango' } });
    expect(onSubmit).toHaveBeenCalledWith('Mango');
  });

  it('should show loadingText while loading', () => {
    const { getByTestId, getByText } = render(<Autocomplete options={[]} loading loadingText="Searching…" />);

    focus(getByTestId('autocomplete-input'));
    expect(getByText('Searching…')).toBeTruthy();
    expect(getByTestId('autocomplete-input').props.accessibilityState).toEqual(expect.objectContaining({ busy: true }));
  });

  it('should clear the text and the selection with the clear button', () => {
    const onChange = jest.fn();
    const onInputChange = jest.fn();
    const { getByTestId, queryByTestId } = render(
      <Autocomplete options={fruits} defaultValue="Apple" onChange={onChange} onInputChange={onInputChange} />,
    );

    fireEvent.press(getByTestId('autocomplete-clear'));

    expect(onInputChange).toHaveBeenCalledWith('', 'clear');
    expect(onChange).toHaveBeenCalledWith(null);
    expect(getByTestId('autocomplete-input').props.value).toBe('');
    expect(queryByTestId('autocomplete-clear')).toBeNull();
  });

  it('should hide the clear button when clearable is false', () => {
    const { queryByTestId } = render(<Autocomplete options={fruits} defaultValue="Apple" clearable={false} />);

    expect(queryByTestId('autocomplete-clear')).toBeNull();
  });

  it('should disable the input and never open the list when disabled', () => {
    const { getByTestId, queryByTestId } = render(<Autocomplete options={fruits} disabled />);

    expect(getByTestId('autocomplete-input').props.editable).toBe(false);
    focus(getByTestId('autocomplete-input'));
    expect(queryByTestId('autocomplete-list')).toBeNull();
  });

  it('should render the end icon', () => {
    const { getByText } = render(<Autocomplete options={fruits} endIcon={<RnText>v</RnText>} />);

    expect(getByText('v')).toBeTruthy();
  });

  it('should use the theme colors in material design and the system colors in iOS design', () => {
    const { getByTestId, rerender } = render(<Autocomplete options={fruits} defaultValue="Apple" />);

    focus(getByTestId('autocomplete-input'));
    expect(flat(getByTestId('autocomplete-option-0')).backgroundColor).toBe(primary[100]);

    rerender(<Autocomplete options={fruits} defaultValue="Apple" design="ios" />);
    expect(flat(getByTestId('autocomplete-option-0')).backgroundColor).toBe('rgba(118,118,128,0.12)');
  });

  it('should rely on the built-in clear button of the iOS text field', () => {
    const { queryByTestId } = render(<Autocomplete options={fruits} defaultValue="Apple" design="ios" />);

    expect(queryByTestId('autocomplete-clear')).toBeNull();
  });
});
