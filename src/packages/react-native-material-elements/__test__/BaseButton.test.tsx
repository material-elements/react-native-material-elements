import React from 'react';
import { StyleSheet, Text } from 'react-native';
import { BaseButton } from '../src';
import { Ripple } from '../src/components/Ripple';
import { fireEvent, render, waitFor } from './test-utils';

describe('Base button component', () => {
  const mockTestId = 'base_button_mock_test_id';

  const mockOnLayout = jest.fn();
  const mockOnPress = jest.fn();
  const mockOnLongPress = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  afterEach(() => {
    jest.clearAllTimers();
  });

  it('should render correctly', async () => {
    const { toJSON } = render(<BaseButton />);
    await waitFor(() => {
      expect(toJSON()).toMatchSnapshot();
    });
  });

  it('should render child components correctly', async () => {
    const { toJSON } = render(
      <BaseButton>
        <Text />
      </BaseButton>,
    );
    await waitFor(() => {
      expect(toJSON()).toMatchSnapshot();
    });
  });

  it('should call the onLayout function when onLayout function prop passed', () => {
    const { getByTestId } = render(<BaseButton onLayout={mockOnLayout} testID={mockTestId} />);
    fireEvent(getByTestId(mockTestId), 'layout', { nativeEvent: {} });
    expect(mockOnLayout).toHaveBeenCalledTimes(1);
  });

  it('should not trigger onPress or onLongPress when disabled', () => {
    const { getByTestId } = render(
      <BaseButton testID={mockTestId} onPress={mockOnPress} onLongPress={mockOnLongPress} disabled />,
    );

    fireEvent.press(getByTestId(mockTestId));
    fireEvent(getByTestId(mockTestId), 'longPress');

    expect(mockOnPress).not.toHaveBeenCalled();
    expect(mockOnLongPress).not.toHaveBeenCalled();
  });

  it('should have initial scale value of 1', () => {
    const { getByTestId } = render(<BaseButton testID={mockTestId} />);
    const animatedView = getByTestId(mockTestId);

    expect(animatedView.props.style.transform[0].scale).toEqual(1);
  });

  it('should called the onPress function', () => {
    jest.useFakeTimers();
    const { getByTestId } = render(<BaseButton onPress={mockOnPress} testID={mockTestId} />);
    const button = getByTestId(mockTestId);
    fireEvent.press(button, { nativeEvent: {} });
    expect(mockOnPress).toHaveBeenCalled();
    expect(mockOnPress).toHaveBeenCalledTimes(1);
  });

  it('should called the onLongPress function', () => {
    jest.useFakeTimers();
    const { getByTestId } = render(<BaseButton onLongPress={mockOnLongPress} testID={mockTestId} />);
    const button = getByTestId(mockTestId);
    fireEvent(button, 'longPress', { nativeEvent: {} });
    expect(mockOnLongPress).toHaveBeenCalled();
  });

  it('should skip the ripple and scale animation and dim on press in the iOS design', () => {
    const mockOnPressIn = jest.fn();
    const { getByTestId, UNSAFE_queryByType } = render(
      <BaseButton design="ios" testID={mockTestId} onPressIn={mockOnPressIn} onPress={mockOnPress} />,
    );

    expect(UNSAFE_queryByType(Ripple)).toBeNull();
    expect(StyleSheet.flatten(getByTestId(mockTestId).props.style).transform).toBeUndefined();

    fireEvent(getByTestId(mockTestId), 'pressIn', { nativeEvent: {} });
    expect(mockOnPressIn).toHaveBeenCalledTimes(1);
    expect(StyleSheet.flatten(getByTestId(mockTestId).props.style).opacity).toBe(0.3);
  });

  it('should use the ThemeProvider design', () => {
    expect(render(<BaseButton />).UNSAFE_queryByType(Ripple)).not.toBeNull();

    const { UNSAFE_queryByType } = render(<BaseButton />, { themeProps: { design: 'ios' } });
    expect(UNSAFE_queryByType(Ripple)).toBeNull();
  });
});
