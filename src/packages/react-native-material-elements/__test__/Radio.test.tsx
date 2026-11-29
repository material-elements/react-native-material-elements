import React from 'react';
import { act, fireEvent, render, waitFor } from './test-utils';
import { Radio, RadioCircle, Text } from '../src';
import { StyleSheet, View } from 'react-native';
import { RADIO_LARGE, RADIO_MEDIUM, RADIO_SMALL } from '../src/components/Radio/constants';

describe('Radio accessibility', () => {
  beforeEach(() => jest.useFakeTimers());

  afterEach(() => {
    act(() => jest.runOnlyPendingTimers());
    jest.useRealTimers();
  });

  it('should expose the radio role, label and checked state', () => {
    const { getByRole } = render(<Radio label="Option" isActive />);

    const radio = getByRole('radio', { name: 'Option' });
    expect(radio.props.accessibilityState).toEqual(expect.objectContaining({ checked: true, selected: true, disabled: false }));
  });

  it('should expose the disabled state and let consumer props win', () => {
    const { getByRole } = render(
      <Radio label="Option" disabled accessibilityLabel="Custom" accessibilityState={{ busy: true }} />,
    );

    const radio = getByRole('radio', { name: 'Custom' });
    expect(radio.props.accessibilityState).toEqual(expect.objectContaining({ checked: false, disabled: true, busy: true }));
  });

  it('should expose the radio role in the ios design', () => {
    const { getByRole } = render(<Radio label="Option" design="ios" isActive />);

    expect(getByRole('radio', { name: 'Option' }).props.accessibilityState).toEqual(expect.objectContaining({ checked: true }));
  });
});

describe('Radio Component', () => {
  const mockRadioBaseButtonTestId = 'radio-base-button-test-id';

  const mockOnPress = jest.fn();
  const mockRef = React.createRef<View>();

  beforeEach(() => {
    jest.useFakeTimers();
    jest.clearAllMocks();
  });

  afterEach(() => {
    jest.clearAllTimers();
  });

  it('should render correctly', async () => {
    const { toJSON } = render(<Radio />);
    await waitFor(() => {
      expect(toJSON()).toMatchSnapshot();
    });
  });

  it('should forward the ref correctly', () => {
    render(<Radio ref={mockRef} />);
    expect(mockRef.current).toBeDefined();
    expect(mockRef.current).toBeInstanceOf(View);
  });

  it('should call the onPress function when clicked on the radio', () => {
    const { getByTestId } = render(<Radio onPress={mockOnPress} radioBaseButtonTestId={mockRadioBaseButtonTestId} />);
    const radio = getByTestId(mockRadioBaseButtonTestId);

    fireEvent.press(radio, { nativeEvent: {} });
    expect(mockOnPress).toHaveBeenCalled();
    expect(mockOnPress).toHaveBeenCalledTimes(1);
  });

  it("should't call the onPress function when radio is disabled", () => {
    const { getByTestId } = render(<Radio disabled onPress={mockOnPress} radioBaseButtonTestId={mockRadioBaseButtonTestId} />);
    const radio = getByTestId(mockRadioBaseButtonTestId);

    fireEvent.press(radio, { nativeEvent: {} });
    expect(mockOnPress).not.toHaveBeenCalled();
    expect(mockOnPress).toHaveBeenCalledTimes(0);
  });

  it('should render the label', () => {
    const { getByText } = render(<Radio label="mock-label" />);

    const label = getByText('mock-label');
    expect(label).toBeDefined();
  });

  it('should apply the label props', () => {
    const { getByText } = render(<Radio labelProps={{ style: { color: 'red' } }} label="mock-label" />);

    const label = getByText('mock-label');
    expect(label).toBeDefined();
    expect(label.props.style).toEqual(expect.objectContaining({ color: 'red' }));
  });

  it('should render the description', () => {
    const { getByText } = render(<Radio description="mock-description" />);

    const description = getByText('mock-description');
    expect(description).toBeDefined();
  });

  it('should apply the description props', () => {
    const { getByText } = render(<Radio descriptionProps={{ style: { color: 'red' } }} description="mock-description" />);

    const description = getByText('mock-description');
    expect(description).toBeDefined();
    expect(description.props.style).toEqual(expect.objectContaining({ color: 'red' }));
  });

  it('should render the custom radio item when passed the radioItem prop', () => {
    const { getByText } = render(<Radio isActive radioItem={<Text>radioItem</Text>} />);

    const item = getByText('radioItem');
    expect(item).toBeDefined();
  });

  it('should render the adornment and not the label', () => {
    const { getByText, queryByText } = render(
      <Radio label={'mock-label'} description="mock-description" adornment={<Text>adornment</Text>} />,
    );

    const adornmentItem = getByText('adornment');
    expect(adornmentItem).toBeDefined();

    expect(queryByText('mock-label')).toBeNull();
    expect(queryByText('mock-description')).toBeNull();
  });

  it('should render the divider component', () => {
    const { getByTestId } = render(<Radio showDivider dividerProps={{ testID: 'divider' }} />);

    const divider = getByTestId('divider');
    expect(divider).toBeDefined();
  });

  it('should call the onPress function when click on the label component', () => {
    const { getByText } = render(<Radio onPress={mockOnPress} actionType="root" label="label" />);

    const label = getByText('label');
    expect(label).toBeDefined();

    fireEvent(label, 'press', { nativeEvent: {} });

    expect(mockOnPress).toHaveBeenCalled();
    expect(mockOnPress).toHaveBeenCalledTimes(1);
  });

  it('should call the onPress function when click on the radio button', () => {
    const { getByTestId } = render(<Radio onPress={mockOnPress} radioBaseButtonTestId={mockRadioBaseButtonTestId} />);

    const radio = getByTestId(mockRadioBaseButtonTestId);

    expect(radio).toBeDefined();

    fireEvent(radio, 'press', { nativeEvent: {} });

    expect(mockOnPress).toHaveBeenCalled();
    expect(mockOnPress).toHaveBeenCalledTimes(1);
  });

  it('should render the custom radio item if radio isActive', () => {
    const { getByText } = render(<Radio isActive radioItem={<Text>Hello</Text>} />);
    const text = getByText('Hello');
    expect(text).toBeDefined();
  });

  it('should render the start adornment component', () => {
    const { getByText } = render(<Radio adornment={<Text>Hello</Text>} adornmentType="start" />);

    const text = getByText('Hello');
    expect(text).toBeDefined();
  });

  it('should render the start adornment divider component', () => {
    const { getByTestId } = render(
      <Radio showDivider dividerProps={{ testID: 'divider-test-id' }} adornment={<Text>Hello</Text>} adornmentType="start" />,
    );

    const divider = getByTestId('divider-test-id');
    expect(divider).toBeDefined();
  });

  it('should render active radio item when radio is active', () => {
    const { getByTestId } = render(<Radio isActive />);
    const radioItem = getByTestId('radio-item-test-id');
    expect(radioItem).toBeDefined();
  });
});

