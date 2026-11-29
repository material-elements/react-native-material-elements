import React from 'react';
import { render } from './test-utils';
import { IconInput, Text } from '../src';
import { StyleSheet } from 'react-native';

describe('IconInput', () => {
  const inputTestId = 'icon-input-test-id';

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render correctly', () => {
    const { toJSON } = render(<IconInput />);
    expect(toJSON()).toMatchSnapshot();
  });

  it('should render the label of the input', () => {
    const { getByText } = render(<IconInput label="Name" />);
    const label = getByText('Name');
    expect(label).toBeDefined();
  });

  it('should apply the inputWrapperStyles', () => {
    const { getByTestId } = render(<IconInput testID={inputTestId} inputWrapperStyles={{ backgroundColor: 'red' }} />);
    const input = getByTestId(`${inputTestId}-wrapper`);
    const flattenedStyle = StyleSheet.flatten(input.props.style);
    expect(flattenedStyle.backgroundColor).toEqual('red');
  });

  it('should render start adornment component', () => {
    const { getByText } = render(<IconInput startAdornment={<Text>start-adornment</Text>} />);
    const adornment = getByText('start-adornment');
    expect(adornment).toBeDefined();
  });

  it('should render end adornment component', () => {
    const { getByText } = render(<IconInput endAdornment={<Text>end-adornment</Text>} />);
    const adornment = getByText('end-adornment');
    expect(adornment).toBeDefined();
  });

  it('should apply start adornment container styles', () => {
    const { getByTestId } = render(
      <IconInput
        testID={inputTestId}
        startAdornment={<Text>start-adornment</Text>}
        startAdornmentContainerStyles={{ backgroundColor: 'red' }}
      />,
    );
    const adornment = getByTestId(`${inputTestId}-start-adornment-container`);
    const flattenedStyle = StyleSheet.flatten(adornment.props.style);
    expect(flattenedStyle.backgroundColor).toEqual('red');
  });

  it('should apply end adornment container styles', () => {
    const { getByTestId } = render(
      <IconInput
        testID={inputTestId}
        endAdornment={<Text>end-adornment</Text>}
        endAdornmentContainerStyles={{ backgroundColor: 'red' }}
      />,
    );
    const adornment = getByTestId(`${inputTestId}-end-adornment-container`);
    const flattenedStyle = StyleSheet.flatten(adornment.props.style);
    expect(flattenedStyle.backgroundColor).toEqual('red');
  });
});

describe('IconInput ios design', () => {
  it('should render a rounded gray-filled container with a footnote label and iOS placeholder', () => {
    const { getByTestId, getByText } = render(<IconInput design="ios" label="Name" testID="ios-input" inputHeight="large" />);
    expect(StyleSheet.flatten(getByTestId('ios-input-wrapper').props.style)).toEqual(
      expect.objectContaining({ borderRadius: 10, backgroundColor: 'rgba(118,118,128,0.12)' }),
    );
    expect(getByText('Name').props.style).toEqual(expect.objectContaining({ fontSize: 15, color: 'rgba(60,60,67,0.6)' }));
    const input = getByTestId('ios-input');
    expect(input.props.placeholderTextColor).toBe('rgba(60,60,67,0.3)');
    expect(StyleSheet.flatten(input.props.style)).toEqual(expect.objectContaining({ minHeight: 52, color: '#000000' }));
  });

  it('should apply the custom wrapper styles on top and resolve the ThemeProvider design', () => {
    const { getByTestId } = render(
      <>
        <IconInput testID="themed" inputWrapperStyles={{ backgroundColor: 'red' }} />
        <IconInput design="material" testID="material" />
      </>,
      { themeProps: { design: 'ios' } },
    );
    expect(StyleSheet.flatten(getByTestId('themed-wrapper').props.style)).toEqual(
      expect.objectContaining({ borderRadius: 10, backgroundColor: 'red' }),
    );
    expect(StyleSheet.flatten(getByTestId('material-wrapper').props.style).borderRadius).toBeUndefined();
  });
});

describe('IconInput accessibility', () => {
  it('should fall back to the label then the placeholder for the accessibility label', () => {
    const { getByTestId, rerender } = render(<IconInput testID="input" label="Email" placeholder="you@mail.com" />);
    expect(getByTestId('input').props.accessibilityLabel).toBe('Email');

    rerender(<IconInput testID="input" placeholder="you@mail.com" />);
    expect(getByTestId('input').props.accessibilityLabel).toBe('you@mail.com');
  });
});
