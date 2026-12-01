import TimelineScreen from '../screens/Timeline';
import { designs, renderScreen } from './renderScreen';

describe.each(designs)('Timeline gallery screen (%s design)', design => {
  it('renders the events with their connectors', () => {
    const { getByTestId, getByText, queryByTestId } = renderScreen(TimelineScreen, { design });

    expect(getByText('Order placed')).toBeTruthy();
    expect(getByTestId('timeline-order-item-0-connector')).toBeTruthy();
    expect(queryByTestId('timeline-order-item-3-connector')).toBeNull();
  });

  it('renders the icon and minimal variations', () => {
    const { getByTestId, getByText } = renderScreen(TimelineScreen, { design });

    expect(getByText('Deploy failed')).toBeTruthy();
    expect(getByTestId('timeline-icons').props.accessibilityRole).toBe('list');
    expect(getByTestId('timeline-minimal-item-2-title')).toBeTruthy();
  });
});
