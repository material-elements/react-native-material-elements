import { render as testRenderer, waitFor } from '@testing-library/react-native';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import {
  CheckBox,
  CHECKBOX_MEDIUM_SIZE,
  CHECKBOX_SMALL_SIZE,
  green,
  gray,
  lightBlue,
  primary,
  red,
  secondary,
  Text,
  ThemeProvider,
  VariantTypes,
  yellow,
} from '../src';
import { act, fireEvent, render } from './test-utils';

describe('CheckBox accessibility', () => {
  beforeEach(() => jest.useFakeTimers());

  afterEach(() => {
    act(() => jest.runOnlyPendingTimers());
    jest.useRealTimers();
  });

  it('should expose the checkbox role, label and checked state', () => {
    const { getByRole } = render(<CheckBox label="Accept" isChecked />);

    const checkbox = getByRole('checkbox', { name: 'Accept' });
    expect(checkbox.props.accessibilityState).toEqual(expect.objectContaining({ checked: true, disabled: false }));
  });

  it('should expose the disabled state', () => {
    const { getByRole } = render(<CheckBox label="Accept" disabled />);

    expect(getByRole('checkbox').props.accessibilityState).toEqual(expect.objectContaining({ checked: false, disabled: true }));
  });

  it('should let consumer accessibility props win', () => {
    const { getByRole } = render(
      <CheckBox label="Accept" accessibilityLabel="Terms" accessibilityState={{ checked: 'mixed' }} />,
    );

    const checkbox = getByRole('checkbox', { name: 'Terms' });
    expect(checkbox.props.accessibilityState).toEqual(expect.objectContaining({ checked: 'mixed' }));
  });

  it('should grow the touch target to 44x44', () => {
    const { getByRole } = render(<CheckBox label="Accept" />);

    expect(getByRole('checkbox').props.hitSlop).toEqual({ top: 7, bottom: 7, left: 7, right: 7 });
  });
});

