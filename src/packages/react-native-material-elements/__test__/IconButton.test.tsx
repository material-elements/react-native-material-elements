import React from 'react';
import { StyleSheet, Text } from 'react-native';
import { IconButton } from '../src';
import { Ripple } from '../src/components/Ripple';
import { fireEvent, render } from './test-utils';

describe('IconButton accessibility', () => {
  it('should pass the accessibility label through', () => {
    const { getByRole } = render(
      <IconButton accessibilityLabel="Close">
        <Text>x</Text>
      </IconButton>,
    );

    expect(getByRole('button', { name: 'Close' })).toBeTruthy();
  });
});

describe('IconButton', () => {
  const mockOnPress = jest.fn();
  const mockIconButtonTestId = 'mock-icon-button-test-id';

  beforeAll(() => {
    jest.clearAllMocks();
  });

  afterEach(() => {
    jest.clearAllTimers();
  });

  it('should render correctly with default props', () => {
    const { toJSON } = render(<IconButton />);
    expect(toJSON()).toMatchSnapshot();
  });

  it('should call the onPress function', () => {
    jest.useFakeTimers();
    const { getByTestId } = render(<IconButton onPress={mockOnPress} testID={mockIconButtonTestId} />);
    const button = getByTestId(mockIconButtonTestId);
    fireEvent.press(button, { nativeEvent: {} });
    expect(mockOnPress).toHaveBeenCalled();
    expect(mockOnPress).toHaveBeenCalledTimes(1);
  });

  it('should render the iOS design without ripple and with the iOS disabled opacity', () => {
    const { getByTestId, UNSAFE_queryByType } = render(
      <IconButton design="ios" variation="squareIconButton" disabled testID={mockIconButtonTestId} />,
    );
    const style = StyleSheet.flatten(getByTestId(mockIconButtonTestId).props.style);

    expect(style).toEqual(expect.objectContaining({ borderRadius: 10, opacity: 0.4 }));
    expect(UNSAFE_queryByType(Ripple)).toBeNull();
  });
});
