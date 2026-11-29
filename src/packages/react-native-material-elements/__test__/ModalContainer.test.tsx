import React from 'react';
import { StyleSheet } from 'react-native';
import { fireEvent, render } from './test-utils';
import { ModalContainer, Text } from '../src';

describe('ModalContainer', () => {
  const mockOnCloseHandler = jest.fn();

  const mockTestId = 'mock-test-id';

  it('should render correctly with default props', () => {
    const { toJSON } = render(
      <ModalContainer>
        <Text>Hello</Text>
      </ModalContainer>,
    );
    expect(toJSON()).toMatchSnapshot();
  });

  it('should render the child component correctly', () => {
    const { getByText } = render(
      <ModalContainer>
        <Text>Hello</Text>
      </ModalContainer>,
    );
    const element = getByText('Hello');
    expect(element).toBeDefined();
  });

  it('should call the onClose function', () => {
    const { getByTestId } = render(
      <ModalContainer onClose={mockOnCloseHandler} rootWrapperTestID={mockTestId}>
        <></>
      </ModalContainer>,
    );

    const item = getByTestId(mockTestId);

    fireEvent(item, 'press', { nativeEvent: {} });
    expect(mockOnCloseHandler).toHaveBeenCalled();
    expect(mockOnCloseHandler).toHaveBeenCalledTimes(1);
  });

  it('should render the ios dim and let the component design win over the ThemeProvider', () => {
    const flatBackground = (testID: string, element: ReturnType<typeof render>) =>
      StyleSheet.flatten(element.getByTestId(testID).props.style).backgroundColor;

    const ios = render(<ModalContainer design="ios" rootWrapperTestID="ios-modal" />);
    expect(flatBackground('ios-modal', ios)).toBe('rgba(0,0,0,0.4)');

    const material = render(<ModalContainer design="material" rootWrapperTestID="material-modal" />, {
      themeProps: { design: 'ios' },
    });
    expect(flatBackground('material-modal', material)).toBe('rgba(0,0,0,0.5)');

    const themed = render(<ModalContainer rootWrapperTestID="themed-modal" />, { themeProps: { design: 'ios' } });
    expect(flatBackground('themed-modal', themed)).toBe('rgba(0,0,0,0.4)');
  });
});
