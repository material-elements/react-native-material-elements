import { cleanup, fireEvent } from '@testing-library/react-native';
import SkeletonScreen from '../screens/Skeleton';
import { designs, renderScreen } from './renderScreen';

describe.each(designs)('Skeleton gallery screen (%s design)', design => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    cleanup();
    jest.clearAllTimers();
    jest.useRealTimers();
  });

  it('swaps the content and the skeletons', () => {
    const { getByTestId, queryByTestId } = renderScreen(SkeletonScreen, { design });

    expect(getByTestId('skeleton-state').props.children).toBe('loaded');
    expect(getByTestId('skeleton-text-loaded')).toBeTruthy();
    expect(queryByTestId('skeleton-text-title')).toBeNull();

    fireEvent.press(getByTestId('skeleton-toggle'), { nativeEvent: { locationX: 0, locationY: 0 } });
    expect(getByTestId('skeleton-state').props.children).toBe('loading');
    expect(getByTestId('skeleton-text-title')).toBeTruthy();
    expect(getByTestId('skeleton-shape-circle')).toBeTruthy();
    expect(queryByTestId('skeleton-text-loaded')).toBeNull();

    fireEvent.press(getByTestId('skeleton-toggle'), { nativeEvent: { locationX: 0, locationY: 0 } });
    expect(getByTestId('skeleton-state').props.children).toBe('loaded');
  });
});