describe('CheckBox Component', () => {
  const mockCheckBoxTestId = 'checkbox-test-id';
  const mockCheckBoxImageTestId = 'checkbox-image-test-id';
  const mockAdornmentLabel = 'adornment-label';
  const mockCheckBoxLabel = 'checkbox-label';
  const mockAdornmentTestId = 'adornment-test-id';

  const mockRef = React.createRef<View>();
  const mockOnPress = jest.fn();

  const checkBoxVariationThemeConfig = {
    colors: {
      primary: { color: 'green' },
      secondary: { color: 'red' },
      success: { color: 'yellow' },
      error: { color: 'pink' },
      info: { color: 'blue' },
      gray: { color: 'red' },
      lightGray: { color: 'green' },
      warning: { color: 'blue' },
    },
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render checkbox correctly', async () => {
    const { toJSON } = render(<CheckBox />);
    await waitFor(() => {
      expect(toJSON()).toMatchSnapshot();
    });
  });

  it('should forward ref correctly', () => {
    render(<CheckBox ref={mockRef} testID={mockCheckBoxTestId} />);
    expect(mockRef.current).toBeInstanceOf(View);
    expect(mockRef.current).not.toBeNull();
  });

  it('should render the checkbox label correctly', () => {
    const { getByText } = render(<CheckBox label={mockCheckBoxLabel} />);
    const label = getByText(mockCheckBoxLabel);
    expect(label).toBeDefined();
  });

  it('should change the label styles', () => {
    const { getByText } = render(<CheckBox label={mockCheckBoxLabel} labelStyles={{ color: 'red' }} />);
    const label = getByText(mockCheckBoxLabel);
    expect(label.props.style).toEqual(expect.objectContaining({ color: 'red' }));
  });

  it('should render the checkbox sub label correctly', () => {
    const { getByText } = render(<CheckBox subLabel={mockCheckBoxLabel} />);
    const subLabel = getByText(mockCheckBoxLabel);
    expect(subLabel).toBeDefined();
  });

  it('should change the sub label styles', () => {
    const { getByText } = render(<CheckBox subLabel={mockCheckBoxLabel} subLabelStyles={{ color: 'red' }} />);
    const subLabel = getByText(mockCheckBoxLabel);
    expect(subLabel.props.style).toEqual(expect.objectContaining({ color: 'red' }));
  });

  it('should change the check box color when checkBoxColor prop passed and checkbox is checked', () => {
    const { getByTestId } = render(<CheckBox isChecked checkBoxColor="red" checkBoxImageTestId={mockCheckBoxImageTestId} />);
    const checkBoxImage = getByTestId(mockCheckBoxImageTestId);
    expect(checkBoxImage.props.style).toEqual(expect.objectContaining({ tintColor: 'red' }));
  });

  it("should't change the check box color when checkBoxColor prop passed without passing the checked flag", () => {
    const { getByTestId } = render(<CheckBox checkBoxColor="red" checkBoxImageTestId={mockCheckBoxImageTestId} />);
    const checkBoxImage = getByTestId(mockCheckBoxImageTestId);
    expect(checkBoxImage.props.style).not.toEqual(expect.objectContaining({ tintColor: 'red' }));
    expect(checkBoxImage.props.style).toEqual(expect.objectContaining({ tintColor: gray[600] }));
  });

  it('should take the default color of the checkbox', () => {
    const { getByTestId } = render(<CheckBox checkBoxImageTestId={mockCheckBoxImageTestId} />);
    const checkBoxImage = getByTestId(mockCheckBoxImageTestId);
    expect(checkBoxImage.props.style).toEqual(expect.objectContaining({ tintColor: gray[600] }));
  });

  it('should call the onPress when clicked on the checkbox', () => {
    const { getByTestId } = render(<CheckBox onPress={mockOnPress} checkBoxColor="red" testID={mockCheckBoxTestId} />);
    const checkBox = getByTestId(mockCheckBoxTestId);
    fireEvent.press(checkBox);
    expect(mockOnPress).toHaveBeenCalledTimes(1);
    expect(mockOnPress).toHaveBeenCalled();
  });

  it('should not call the onPress when the checkbox is disabled', () => {
    const { getByTestId } = render(<CheckBox disabled onPress={mockOnPress} checkBoxColor="red" testID={mockCheckBoxTestId} />);
    const checkBox = getByTestId(mockCheckBoxTestId);
    fireEvent.press(checkBox);
    expect(mockOnPress).not.toHaveBeenCalledTimes(1);
    expect(mockOnPress).not.toHaveBeenCalled();
  });

  it('should render the adornment component', () => {
    const { getByText } = render(<CheckBox adornment={<Text>{mockAdornmentLabel}</Text>} />);
    const adornment = getByText(mockAdornmentLabel);
    expect(adornment).toBeDefined();
  });

  it('should render the (primary) variant of checkbox when the checkbox is checked', () => {
    const { getByTestId } = render(<CheckBox isChecked variant="primary" checkBoxImageTestId={mockCheckBoxImageTestId} />);
    const checkBoxImage = getByTestId(mockCheckBoxImageTestId);
    expect(checkBoxImage.props.style).toEqual(expect.objectContaining({ tintColor: primary[500] }));
  });

  it('should render the (secondary) variant of checkbox when the checkbox is checked', () => {
    const { getByTestId } = render(<CheckBox isChecked variant="secondary" checkBoxImageTestId={mockCheckBoxImageTestId} />);
    const checkBoxImage = getByTestId(mockCheckBoxImageTestId);
    expect(checkBoxImage.props.style).toEqual(expect.objectContaining({ tintColor: secondary[500] }));
  });

  it('should render the (success) variant of checkbox when the checkbox is checked', () => {
    const { getByTestId } = render(<CheckBox isChecked variant="success" checkBoxImageTestId={mockCheckBoxImageTestId} />);
    const checkBoxImage = getByTestId(mockCheckBoxImageTestId);
    expect(checkBoxImage.props.style).toEqual(expect.objectContaining({ tintColor: green[500] }));
  });

  it('should render the (error) variant of checkbox when the checkbox is checked', () => {
    const { getByTestId } = render(<CheckBox isChecked variant="error" checkBoxImageTestId={mockCheckBoxImageTestId} />);
    const checkBoxImage = getByTestId(mockCheckBoxImageTestId);
    expect(checkBoxImage.props.style).toEqual(expect.objectContaining({ tintColor: red[500] }));
  });

  it('should render the (info) variant of checkbox when the checkbox is checked', () => {
    const { getByTestId } = render(<CheckBox isChecked variant="info" checkBoxImageTestId={mockCheckBoxImageTestId} />);
    const checkBoxImage = getByTestId(mockCheckBoxImageTestId);
    expect(checkBoxImage.props.style).toEqual(expect.objectContaining({ tintColor: lightBlue[500] }));
  });

  it('should render the (warning) variant of checkbox when the checkbox is checked', () => {
    const { getByTestId } = render(<CheckBox isChecked variant="warning" checkBoxImageTestId={mockCheckBoxImageTestId} />);
    const checkBoxImage = getByTestId(mockCheckBoxImageTestId);
    expect(checkBoxImage.props.style).toEqual(expect.objectContaining({ tintColor: yellow[500] }));
  });

  it('should change the checkbox size when checkbox size is (small)', () => {
    const { getByTestId } = render(<CheckBox size="small" checkBoxImageTestId={mockCheckBoxImageTestId} />);
    const checkBoxImage = getByTestId(mockCheckBoxImageTestId);
    expect(checkBoxImage.props.style).toEqual(
      expect.objectContaining({ width: CHECKBOX_SMALL_SIZE, height: CHECKBOX_SMALL_SIZE }),
    );
  });

  it('should change the checkbox size when checkbox size is (medium)', () => {
    const { getByTestId } = render(<CheckBox size="medium" checkBoxImageTestId={mockCheckBoxImageTestId} />);
    const checkBoxImage = getByTestId(mockCheckBoxImageTestId);
    expect(checkBoxImage.props.style).toEqual(
      expect.objectContaining({ width: CHECKBOX_MEDIUM_SIZE, height: CHECKBOX_MEDIUM_SIZE }),
    );
  });

  it('should not trigger the onPress function on the adornment when the actionType prop is (element)', () => {
    const { getByTestId } = render(
      <CheckBox onPress={mockOnPress} label={mockAdornmentTestId} actionType="element" adornmentTestId={mockAdornmentTestId} />,
    );
    const adornment = getByTestId(mockAdornmentTestId);
    fireEvent.press(adornment);
    expect(mockOnPress).not.toHaveBeenCalled();
    expect(mockOnPress).toHaveBeenCalledTimes(0);
  });

  it('should trigger the onPress function on the adornment when the actionType prop is (root)', () => {
    const { getByTestId } = render(
      <CheckBox onPress={mockOnPress} label={mockAdornmentTestId} actionType="root" adornmentTestId={mockAdornmentTestId} />,
    );
    const adornment = getByTestId(mockAdornmentTestId);
    fireEvent.press(adornment);
    expect(mockOnPress).toHaveBeenCalled();
    expect(mockOnPress).toHaveBeenCalledTimes(1);
  });

  it('should apply the root checkBoxColor prop', () => {
    const { getByTestId } = testRenderer(
      <ThemeProvider components={{ checkBoxProps: { checkBoxColor: 'red' } }}>
        <CheckBox isChecked checkBoxImageTestId={mockCheckBoxImageTestId} />
      </ThemeProvider>,
    );
    const checkBoxImage = getByTestId(mockCheckBoxImageTestId);
    expect(checkBoxImage.props.style).toEqual(expect.objectContaining({ tintColor: 'red' }));
  });

  it('should override the root checkBoxColor prop', () => {
    const { getByTestId } = testRenderer(
      <ThemeProvider components={{ checkBoxProps: { checkBoxColor: 'red' } }}>
        <CheckBox isChecked checkBoxImageTestId={mockCheckBoxImageTestId} checkBoxColor="green" />
      </ThemeProvider>,
    );
    const checkBoxImage = getByTestId(mockCheckBoxImageTestId);
    expect(checkBoxImage.props.style).toEqual(expect.objectContaining({ tintColor: 'green' }));
  });

  it('should apply the root label styles prop', () => {
    const { getByText } = testRenderer(
      <ThemeProvider components={{ checkBoxProps: { labelStyles: { color: 'red' } } }}>
        <CheckBox label={mockCheckBoxLabel} />
      </ThemeProvider>,
    );
    const label = getByText(mockCheckBoxLabel);
    expect(label.props.style).toEqual(expect.objectContaining({ color: 'red' }));
  });

  it('should combine the root label styles and component label styles', () => {
    const { getByText } = testRenderer(
      <ThemeProvider components={{ checkBoxProps: { labelStyles: { color: 'red' } } }}>
        <CheckBox label={mockCheckBoxLabel} labelStyles={{ fontSize: 20 }} />
      </ThemeProvider>,
    );
    const label = getByText(mockCheckBoxLabel);
    expect(label.props.style).toEqual(expect.objectContaining({ color: 'red', fontSize: 20 }));
  });

  it('should apply root sub label styles', () => {
    const { getByText } = testRenderer(
      <ThemeProvider components={{ checkBoxProps: { subLabelStyles: { color: 'red' } } }}>
        <CheckBox subLabel={mockCheckBoxLabel} />
      </ThemeProvider>,
    );
    const subLabel = getByText(mockCheckBoxLabel);
    expect(subLabel.props.style).toEqual(expect.objectContaining({ color: 'red' }));
  });

  it('should combine root sub label styles and component sub label styles', () => {
    const { getByText } = testRenderer(
      <ThemeProvider components={{ checkBoxProps: { subLabelStyles: { color: 'red' } } }}>
        <CheckBox subLabel={mockCheckBoxLabel} subLabelStyles={{ fontWeight: 100 }} />
      </ThemeProvider>,
    );
    const subLabel = getByText(mockCheckBoxLabel);
    expect(subLabel.props.style).toEqual(expect.objectContaining({ color: 'red', fontWeight: 100 }));
  });

  Object.entries(checkBoxVariationThemeConfig.colors).forEach(([variant, expectedStyle]) => {
    it(`should apply the root '${variant}' check box theme variant`, () => {
      const { getByTestId } = render(
        <ThemeProvider components={{ checkBoxProps: checkBoxVariationThemeConfig }}>
          <CheckBox testID={mockCheckBoxTestId} isChecked variant={variant as VariantTypes} />
        </ThemeProvider>,
      );
      const checkBox = getByTestId(mockCheckBoxTestId);
      expect(checkBox.props.style).toEqual(expect.objectContaining({ tintColor: expectedStyle.color }));
    });
  });

  describe('ios design', () => {
    it('should render a filled blue circle with a checkmark when checked', () => {
      const { getByTestId, toJSON } = render(<CheckBox design="ios" isChecked checkBoxImageTestId={mockCheckBoxImageTestId} />);
      const checkBox = getByTestId(mockCheckBoxImageTestId);
      expect(checkBox.props.style).toEqual(
        expect.objectContaining({ width: 24, height: 24, borderRadius: 12, backgroundColor: '#007AFF' }),
      );
      expect(JSON.stringify(toJSON())).toContain('"rotate":"45deg"');
    });

    it('should render an outlined circle when unchecked and use the custom color when checked', () => {
      const { getByTestId, rerender } = render(<CheckBox design="ios" checkBoxImageTestId={mockCheckBoxImageTestId} />);
      expect(getByTestId(mockCheckBoxImageTestId).props.style).toEqual(
        expect.objectContaining({ borderWidth: 1.5, borderColor: '#C7C7CC' }),
      );
      expect(getByTestId(mockCheckBoxImageTestId).props.style.backgroundColor).toBeUndefined();

      rerender(<CheckBox design="ios" isChecked checkBoxColor="red" checkBoxImageTestId={mockCheckBoxImageTestId} />);
      expect(getByTestId(mockCheckBoxImageTestId).props.style).toEqual(expect.objectContaining({ backgroundColor: 'red' }));
    });

    it('should call onPress, use the iOS disabled opacity and the iOS label typography', () => {
      const { getByTestId, getByText, rerender } = render(
        <CheckBox design="ios" onPress={mockOnPress} testID={mockCheckBoxTestId} label={mockCheckBoxLabel} />,
      );
      fireEvent.press(getByTestId(mockCheckBoxTestId));
      expect(mockOnPress).toHaveBeenCalledTimes(1);
      expect(getByText(mockCheckBoxLabel).props.style).toEqual(expect.objectContaining({ fontSize: 17, fontWeight: '400' }));

      rerender(<CheckBox design="ios" disabled containerProps={{ testID: 'root' }} />);
      expect(StyleSheet.flatten(getByTestId('root').props.style)).toEqual(expect.objectContaining({ opacity: 0.4 }));
    });

    it('should resolve the design from the ThemeProvider and let the prop win', () => {
      const { getByTestId } = render(
        <>
          <CheckBox isChecked checkBoxImageTestId="themed" />
          <CheckBox design="material" isChecked checkBoxImageTestId="material" />
        </>,
        { themeProps: { design: 'ios' } },
      );
      expect(getByTestId('themed').props.style).toEqual(expect.objectContaining({ borderRadius: 12 }));
      expect(getByTestId('material').props.style).toEqual(expect.objectContaining({ width: CHECKBOX_MEDIUM_SIZE }));
    });
  });
});
