import React from 'react';
import { Outline } from '../src/components/TextField/InputOutline';
import { StyleSheet } from 'react-native';
import { render } from './test-utils';

describe('InputOutline component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render correctly with default props', () => {
    const { toJSON } = render(<Outline />);
    expect(toJSON()).toMatchSnapshot();
  });
});

describe('InputOutline ios design', () => {
  it('should render the rounded gray-filled outline and use the active color only when focused', () => {
    const { getByTestId, rerender } = render(<Outline design="ios" testID="outline" activeColor="green" />);
    expect(StyleSheet.flatten(getByTestId('outline').props.style)).toEqual(
      expect.objectContaining({
        borderRadius: 10,
        borderWidth: 0,
        paddingHorizontal: 12,
        backgroundColor: 'rgba(118,118,128,0.12)',
      }),
    );

    rerender(<Outline design="ios" testID="outline" activeColor="green" isFocused />);
    expect(StyleSheet.flatten(getByTestId('outline').props.style)).toEqual(
      expect.objectContaining({ borderWidth: 1.5, borderColor: 'green' }),
    );
  });
});
