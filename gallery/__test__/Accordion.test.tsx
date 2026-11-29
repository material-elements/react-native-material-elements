import { act, fireEvent } from '@testing-library/react-native';
import AccordionScreen from '../screens/Accordion';
import { designs, renderScreen } from './renderScreen';

const press = { nativeEvent: { locationX: 0, locationY: 0 } };

beforeEach(() => {
  jest.useFakeTimers();
});

afterEach(() => {
  act(() => {
    jest.runOnlyPendingTimers();
  });
  jest.useRealTimers();
});

describe.each(designs)('Accordion gallery screen (%s design)', design => {
  it('counts the header presses and reports the expansion', () => {
    const { getByTestId } = renderScreen(AccordionScreen, { design });

    expect(getByTestId('accordion-basic-presses').props.children).toBe('0');
    expect(getByTestId('accordion-basic-expanded').props.children).toBe('false');
    fireEvent.press(getByTestId('accordion-basic-header'), press);
    expect(getByTestId('accordion-basic-presses').props.children).toBe('1');
    expect(getByTestId('accordion-basic-expanded').props.children).toBe('true');
    fireEvent.press(getByTestId('accordion-basic-header'), press);
    expect(getByTestId('accordion-basic-presses').props.children).toBe('2');
  });

  it('reports the last expanded item of the list', () => {
    const { getByTestId } = renderScreen(AccordionScreen, { design });

    expect(getByTestId('accordion-faq-last').props.children).toBe('none');
    fireEvent.press(getByTestId('accordion-faq-header-1'), press);
    expect(getByTestId('accordion-faq-last').props.children).toBe('Can I use it on Android?');
    fireEvent.press(getByTestId('accordion-faq-header-2'), press);
    expect(getByTestId('accordion-faq-last').props.children).toBe('Is it themeable?');
  });

  it('ignores the header presses of the disabled accordion', () => {
    const { getByTestId } = renderScreen(AccordionScreen, { design });

    fireEvent.press(getByTestId('accordion-disabled-header'), press);
    expect(getByTestId('accordion-disabled-presses').props.children).toBe('0');
  });

  it('resets the accordions', () => {
    const { getByTestId } = renderScreen(AccordionScreen, { design });

    fireEvent.press(getByTestId('accordion-basic-header'), press);
    fireEvent.press(getByTestId('accordion-reset'), press);
    expect(getByTestId('accordion-basic-presses').props.children).toBe('0');
    expect(getByTestId('accordion-basic-expanded').props.children).toBe('false');
    expect(getByTestId('accordion-faq-last').props.children).toBe('none');
  });
});
