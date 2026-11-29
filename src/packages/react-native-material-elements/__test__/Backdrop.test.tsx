import React from 'react';
import { StyleSheet } from 'react-native';
import { render } from './test-utils';
import { Backdrop, Text } from '../src';

describe('Backdrop', () => {
  it('should render correctly', () => {
    const { toJSON } = render(<Backdrop />);
    expect(toJSON()).toMatchSnapshot();
  });

  it('should render custom child component', () => {
    const { getByText } = render(
      <Backdrop>
        <Text>Child</Text>
      </Backdrop>,
    );

    const childElement = getByText('Child');
    expect(childElement).toBeDefined();
  });

  it('should render activity indicator when child not provided', () => {
    const { getByTestId } = render(<Backdrop activityIndicatorTestId="activity-indicator-test-id" />);
    const loader = getByTestId('activity-indicator-test-id');
    expect(loader).toBeDefined();
  });

  it('should render the iOS dim with a white spinner in the ios design', () => {
    const { getByTestId } = render(
      <Backdrop design="ios" modalContainerProps={{ rootWrapperTestID: 'backdrop-root' }} activityIndicatorTestId="loader" />,
    );

    expect(StyleSheet.flatten(getByTestId('backdrop-root').props.style).backgroundColor).toBe('rgba(0,0,0,0.4)');
    expect(getByTestId('loader').props.color).toBe('#FFFFFF');
  });
});
