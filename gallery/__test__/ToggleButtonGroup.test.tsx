import { fireEvent } from '@testing-library/react-native';
import ToggleButtonGroupScreen from '../screens/ToggleButtonGroup';
import { designs, renderScreen } from './renderScreen';

describe.each(designs)('ToggleButtonGroup gallery screen (%s design)', design => {
  it('selects one button at a time and deselects the pressed one', () => {
    const { getByTestId } = renderScreen(ToggleButtonGroupScreen, { design });

    expect(getByTestId('toggle-button-group-single-value').props.children).toBe('left');
    fireEvent.press(getByTestId('toggle-button-group-single-button-1'));
    expect(getByTestId('toggle-button-group-single-value').props.children).toBe('center');
    fireEvent.press(getByTestId('toggle-button-group-single-button-1'));
    expect(getByTestId('toggle-button-group-single-value').props.children).toBe('none');
    expect(getByTestId('toggle-button-group-single-changes').props.children).toBe('2');
  });

  it('keeps one button selected when allowEmpty is false', () => {
    const { getByTestId } = renderScreen(ToggleButtonGroupScreen, { design });

    fireEvent.press(getByTestId('toggle-button-group-required-button-1'));
    expect(getByTestId('toggle-button-group-required-value').props.children).toBe('center');
    expect(getByTestId('toggle-button-group-required-changes').props.children).toBe('0');
  });

  it('toggles several buttons in multiple mode', () => {
    const { getByTestId } = renderScreen(ToggleButtonGroupScreen, { design });

    fireEvent.press(getByTestId('toggle-button-group-multiple-button-2'));
    expect(getByTestId('toggle-button-group-multiple-value').props.children).toBe('bold,underline');
    fireEvent.press(getByTestId('toggle-button-group-multiple-button-0'));
    expect(getByTestId('toggle-button-group-multiple-value').props.children).toBe('underline');
  });

  it('ignores the disabled button and the disabled group', () => {
    const { getByTestId } = renderScreen(ToggleButtonGroupScreen, { design });

    fireEvent.press(getByTestId('toggle-button-group-single-button-3'));
    expect(getByTestId('toggle-button-group-single-value').props.children).toBe('left');
    fireEvent.press(getByTestId('toggle-button-group-disabled-button-1'));
    expect(getByTestId('toggle-button-group-disabled-changes').props.children).toBe('0');
  });
});
