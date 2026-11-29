import { AccessibilityInfo } from 'react-native';
import { act, renderHook, waitFor } from '@testing-library/react-native';
import { useReducedMotion } from '../src';

describe('useReducedMotion', () => {
  afterEach(() => jest.restoreAllMocks());

  it('is false by default and follows the OS setting', async () => {
    jest.spyOn(AccessibilityInfo, 'isReduceMotionEnabled').mockResolvedValue(true);
    const { result } = renderHook(() => useReducedMotion());

    expect(result.current).toBe(false);
    await waitFor(() => expect(result.current).toBe(true));
  });

  it('updates when the setting changes and cleans up the listener', async () => {
    const remove = jest.fn();
    let listener: (enabled: boolean) => void = () => undefined;
    jest.spyOn(AccessibilityInfo, 'isReduceMotionEnabled').mockResolvedValue(false);
    jest.spyOn(AccessibilityInfo, 'addEventListener').mockImplementation(((_: string, cb: (enabled: boolean) => void) => {
      listener = cb;
      return { remove };
    }) as never);

    const { result, unmount } = renderHook(() => useReducedMotion());
    await act(async () => undefined);
    act(() => listener(true));
    expect(result.current).toBe(true);

    unmount();
    expect(remove).toHaveBeenCalled();
  });
});
