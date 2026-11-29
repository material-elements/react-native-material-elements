import { render as testRenderer, waitFor } from '@testing-library/react-native';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Button, gray, green, lightBlue, primary, red, secondary, ThemeProvider, yellow } from '../src';
import { Ripple } from '../src/components/Ripple';
import { fireEvent, render } from './test-utils';

describe('Button accessibility', () => {
  it('should expose the button role, label and busy state', () => {
    const { getByRole } = render(<Button label="Save" loading />);

    const button = getByRole('button', { name: 'Save' });
    expect(button.props.accessibilityState).toEqual(expect.objectContaining({ disabled: true, busy: true }));
  });

  it('should let consumer accessibility props win', () => {
    const { getByRole } = render(<Button label="Save" accessibilityLabel="Save draft" accessibilityState={{ busy: false }} />);

    const button = getByRole('button', { name: 'Save draft' });
    expect(button.props.accessibilityState).toEqual(expect.objectContaining({ busy: false, disabled: false }));
  });

  it('should grow the touch target to 44x44 once laid out', () => {
    const { getByRole } = render(<Button label="Save" />);

    fireEvent(getByRole('button'), 'layout', { nativeEvent: { layout: { width: 100, height: 30, x: 0, y: 0 } } });

    expect(getByRole('button').props.hitSlop).toEqual({ top: 7, bottom: 7, left: 0, right: 0 });
  });
});

