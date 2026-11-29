import React from 'react';
import { Animated } from 'react-native';
import { gray, InputLabel } from '../src';
import { fireEvent, render } from './test-utils';

describe('InputLabel', () => {
  it('updates textLayoutRect state when onLayout is called', () => {
    const { getByText } = render(<InputLabel placeholder="Test Label" labelAnimatedValue={new Animated.Value(0)} />);

    const textElement = getByText('Test Label');

    fireEvent(textElement, 'layout', {
      nativeEvent: {
        layout: {
          x: 0,
          y: 0,
          width: 100,
          height: 20,
        },
      },
    });

    expect(textElement.props.style).toEqual({ color: gray[800], fontSize: 14 });
  });
});

describe('InputLabel ios design', () => {
  it('should render a static secondary label without the floating animation', () => {
    const { getByText } = render(<InputLabel design="ios" placeholder="Name" />);
    expect(getByText('Name').props.style).toEqual(
      expect.objectContaining({ fontSize: 15, color: 'rgba(60,60,67,0.6)', fontWeight: '400' }),
    );
  });

  it('should use the iOS red for the error state', () => {
    const { getByText } = render(<InputLabel design="ios" placeholder="Name" error />);
    expect(getByText('Name').props.style).toEqual(expect.objectContaining({ color: '#FF3B30' }));
  });
});
