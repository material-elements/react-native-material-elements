import React from 'react';
import { AccessibilityInfo, StyleSheet, Text as RnText, TextInput, View } from 'react-native';
import { FormField, gray, red } from '../src';
import { render } from './test-utils';

const flat = (element: { props: { style?: unknown } }) => StyleSheet.flatten(element.props.style as never) as Record<string, any>;

describe('FormField Component', () => {
  beforeEach(() => {
    (AccessibilityInfo.announceForAccessibility as jest.Mock).mockClear();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('should render the label, the children and the helper text', () => {
    const { getByText, getByTestId } = render(
      <FormField label="Email" helperText="We never share it">
        <RnText>input</RnText>
      </FormField>,
    );

    expect(getByText('Email')).toBeTruthy();
    expect(getByText('input')).toBeTruthy();
    expect(getByText('We never share it')).toBeTruthy();
    expect(getByTestId('form-field-helper')).toBeTruthy();
  });

  it('should only render the parts that are provided', () => {
    const { queryByTestId } = render(<FormField />);

    expect(queryByTestId('form-field-label')).toBeNull();
    expect(queryByTestId('form-field-helper')).toBeNull();
    expect(queryByTestId('form-field-error')).toBeNull();
    expect(queryByTestId('form-field-label-required', { includeHiddenElements: true })).toBeNull();
  });

  it('should show the required marker and hide it from screen readers', () => {
    const { getByTestId } = render(<FormField label="Name" required />);

    const marker = getByTestId('form-field-label-required', { includeHiddenElements: true });
    expect(marker.props.accessibilityElementsHidden).toBe(true);
    expect(marker.props.importantForAccessibility).toBe('no-hide-descendants');
  });

  it('should show the error text as a live region instead of the helper text', () => {
    const { getByTestId, queryByTestId, getByText } = render(<FormField label="Email" helperText="Hint" error="Invalid email" />);

    const error = getByTestId('form-field-error');
    expect(getByText('Invalid email')).toBeTruthy();
    expect(error.props.accessibilityLiveRegion).toBe('polite');
    expect(error.props.accessibilityRole).toBe('alert');
    expect(queryByTestId('form-field-helper')).toBeNull();
  });

  it('should keep the helper text when the error is only a flag', () => {
    const { getByTestId, queryByTestId } = render(
      <FormField helperText="Hint" error>
        {({ hasError }) => <RnText>{hasError ? 'invalid' : 'valid'}</RnText>}
      </FormField>,
    );

    expect(getByTestId('form-field-helper')).toBeTruthy();
    expect(queryByTestId('form-field-error')).toBeNull();
  });

  it('should ignore an empty error string and a false error', () => {
    const { queryByTestId, rerender, getByText } = render(
      <FormField error="">{({ hasError }) => <RnText>{String(hasError)}</RnText>}</FormField>,
    );
    expect(queryByTestId('form-field-error')).toBeNull();
    expect(getByText('false')).toBeTruthy();

    rerender(<FormField error={false}>{({ hasError }) => <RnText>{String(hasError)}</RnText>}</FormField>);
    expect(getByText('false')).toBeTruthy();
  });

  it('should announce the error message to screen readers', () => {
    const announce = jest.spyOn(AccessibilityInfo, 'announceForAccessibility');
    const { rerender } = render(<FormField error="Required field" />);
    expect(announce).toHaveBeenCalledWith('Required field');

    announce.mockClear();
    rerender(<FormField error="Required field" disabled />);
    rerender(<FormField error="Too short" />);
    expect(announce).toHaveBeenCalledWith('Too short');
  });

  it('should not announce while disabled or without an error', () => {
    const announce = jest.spyOn(AccessibilityInfo, 'announceForAccessibility');
    render(<FormField error="Hidden" disabled />);
    render(<FormField error />);

    expect(announce).not.toHaveBeenCalled();
  });

  it('should pass id, hasError, disabled and accessibilityLabel to the render function', () => {
    const renderChild = jest.fn(() => <TextInput />);
    render(
      <FormField id="email" label="Email" required error="Bad" disabled>
        {renderChild}
      </FormField>,
    );

    expect(renderChild).toHaveBeenCalledWith({
      id: 'email',
      hasError: true,
      disabled: true,
      accessibilityLabel: 'Email, required',
    });
  });

  it('should generate an id and leave the accessibility label undefined for a node label', () => {
    const renderChild = jest.fn(() => <TextInput />);
    render(<FormField label={<RnText>Custom</RnText>}>{renderChild}</FormField>);

    const [{ id, accessibilityLabel, hasError }] = renderChild.mock.calls[0] as unknown as [
      { id: string; accessibilityLabel?: string; hasError: boolean },
    ];
    expect(id).toEqual(expect.any(String));
    expect(id.length).toBeGreaterThan(0);
    expect(accessibilityLabel).toBeUndefined();
    expect(hasError).toBe(false);
  });

  it('should use a plain label as the accessibility label for optional fields', () => {
    const renderChild = jest.fn(() => <TextInput />);
    render(<FormField label={42}>{renderChild}</FormField>);

    expect(renderChild).toHaveBeenCalledWith(expect.objectContaining({ accessibilityLabel: '42' }));
  });

  it('should accept nodes for the label, the helper text and the error', () => {
    const { getByText, queryByTestId } = render(
      <FormField label={<RnText>Node label</RnText>} helperText={<RnText>Node helper</RnText>} required />,
    );

    expect(getByText('Node label')).toBeTruthy();
    expect(getByText('Node helper')).toBeTruthy();
    expect(queryByTestId('form-field-label-required', { includeHiddenElements: true })).toBeTruthy();
  });

  it('should reduce the opacity and block touches on the input when disabled', () => {
    const { getByTestId, rerender } = render(<FormField label="Name" />);
    expect(flat(getByTestId('form-field')).opacity).toBe(1);
    expect(getByTestId('form-field-content').props.pointerEvents).toBe('auto');

    rerender(<FormField label="Name" disabled />);
    expect(flat(getByTestId('form-field')).opacity).toBe(0.5);
    expect(getByTestId('form-field-content').props.pointerEvents).toBe('none');

    rerender(<FormField label="Name" disabled design="ios" />);
    expect(flat(getByTestId('form-field')).opacity).toBe(0.4);
  });

  it('should lay the label out above or before the input', () => {
    const { getByTestId, rerender } = render(<FormField label="Name" />);
    expect(flat(getByTestId('form-field')).flexDirection).toBeUndefined();
    expect(flat(getByTestId('form-field-label')).width).toBeUndefined();

    rerender(<FormField label="Name" orientation="horizontal" />);
    expect(flat(getByTestId('form-field')).flexDirection).toBe('row');
    expect(flat(getByTestId('form-field-label')).width).toBe('30%');
    expect(flat(getByTestId('form-field-body')).flex).toBe(1);
  });

  it('should use the theme colors in material design and the system colors in iOS design', () => {
    const { getByText, rerender } = render(<FormField label="Name" helperText="Hint" />);
    expect(flat(getByText('Name')).color).toBe(gray[700]);
    expect(flat(getByText('Hint')).color).toBe(gray[600]);

    rerender(<FormField label="Name" helperText="Hint" error="Oops" />);
    expect(flat(getByText('Oops')).color).toBe(red[600]);

    rerender(<FormField label="Name" helperText="Hint" design="ios" />);
    expect(flat(getByText('Name')).color).toBe('#000000');
    expect(flat(getByText('Hint')).color).toBe('rgba(60,60,67,0.6)');

    rerender(<FormField label="Name" error="Oops" design="ios" />);
    expect(flat(getByText('Oops')).color).toBe('#FF3B30');
  });

  it('should forward the ref, the testID, view props and the custom styles', () => {
    const ref = React.createRef<View>();
    const { getByTestId, getByText } = render(
      <FormField
        ref={ref}
        testID="field"
        accessibilityLabel="Form field"
        label="Name"
        helperText="Hint"
        style={{ backgroundColor: 'red' }}
        labelStyles={{ fontSize: 30 }}
        helperTextStyles={{ fontSize: 20 }}
      />,
    );

    expect(ref.current).toBeInstanceOf(View);
    expect(getByTestId('field').props.accessibilityLabel).toBe('Form field');
    expect(flat(getByTestId('field')).backgroundColor).toBe('red');
    expect(flat(getByText('Name')).fontSize).toBe(30);
    expect(flat(getByText('Hint')).fontSize).toBe(20);
    expect(getByTestId('field-label')).toBeTruthy();
  });

  it('should apply the error styles and set the nativeID of the parts from the id', () => {
    const { getByText, getByTestId } = render(<FormField id="name" label="Name" error="Oops" errorStyles={{ fontSize: 22 }} />);

    expect(flat(getByText('Oops')).fontSize).toBe(22);
    expect(getByTestId('form-field-label').props.nativeID).toBe('name-label');
    expect(getByTestId('form-field-error').props.nativeID).toBe('name-error');
  });
});
