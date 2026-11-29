import { act, fireEvent } from '@testing-library/react-native';
import BreadcrumbsScreen from '../screens/Breadcrumbs';
import { designs, renderScreen } from './renderScreen';

beforeEach(() => jest.useFakeTimers());
afterEach(() => {
  act(() => {
    jest.runOnlyPendingTimers();
  });
  jest.useRealTimers();
});

describe.each(designs)('Breadcrumbs gallery screen (%s design)', design => {
  it('presses the links but not the current page', () => {
    const { getByTestId } = renderScreen(BreadcrumbsScreen, { design });

    fireEvent.press(getByTestId('breadcrumbs-basic-item-1'));
    expect(getByTestId('breadcrumbs-basic-last').props.children).toBe('Library');
    fireEvent.press(getByTestId('breadcrumbs-basic-item-2'));
    expect(getByTestId('breadcrumbs-basic-count').props.children).toBe('1');
  });

  it('expands the collapsed items and collapses them again', () => {
    const { getByTestId, queryByTestId } = renderScreen(BreadcrumbsScreen, { design });

    expect(queryByTestId('breadcrumbs-collapsed-item-1')).toBeNull();
    fireEvent.press(getByTestId('breadcrumbs-collapsed-collapsed'));
    expect(getByTestId('breadcrumbs-collapsed-expanded').props.children).toBe('1');
    fireEvent.press(getByTestId('breadcrumbs-collapsed-item-2'));
    expect(getByTestId('breadcrumbs-collapsed-last').props.children).toBe('Projects');

    fireEvent.press(getByTestId('breadcrumbs-collapsed-reset'), { nativeEvent: { locationX: 0, locationY: 0 } });
    expect(queryByTestId('breadcrumbs-collapsed-item-2')).toBeNull();
  });

  it('presses the items with icons and the long path', () => {
    const { getByTestId } = renderScreen(BreadcrumbsScreen, { design });

    fireEvent.press(getByTestId('breadcrumbs-icons-item-0'));
    expect(getByTestId('breadcrumbs-icons-last').props.children).toBe('Home');
    fireEvent.press(getByTestId('breadcrumbs-long-item-3'));
    expect(getByTestId('breadcrumbs-long-last').props.children).toBe('Level three');
  });
});
