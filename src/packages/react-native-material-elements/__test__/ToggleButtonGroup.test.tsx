import React from 'react';
import { StyleSheet, Text as RnText, View } from 'react-native';
import { ToggleButtonGroup, ToggleButtonItem, primary } from '../src';
import { fireEvent, render } from './test-utils';

const flat = (element: { props: { style?: unknown } }) => StyleSheet.flatten(element.props.style as never) as Record<string, any>;

const items: ToggleButtonItem[] = [
  { value: 'left', label: 'Left' },
  { value: 'center', label: 'Center' },
  { value: 'right', label: 'Right' },
  { value: 'justify', label: 'Justify', disabled: true },
];

const state = (element: { props: { accessibilityState?: unknown } }) =>
  element.props.accessibilityState as Record<string, unknown>;

describe('ToggleButtonGroup Component', () => {
  it('should render the buttons with the radiogroup and radio roles in exclusive mode', () => {
    const { getByTestId, getByText } = render(<ToggleButtonGroup items={items} />);

    expect(getByTestId('toggle-button-group').props.accessibilityRole).toBe('radiogroup');
    expect(getByText('Center')).toBeTruthy();
    expect(getByTestId('toggle-button-group-button-0').props.accessibilityRole).toBe('radio');
    expect(getByTestId('toggle-button-group-button-1').props.accessibilityLabel).toBe('Center');
  });

  it('should use the toolbar and togglebutton roles in multiple mode', () => {
    const { getByTestId } = render(<ToggleButtonGroup multiple items={items} />);

    expect(getByTestId('toggle-button-group').props.accessibilityRole).toBe('toolbar');
    expect(getByTestId('toggle-button-group-button-0').props.accessibilityRole).toBe('togglebutton');
  });

  it('should forward the ref and let consumer accessibility props win', () => {
    const ref = React.createRef<View>();
    const { getByTestId } = render(
      <ToggleButtonGroup ref={ref} items={items} accessibilityRole="menu" accessibilityLabel="Alignment" />,
    );

    expect(ref.current).toBeInstanceOf(View);
    expect(getByTestId('toggle-button-group').props.accessibilityRole).toBe('menu');
    expect(getByTestId('toggle-button-group').props.accessibilityLabel).toBe('Alignment');
  });

  it('should select one button at a time when uncontrolled and report the value', () => {
    const onChange = jest.fn();
    const { getByTestId } = render(<ToggleButtonGroup items={items} onChange={onChange} />);

    fireEvent.press(getByTestId('toggle-button-group-button-0'));
    expect(onChange).toHaveBeenLastCalledWith('left', items[0]);
    expect(state(getByTestId('toggle-button-group-button-0'))).toEqual(
      expect.objectContaining({ checked: true, selected: true }),
    );

    fireEvent.press(getByTestId('toggle-button-group-button-1'));
    expect(onChange).toHaveBeenLastCalledWith('center', items[1]);
    expect(state(getByTestId('toggle-button-group-button-0'))).toEqual(expect.objectContaining({ checked: false }));
    expect(state(getByTestId('toggle-button-group-button-1'))).toEqual(expect.objectContaining({ checked: true }));
  });

  it('should deselect the selected button with null unless allowEmpty is false', () => {
    const onChange = jest.fn();
    const { getByTestId, rerender } = render(<ToggleButtonGroup items={items} defaultValue="left" onChange={onChange} />);

    fireEvent.press(getByTestId('toggle-button-group-button-0'));
    expect(onChange).toHaveBeenCalledWith(null, items[0]);
    expect(state(getByTestId('toggle-button-group-button-0'))).toEqual(expect.objectContaining({ checked: false }));

    onChange.mockClear();
    rerender(<ToggleButtonGroup items={items} value="left" allowEmpty={false} onChange={onChange} />);
    fireEvent.press(getByTestId('toggle-button-group-button-0'));
    expect(onChange).not.toHaveBeenCalled();
  });

  it('should not change the selection itself when controlled', () => {
    const onChange = jest.fn();
    const { getByTestId, rerender } = render(<ToggleButtonGroup items={items} value="left" onChange={onChange} />);

    fireEvent.press(getByTestId('toggle-button-group-button-2'));
    expect(onChange).toHaveBeenCalledWith('right', items[2]);
    expect(state(getByTestId('toggle-button-group-button-0'))).toEqual(expect.objectContaining({ checked: true }));

    rerender(<ToggleButtonGroup items={items} value="right" onChange={onChange} />);
    expect(state(getByTestId('toggle-button-group-button-2'))).toEqual(expect.objectContaining({ checked: true }));
  });

  it('should toggle any number of buttons in multiple mode and keep the order of the items', () => {
    const onChange = jest.fn();
    const { getByTestId } = render(<ToggleButtonGroup multiple items={items} defaultValue={['right']} onChange={onChange} />);

    fireEvent.press(getByTestId('toggle-button-group-button-0'));
    expect(onChange).toHaveBeenLastCalledWith(['left', 'right'], items[0]);

    fireEvent.press(getByTestId('toggle-button-group-button-2'));
    expect(onChange).toHaveBeenLastCalledWith(['left'], items[2]);

    fireEvent.press(getByTestId('toggle-button-group-button-0'));
    expect(onChange).toHaveBeenLastCalledWith([], items[0]);
  });

  it('should keep at least one selected button in multiple mode when allowEmpty is false', () => {
    const onChange = jest.fn();
    const { getByTestId } = render(
      <ToggleButtonGroup multiple allowEmpty={false} items={items} value={['left']} onChange={onChange} />,
    );

    fireEvent.press(getByTestId('toggle-button-group-button-0'));
    expect(onChange).not.toHaveBeenCalled();
  });

  it('should ignore disabled buttons and a disabled group', () => {
    const onChange = jest.fn();
    const { getByTestId, rerender } = render(<ToggleButtonGroup items={items} onChange={onChange} />);

    fireEvent.press(getByTestId('toggle-button-group-button-3'));
    expect(onChange).not.toHaveBeenCalled();
    expect(state(getByTestId('toggle-button-group-button-3'))).toEqual(expect.objectContaining({ disabled: true }));

    rerender(<ToggleButtonGroup items={items} onChange={onChange} disabled />);
    fireEvent.press(getByTestId('toggle-button-group-button-0'));
    expect(onChange).not.toHaveBeenCalled();
  });

  it('should render the icons, which receive the color and the selected state', () => {
    const icon = jest.fn(({ selected }: { selected: boolean }) => <RnText>{selected ? 'on' : 'off'}</RnText>);
    const { getByText, getByTestId } = render(
      <ToggleButtonGroup
        items={[{ value: 'a', label: 'A', startIcon: icon, endIcon: <RnText>end</RnText>, accessibilityLabel: 'Alpha' }]}
      />,
    );

    expect(getByText('off')).toBeTruthy();
    expect(getByText('end')).toBeTruthy();
    expect(getByTestId('toggle-button-group-button-0').props.accessibilityLabel).toBe('Alpha');

    fireEvent.press(getByTestId('toggle-button-group-button-0'));
    expect(getByText('on')).toBeTruthy();
    expect(icon).toHaveBeenLastCalledWith({ color: primary[800], selected: true });
  });

  it('should lay the buttons out according to the orientation and use logical separators for RTL', () => {
    const { getByTestId, rerender } = render(<ToggleButtonGroup items={items} />);
    expect(flat(getByTestId('toggle-button-group')).flexDirection).toBe('row');
    expect(flat(getByTestId('toggle-button-group-button-1')).borderStartWidth).toBe(StyleSheet.hairlineWidth);
    expect(flat(getByTestId('toggle-button-group-button-1')).borderLeftWidth).toBeUndefined();
    expect(flat(getByTestId('toggle-button-group-button-0')).borderStartWidth).toBeUndefined();

    rerender(<ToggleButtonGroup items={items} orientation="vertical" />);
    expect(flat(getByTestId('toggle-button-group')).flexDirection).toBe('column');
    expect(flat(getByTestId('toggle-button-group-button-1')).borderTopWidth).toBe(StyleSheet.hairlineWidth);
  });

  it('should size the buttons', () => {
    const { getByTestId, rerender } = render(<ToggleButtonGroup items={items} size="small" />);
    expect(flat(getByTestId('toggle-button-group-button-0')).minHeight).toBe(32);
    expect(getByTestId('toggle-button-group-button-0').props.hitSlop).toEqual({ top: 6, bottom: 6 });

    rerender(<ToggleButtonGroup items={items} size="large" />);
    expect(flat(getByTestId('toggle-button-group-button-0')).minHeight).toBe(48);
    expect(getByTestId('toggle-button-group-button-0').props.hitSlop).toBeUndefined();
  });

  it('should fill the width when fullWidth is set', () => {
    const { getByTestId } = render(<ToggleButtonGroup items={items} fullWidth />);

    expect(flat(getByTestId('toggle-button-group')).alignSelf).toBe('stretch');
    expect(flat(getByTestId('toggle-button-group-button-0')).flexGrow).toBe(1);
  });

  it('should color the selected button with the theme in material design and system blue in iOS design', () => {
    const { getByTestId, rerender } = render(<ToggleButtonGroup items={items} defaultValue="left" />);
    expect(flat(getByTestId('toggle-button-group-button-0')).backgroundColor).toBe(primary[100]);

    rerender(<ToggleButtonGroup items={items} defaultValue="left" design="ios" />);
    expect(flat(getByTestId('toggle-button-group-button-0')).backgroundColor).toBe('#007AFF');
    expect(flat(getByTestId('toggle-button-group-button-1')).backgroundColor).toBe('rgba(118,118,128,0.12)');

    rerender(<ToggleButtonGroup items={items} defaultValue="left" color="#ff0000" />);
    expect(flat(getByTestId('toggle-button-group-button-0')).backgroundColor).toBe('#ff0000');
  });
});