describe('Radio Circle', () => {
  const testID = 'mock-test-id';

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render small divider component', () => {
    const { getByTestId } = render(<RadioCircle size="small" testID={testID} />);

    const radio = getByTestId(testID);

    expect(radio).toBeDefined();
    expect(radio.props.style.width).toEqual(RADIO_SMALL);
  });

  it('should render medium radioCircle component', () => {
    const { getByTestId } = render(<RadioCircle size="medium" testID={testID} />);

    const radio = getByTestId(testID);

    expect(radio).toBeDefined();
    expect(radio.props.style.width).toEqual(RADIO_MEDIUM);
  });

  it('should render large radioCircle component', () => {
    const { getByTestId } = render(<RadioCircle size="large" testID={testID} />);

    const radio = getByTestId(testID);

    expect(radio).toBeDefined();
    expect(radio.props.style.width).toEqual(RADIO_LARGE);
  });

  it('should render small radioCircle component when invalid size passed', () => {
    const { getByTestId } = render(<RadioCircle size={'invalid' as any} testID={testID} />);

    const radio = getByTestId(testID);

    expect(radio).toBeDefined();
    expect(radio.props.style.width).toEqual(RADIO_SMALL);
  });
});

describe('Radio ios design', () => {
  const mockOnPress = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render a row with a trailing blue checkmark only when active', () => {
    const { getByTestId, queryByTestId, getByText, rerender } = render(<Radio design="ios" isActive label="Option" />);
    expect(getByText('Option').props.style).toEqual(expect.objectContaining({ fontSize: 17, fontWeight: '400' }));
    expect(StyleSheet.flatten(getByTestId('radio-item-test-id').props.style)).toEqual(
      expect.objectContaining({ borderColor: '#007AFF', borderRightWidth: 2.5 }),
    );

    rerender(<Radio design="ios" label="Option" />);
    expect(queryByTestId('radio-item-test-id')).toBeNull();
  });

  it('should use the active color, call onPress and not draw the material circle', () => {
    const { getByTestId, queryByTestId } = render(
      <Radio design="ios" isActive activeColor="red" onPress={mockOnPress} radioBaseButtonTestId="base" />,
    );
    expect(StyleSheet.flatten(getByTestId('radio-item-test-id').props.style)).toEqual(
      expect.objectContaining({ borderColor: 'red' }),
    );
    fireEvent.press(getByTestId('base'), { nativeEvent: {} });
    expect(mockOnPress).toHaveBeenCalledTimes(1);
    expect(queryByTestId('radio-item-test-id')?.props.style).not.toEqual(expect.objectContaining({ borderRadius: 100 }));
  });

  it('should render a hairline separator and dim the row when disabled', () => {
    const { getByTestId, toJSON } = render(<Radio design="ios" disabled showDivider radioBaseButtonTestId="base" />);
    expect(StyleSheet.flatten(getByTestId('base').props.style)).toEqual(expect.objectContaining({ opacity: 0.4, minHeight: 44 }));
    expect(JSON.stringify(toJSON())).toContain(`"height":${StyleSheet.hairlineWidth}`);
  });

  it('should resolve the design from the ThemeProvider and let the prop win', () => {
    const { getByTestId } = render(
      <>
        <Radio isActive radioItemTestId="themed" />
        <Radio design="material" isActive radioItemTestId="material" />
      </>,
      { themeProps: { design: 'ios' } },
    );
    expect(StyleSheet.flatten(getByTestId('themed').props.style)).toEqual(expect.objectContaining({ borderRightWidth: 2.5 }));
    expect(StyleSheet.flatten(getByTestId('material').props.style)).toEqual(expect.objectContaining({ borderRadius: 100 }));
  });
});