describe('Button', () => {
  const mockButtonTestId = 'mock-button-test-id';
  const mockButtonRef = React.createRef<View>();
  const mockLabel = 'mock-label';

  const mockOnLayout = jest.fn();
  const mockOnPress = jest.fn();
  const mockOnLongPress = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render correctly', async () => {
    const { toJSON } = render(<Button />);
    await waitFor(() => {
      expect(toJSON()).toMatchSnapshot();
    });
  });

  it('should render correctly with inner component', async () => {
    const { toJSON } = render(
      <Button>
        <Text />
      </Button>,
    );
    await waitFor(() => {
      expect(toJSON()).toMatchSnapshot();
    });
  });

  it('should forward ref correctly', () => {
    render(<Button ref={mockButtonRef} testID={mockButtonTestId} />);
    expect(mockButtonRef.current).not.toBeNull();
    expect(mockButtonRef.current).toBeInstanceOf(View);
  });

  it('should render the label correctly', () => {
    const { getByText } = render(<Button label={mockLabel} testID={mockButtonTestId} />);
    const labelText = getByText(mockLabel);
    expect(labelText).not.toBeNull();
    expect(labelText).toBeDefined();
  });

  it('should customize the label style correctly', () => {
    const { getByText } = render(<Button label={mockLabel} labelStyles={{ color: 'red' }} testID={mockButtonTestId} />);
    const labelText = getByText(mockLabel);
    expect(labelText.props.style).toEqual(expect.objectContaining({ color: 'red' }));
  });

  it('should change the color of the label', () => {
    const { getByText } = render(<Button label={mockLabel} labelColor="red" testID={mockButtonTestId} />);
    const labelText = getByText(mockLabel);
    expect(labelText.props.style).toEqual(expect.objectContaining({ color: 'red' }));
  });

  it('should apply the border radius', () => {
    const { getByTestId } = render(<Button square={false} testID={mockButtonTestId} />);
    const button = getByTestId(mockButtonTestId);
    expect(button.props.style).toEqual(expect.objectContaining({ borderRadius: 8 }));
  });

  it('should not apply the border in default square prop', () => {
    const { getByTestId } = render(<Button square testID={mockButtonTestId} />);
    const button = getByTestId(mockButtonTestId);
    expect(button.props.style).toEqual(expect.objectContaining({ borderRadius: 0 }));
  });

  it('should not apply the border in default variation', () => {
    const { getByTestId } = render(<Button square testID={mockButtonTestId} />);
    const button = getByTestId(mockButtonTestId);
    expect(button.props.style).toEqual(expect.not.objectContaining({ borderWidth: 1 }));
  });

  it('should apply the border in outlined button variation', () => {
    const { getByTestId } = render(<Button square testID={mockButtonTestId} variation="outlined" />);
    const button = getByTestId(mockButtonTestId);
    expect(button.props.style).toEqual(expect.objectContaining({ borderWidth: 1 }));
  });

  it('should call the onLayout function when onLayout function prop passed', () => {
    const { getByTestId } = render(<Button onLayout={mockOnLayout} testID={mockButtonTestId} />);
    fireEvent(getByTestId(mockButtonTestId), 'layout', { nativeEvent: {} });
    expect(mockOnLayout).toHaveBeenCalledTimes(1);
  });

  it('should not trigger onPress or onLongPress when disabled', () => {
    const { getByTestId } = render(
      <Button testID={mockButtonTestId} onPress={mockOnPress} onLongPress={mockOnLongPress} disabled />,
    );

    fireEvent.press(getByTestId(mockButtonTestId));
    fireEvent(getByTestId(mockButtonTestId), 'longPress');

    expect(mockOnPress).not.toHaveBeenCalled();
    expect(mockOnLongPress).not.toHaveBeenCalled();
  });

  it('should change the button border color, label color into (RED) when the button variation is outlined and buttonColor is error', () => {
    const { getByTestId, getByText } = render(
      <Button testID={mockButtonTestId} label={mockLabel} variation="outlined" buttonColor="error" />,
    );
    const button = getByTestId(mockButtonTestId);
    const label = getByText(mockLabel);
    expect(button.props.style).toEqual(expect.objectContaining({ borderColor: red[500] }));
    expect(label.props.style).toEqual(expect.objectContaining({ color: red[500] }));
  });

  it('should change the button border color, label color into (BLUE) when the button variation is outlined and buttonColor is info', () => {
    const { getByTestId, getByText } = render(
      <Button testID={mockButtonTestId} label={mockLabel} variation="outlined" buttonColor="info" />,
    );
    const button = getByTestId(mockButtonTestId);
    const label = getByText(mockLabel);
    expect(button.props.style).toEqual(expect.objectContaining({ borderColor: lightBlue[500] }));
    expect(label.props.style).toEqual(expect.objectContaining({ color: lightBlue[500] }));
  });

  it('should change the button border color, label color into (PRIMARY) when the button variation is outlined and buttonColor is primary', () => {
    const { getByTestId, getByText } = render(
      <Button testID={mockButtonTestId} label={mockLabel} variation="outlined" buttonColor="primary" />,
    );
    const button = getByTestId(mockButtonTestId);
    const label = getByText(mockLabel);
    expect(button.props.style).toEqual(expect.objectContaining({ borderColor: primary[500] }));
    expect(label.props.style).toEqual(expect.objectContaining({ color: primary[500] }));
  });

  it('should change the button border color, label color into (SECONDARY) when the button variation is outlined and buttonColor is secondary', () => {
    const { getByTestId, getByText } = render(
      <Button testID={mockButtonTestId} label={mockLabel} variation="outlined" buttonColor="secondary" />,
    );
    const button = getByTestId(mockButtonTestId);
    const label = getByText(mockLabel);
    expect(button.props.style).toEqual(expect.objectContaining({ borderColor: secondary[500] }));
    expect(label.props.style).toEqual(expect.objectContaining({ color: secondary[500] }));
  });

  it('should change the button border color, label color into (GREEN) when the button variation is outlined and buttonColor is success', () => {
    const { getByTestId, getByText } = render(
      <Button testID={mockButtonTestId} label={mockLabel} variation="outlined" buttonColor="success" />,
    );
    const button = getByTestId(mockButtonTestId);
    const label = getByText(mockLabel);
    expect(button.props.style).toEqual(expect.objectContaining({ borderColor: green[500] }));
    expect(label.props.style).toEqual(expect.objectContaining({ color: green[500] }));
  });

  it('should change the button border color, label color into (YELLOW) when the button variation is outlined and buttonColor is warning', () => {
    const { getByTestId, getByText } = render(
      <Button testID={mockButtonTestId} label={mockLabel} variation="outlined" buttonColor="warning" />,
    );
    const button = getByTestId(mockButtonTestId);
    const label = getByText(mockLabel);
    expect(button.props.style).toEqual(expect.objectContaining({ borderColor: yellow[500] }));
    expect(label.props.style).toEqual(expect.objectContaining({ color: yellow[500] }));
  });

  it('should change the label color into (RED) when the button variation is text and buttonColor is error', () => {
    const { getByTestId, getByText } = render(
      <Button testID={mockButtonTestId} label={mockLabel} variation="text" buttonColor="error" />,
    );
    const button = getByTestId(mockButtonTestId);
    const label = getByText(mockLabel);
    expect(button.props.style).toEqual(expect.not.objectContaining({ borderWidth: 1 }));
    expect(label.props.style).toEqual(expect.objectContaining({ color: red[500] }));
  });

  it('should change the label color into (BLUE) when the button variation is text and buttonColor is info', () => {
    const { getByTestId, getByText } = render(
      <Button testID={mockButtonTestId} label={mockLabel} variation="text" buttonColor="info" />,
    );
    const button = getByTestId(mockButtonTestId);
    const label = getByText(mockLabel);
    expect(button.props.style).toEqual(expect.not.objectContaining({ borderWidth: 1 }));
    expect(label.props.style).toEqual(expect.objectContaining({ color: lightBlue[500] }));
  });

  it('should change the label color into (PRIMARY) when the button variation is text and buttonColor is primary', () => {
    const { getByTestId, getByText } = render(
      <Button testID={mockButtonTestId} label={mockLabel} variation="text" buttonColor="primary" />,
    );
    const button = getByTestId(mockButtonTestId);
    const label = getByText(mockLabel);
    expect(button.props.style).toEqual(expect.not.objectContaining({ borderWidth: 1 }));
    expect(label.props.style).toEqual(expect.objectContaining({ color: primary[500] }));
  });

  it('should change the label color into (SECONDARY) when the button variation is text and buttonColor is secondary', () => {
    const { getByTestId, getByText } = render(
      <Button testID={mockButtonTestId} label={mockLabel} variation="text" buttonColor="secondary" />,
    );
    const button = getByTestId(mockButtonTestId);
    const label = getByText(mockLabel);
    expect(button.props.style).toEqual(expect.not.objectContaining({ borderWidth: 1 }));
    expect(label.props.style).toEqual(expect.objectContaining({ color: secondary[500] }));
  });

  it('should change the label color into (GREEN) when the button variation is text and buttonColor is success', () => {
    const { getByTestId, getByText } = render(
      <Button testID={mockButtonTestId} label={mockLabel} variation="text" buttonColor="success" />,
    );
    const button = getByTestId(mockButtonTestId);
    const label = getByText(mockLabel);
    expect(button.props.style).toEqual(expect.not.objectContaining({ borderWidth: 1 }));
    expect(label.props.style).toEqual(expect.objectContaining({ color: green[500] }));
  });

  it('should change the label color into (YELLOW) when the button variation is text and buttonColor is warning', () => {
    const { getByTestId, getByText } = render(
      <Button testID={mockButtonTestId} label={mockLabel} variation="text" buttonColor="warning" />,
    );
    const button = getByTestId(mockButtonTestId);
    const label = getByText(mockLabel);
    expect(button.props.style).toEqual(expect.not.objectContaining({ borderWidth: 1 }));
    expect(label.props.style).toEqual(expect.objectContaining({ color: yellow[500] }));
  });

  it('should apply the root label style correctly', () => {
    const { getByText } = testRenderer(
      <ThemeProvider
        components={{
          buttonProps: {
            labelStyles: { color: 'green' },
          },
        }}>
        <Button label={mockLabel} testID={mockButtonTestId} />
      </ThemeProvider>,
    );
    const labelText = getByText(mockLabel);
    expect(labelText.props.style).toEqual(expect.objectContaining({ color: 'green' }));
  });

  it('should combine the root label style and component styles correctly', () => {
    const { getByText } = testRenderer(
      <ThemeProvider
        components={{
          buttonProps: {
            labelStyles: { color: 'green' },
          },
        }}>
        <Button label={mockLabel} labelStyles={{ fontWeight: 100 }} testID={mockButtonTestId} />
      </ThemeProvider>,
    );
    const labelText = getByText(mockLabel);
    expect(labelText.props.style).toEqual(expect.objectContaining({ color: 'green', fontWeight: 100 }));
  });

  it('should apply the root square props correctly', () => {
    const { getByTestId } = testRenderer(
      <ThemeProvider components={{ buttonProps: { square: true } }}>
        <Button testID={mockButtonTestId} />
      </ThemeProvider>,
    );
    const button = getByTestId(mockButtonTestId);
    expect(button.props.style).toEqual(expect.objectContaining({ borderRadius: 0 }));
  });

  it('should override the root square prop', () => {
    const { getByTestId } = testRenderer(
      <ThemeProvider components={{ buttonProps: { square: true } }}>
        <Button testID={mockButtonTestId} square={false} overrideRootSquareConfig />
      </ThemeProvider>,
    );
    const button = getByTestId(mockButtonTestId);
    expect(button.props.style).toEqual(expect.objectContaining({ borderRadius: 8 }));
  });

  it('should apply the root label color correctly', () => {
    const { getByText } = testRenderer(
      <ThemeProvider components={{ buttonProps: { labelColor: 'green' } }}>
        <Button label={mockLabel} testID={mockButtonTestId} />
      </ThemeProvider>,
    );
    const labelText = getByText(mockLabel);
    expect(labelText.props.style).toEqual(expect.objectContaining({ color: 'green' }));
  });

  it('should override the root label color', () => {
    const { getByText } = testRenderer(
      <ThemeProvider components={{ buttonProps: { labelColor: 'green' } }}>
        <Button label={mockLabel} testID={mockButtonTestId} labelColor={'pink'} />
      </ThemeProvider>,
    );
    const labelText = getByText(mockLabel);
    expect(labelText.props.style).toEqual(expect.objectContaining({ color: 'pink' }));
  });

  it('should apply the contained button label styles', () => {
    const { getByText } = testRenderer(
      <ThemeProvider
        components={{
          buttonProps: {
            contained: {
              labelStyles: { color: 'red', fontWeight: 100 },
            },
          },
        }}>
        <Button variation="contained" label={mockLabel} testID={mockButtonTestId} />
      </ThemeProvider>,
    );
    const labelText = getByText(mockLabel);
    expect(labelText.props.style).toEqual(expect.objectContaining({ color: 'red', fontWeight: 100 }));
  });

  it("should't apply the contained button label styles into the outlined button variant", () => {
    const { getByText } = testRenderer(
      <ThemeProvider
        components={{
          buttonProps: {
            contained: {
              labelStyles: { color: 'red', fontWeight: 100 },
            },
          },
        }}>
        <Button variation="outlined" label={mockLabel} testID={mockButtonTestId} />
      </ThemeProvider>,
    );
    const labelText = getByText(mockLabel);
    expect(labelText.props.style).not.toEqual(expect.objectContaining({ color: 'red', fontWeight: 100 }));
  });

  it('should combine the contained button label root and component styles', () => {
    const { getByText } = testRenderer(
      <ThemeProvider
        components={{
          buttonProps: {
            contained: {
              labelStyles: { color: 'red' },
            },
          },
        }}>
        <Button variation="contained" label={mockLabel} testID={mockButtonTestId} labelStyles={{ fontWeight: 100 }} />
      </ThemeProvider>,
    );
    const labelText = getByText(mockLabel);
    expect(labelText.props.style).toEqual(expect.objectContaining({ color: 'red', fontWeight: 100 }));
  });

  it('should apply the outlined button label styles', () => {
    const { getByText } = testRenderer(
      <ThemeProvider
        components={{
          buttonProps: {
            outlined: {
              labelStyles: { color: 'red', fontWeight: 100 },
            },
          },
        }}>
        <Button variation="outlined" label={mockLabel} testID={mockButtonTestId} />
      </ThemeProvider>,
    );
    const labelText = getByText(mockLabel);
    expect(labelText.props.style).toEqual(expect.objectContaining({ color: 'red', fontWeight: 100 }));
  });

  it('should combine the outlined button label root and component styles', () => {
    const { getByText } = testRenderer(
      <ThemeProvider
        components={{
          buttonProps: {
            outlined: {
              labelStyles: { color: 'red' },
            },
          },
        }}>
        <Button variation="outlined" label={mockLabel} testID={mockButtonTestId} labelStyles={{ fontWeight: 100 }} />
      </ThemeProvider>,
    );
    const labelText = getByText(mockLabel);
    expect(labelText.props.style).toEqual(expect.objectContaining({ color: 'red', fontWeight: 100 }));
  });

  it("should't apply the outlined button label styles into the contained button variant", () => {
    const { getByText } = testRenderer(
      <ThemeProvider
        components={{
          buttonProps: {
            outlined: {
              labelStyles: { color: 'red', fontWeight: 100 },
            },
          },
        }}>
        <Button variation="contained" label={mockLabel} testID={mockButtonTestId} />
      </ThemeProvider>,
    );
    const labelText = getByText(mockLabel);
    expect(labelText.props.style).not.toEqual(expect.objectContaining({ color: 'red', fontWeight: 100 }));
  });

  it('should apply the text button label styles', () => {
    const { getByText } = testRenderer(
      <ThemeProvider
        components={{
          buttonProps: {
            text: {
              labelStyles: { color: 'red', fontWeight: 100 },
            },
          },
        }}>
        <Button variation="text" label={mockLabel} testID={mockButtonTestId} />
      </ThemeProvider>,
    );
    const labelText = getByText(mockLabel);
    expect(labelText.props.style).toEqual(expect.objectContaining({ color: 'red', fontWeight: 100 }));
  });

  it('should combine the text button label root and component styles', () => {
    const { getByText } = testRenderer(
      <ThemeProvider
        components={{
          buttonProps: {
            text: {
              labelStyles: { color: 'red' },
            },
          },
        }}>
        <Button variation="text" label={mockLabel} testID={mockButtonTestId} labelStyles={{ fontWeight: 100 }} />
      </ThemeProvider>,
    );
    const labelText = getByText(mockLabel);
    expect(labelText.props.style).toEqual(expect.objectContaining({ color: 'red', fontWeight: 100 }));
  });

  it('should show the dark gray color of the text label when button color is lightGray', () => {
    const { getByText } = render(<Button label="Save" buttonColor="lightGray" />);

    const text = getByText('Save');
    expect(text).toBeDefined();
    expect(text.props.style.color).toEqual(gray[900]);
  });

  it('should show the dark gray color of the text label when button color is lightGray and button variant outlined ', () => {
    const { getByText } = render(<Button label="Save" variation="outlined" buttonColor="lightGray" />);

    const text = getByText('Save');
    expect(text).toBeDefined();
    expect(text.props.style.color).toEqual(gray[900]);
  });

  it('should render the loader when loading is passed', () => {
    const { getByTestId } = render(<Button label="Save" loading />);

    const loader = getByTestId('button-loader');
    expect(loader).toBeDefined();
  });

  it('should show the dark color of the text label when button color is warning', () => {
    const { getByText } = render(<Button label="Save" buttonColor="warning" />);

    const text = getByText('Save');
    expect(text).toBeDefined();
    expect(text.props.style.color).toEqual(gray[900]);
  });

  it('should apply side padding when start and end icon passed', () => {
    const { getByText } = render(<Button label="Save" startIcon={<Text>Icon_1</Text>} endIcon={<Text>Icon_2</Text>} />);

    const text = getByText('Save');

    const flattenStyles = StyleSheet.flatten(text.props.style);
    expect(flattenStyles).toEqual(expect.objectContaining({ paddingStart: 5, paddingEnd: 5 }));
  });

  it('should apply left padding when start icon passed', () => {
    const { getByText } = render(<Button label="Save" startIcon={<Text>Icon_1</Text>} />);

    const text = getByText('Save');

    const flattenStyles = StyleSheet.flatten(text.props.style);
    expect(flattenStyles).toEqual(expect.objectContaining({ paddingStart: 5, paddingEnd: 10 }));
  });

  it('should apply right padding when end icon passed', () => {
    const { getByText } = render(<Button label="Save" endIcon={<Text>Icon_1</Text>} />);

    const text = getByText('Save');

    const flattenStyles = StyleSheet.flatten(text.props.style);
    expect(flattenStyles).toEqual(expect.objectContaining({ paddingStart: 10, paddingEnd: 5 }));
  });

  it('should render the gray loader indicator when theme mode is light', () => {});

  describe('ios design', () => {
    it('should render a filled iOS button without ripple', () => {
      const { getByTestId, getByText, UNSAFE_queryByType } = render(
        <Button design="ios" label={mockLabel} testID={mockButtonTestId} />,
      );

      expect(StyleSheet.flatten(getByTestId(mockButtonTestId).props.style)).toEqual(
        expect.objectContaining({ backgroundColor: '#007AFF', borderRadius: 14, height: 44 }),
      );
      expect(StyleSheet.flatten(getByText(mockLabel).props.style)).toEqual(
        expect.objectContaining({ color: '#FFFFFF', fontWeight: '600' }),
      );
      expect(UNSAFE_queryByType(Ripple)).toBeNull();
    });

    it('should render tinted and plain variations', () => {
      const { getByTestId, getByText } = render(
        <Button design="ios" variation="outlined" buttonColor="error" label={mockLabel} testID={mockButtonTestId} />,
      );
      expect(StyleSheet.flatten(getByTestId(mockButtonTestId).props.style)).toEqual(
        expect.objectContaining({ backgroundColor: '#FF3B3026' }),
      );
      expect(StyleSheet.flatten(getByText(mockLabel).props.style)).toEqual(expect.objectContaining({ color: '#FF3B30' }));
    });

    it('should dim the button when pressed or disabled instead of scaling', () => {
      const { getByTestId, rerender } = render(<Button design="ios" onPress={mockOnPress} testID={mockButtonTestId} />);

      fireEvent(getByTestId(mockButtonTestId), 'pressIn', { nativeEvent: {} });
      const pressedStyle = StyleSheet.flatten(getByTestId(mockButtonTestId).props.style);
      expect(pressedStyle.opacity).toBe(0.3);
      expect(pressedStyle.transform).toBeUndefined();

      rerender(<Button design="ios" disabled testID={mockButtonTestId} />);
      expect(StyleSheet.flatten(getByTestId(mockButtonTestId).props.style).opacity).toBe(0.4);
    });

    it('should use the ThemeProvider design and let the design prop win', () => {
      const { getByTestId } = render(
        <>
          <Button testID="themed" />
          <Button design="material" testID="material" />
        </>,
        { themeProps: { design: 'ios' } },
      );

      expect(StyleSheet.flatten(getByTestId('themed').props.style)).toEqual(expect.objectContaining({ borderRadius: 14 }));
      expect(StyleSheet.flatten(getByTestId('material').props.style)).toEqual(expect.objectContaining({ borderRadius: 8 }));
    });

    it('should keep the custom style on top of the iOS defaults', () => {
      const { getByTestId } = render(<Button design="ios" style={{ borderRadius: 4 }} testID={mockButtonTestId} />);
      expect(StyleSheet.flatten(getByTestId(mockButtonTestId).props.style).borderRadius).toBe(4);
    });
  });
});
