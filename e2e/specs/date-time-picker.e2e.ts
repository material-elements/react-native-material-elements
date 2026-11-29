import { expectExists, expectNotExists, forEachDesign, replaceText, screenshot, scrollTo, scrollToTop, tap } from '../helpers';
import { expectText, scrollAndTap } from '../scrollAnywhere';

forEachDesign('date-time-picker', 'DateTimePicker', design => {
  const isIOS = design === 'ios';

  beforeEach(async () => {
    await scrollToTop();
  });

  it('starts on the fixed dates and times', async () => {
    await expectText('date-picker-value', 'Jan 15, 2024');
    await expectText('date-picker-modal-value', 'Jan 15, 2024');
    await expectText('time-picker-value', '10:30 AM');
    await expectText('time-picker-24-value', '14:45');
    await screenshot(`date-time-picker-${design}-default`);
  });

  it('picks a day, changes the month and the year', async () => {
    await scrollAndTap('date-picker-day-2024-01-20');
    await expectText('date-picker-value', 'Jan 20, 2024');
    await screenshot(`date-time-picker-${design}-day`);
    await scrollAndTap('date-picker-next');
    await scrollAndTap('date-picker-day-2024-02-10');
    await expectText('date-picker-value', 'Feb 10, 2024');
    await scrollAndTap('date-picker-title');
    await scrollAndTap('date-picker-year-2026');
    await scrollAndTap('date-picker-day-2026-02-12');
    await expectText('date-picker-value', 'Feb 12, 2026');
    await expectText('date-picker-changes', '3');
  });

  it('only allows the days between the minimum and the maximum date', async () => {
    await scrollAndTap('date-picker-range-day-2024-01-05');
    await expectText('date-picker-range-value', 'Jan 15, 2024');
    await scrollAndTap('date-picker-range-day-2024-01-18');
    await expectText('date-picker-range-value', 'Jan 18, 2024');
    await screenshot(`date-time-picker-${design}-range`);
  });

  it('picks a month and a year', async () => {
    await scrollAndTap('date-picker-month-mode-month-5');
    await expectText('date-picker-month-mode-value', 'Jun 15, 2024');
    await scrollAndTap('date-picker-year-mode-year-2025');
    await expectText('date-picker-year-mode-value', 'Jan 15, 2025');
    await screenshot(`date-time-picker-${design}-month-year`);
  });

  it('picks a date with the wheel display', async () => {
    await scrollAndTap(isIOS ? 'date-picker-wheel-wheel-day-item-15' : 'date-picker-wheel-day-2024-01-16');
    await expectText('date-picker-wheel-value', 'Jan 16, 2024');
    await screenshot(`date-time-picker-${design}-wheel`);
  });

  it('ignores the disabled picker', async () => {
    await scrollAndTap('date-picker-disabled-day-2024-01-20');
    await expectText('date-picker-disabled-value', 'Jan 15, 2024');
  });

  it('applies the date of the modal only when it is confirmed', async () => {
    await scrollAndTap('date-picker-modal-open');
    await expectExists('date-picker-modal-card');
    await tap('date-picker-modal-day-2024-01-25');
    await screenshot(`date-time-picker-${design}-modal`);
    await tap('date-picker-modal-cancel');
    await expectNotExists('date-picker-modal-card');
    await expectText('date-picker-modal-value', 'Jan 15, 2024');
    await expectText('date-picker-modal-state', 'closed');

    await scrollAndTap('date-picker-modal-open');
    await expectExists('date-picker-modal-card');
    await tap('date-picker-modal-day-2024-01-20');
    await tap('date-picker-modal-confirm');
    await expectNotExists('date-picker-modal-card');
    await expectText('date-picker-modal-value', 'Jan 20, 2024');
    await expectText('date-picker-modal-confirmations', '1');
  });

  it('changes the time', async () => {
    if (isIOS) {
      await scrollAndTap('time-picker-hour-item-10');
      await scrollAndTap('time-picker-minute-item-31');
      await expectText('time-picker-value', '11:31 AM');
      await scrollAndTap('time-picker-period-item-1');
      await expectText('time-picker-value', '11:31 PM');
    } else {
      await scrollAndTap('time-picker-hour-input');
      await replaceText('time-picker-hour-input', '11');
      await tap('time-picker-minute-input');
      await replaceText('time-picker-minute-input', '45');
      await tap('time-picker-hour-input');
      await expectText('time-picker-value', '11:45 AM');
      await scrollAndTap('time-picker-pm');
      await expectText('time-picker-value', '11:45 PM');
      await scrollToTop();
      await tap('date-time-picker-dismiss');
    }
    await scrollTo('time-picker-changes');
    await screenshot(`date-time-picker-${design}-time`);
  });

  it('resets the dates and times', async () => {
    await tap('date-time-picker-reset');
    await expectText('date-picker-value', 'Jan 15, 2024');
    await expectText('date-picker-changes', '0');
    await expectText('time-picker-value', '10:30 AM');
    await expectText('date-picker-modal-confirmations', '0');
  });
});
