import { by, element } from 'detox';
import { expectExists, expectNotExists, expectText, forEachDesign, scrollTo, scrollToTop, screenshot, tap } from '../helpers';

// The readouts are at the top of the screen and the demos below it: always start from the top.
const reveal = async (id: string) => {
  await scrollToTop();
  await scrollTo(id);
};
const press = async (id: string) => {
  await reveal(id);
  await tap(id);
};
const expectReadout = async (id: string, text: string) => {
  await scrollToTop();
  await expectText(id, text);
};

forEachDesign('tooltip', 'Tooltip and Popover', design => {
  const closeWithBackdrop = async (id: string) => {
    await element(by.id(id)).tap({ x: 5, y: 5 });
  };

  it.each(['top', 'bottom', 'left', 'right'])('opens the %s tooltip with a press and closes it', async placement => {
    await press(`tooltip-${placement}`);
    await expectExists(`tooltip-${placement}-content`);
    await screenshot(`tooltip-${design}-${placement}`);
    await closeWithBackdrop(`tooltip-${placement}-backdrop`);
    await expectNotExists(`tooltip-${placement}-content`);
    await expectReadout('tooltip-last-event', `${placement}:close`);
  });

  it('opens the tooltip with a long press', async () => {
    await reveal('tooltip-longpress');
    await element(by.id('tooltip-longpress')).longPress();
    await expectExists('tooltip-longpress-content');
    await expectReadout('tooltip-last-event', 'longpress:open');
    await screenshot(`tooltip-${design}-longpress`);
    await closeWithBackdrop('tooltip-longpress-backdrop');
    await expectNotExists('tooltip-longpress-content');
  });

  it('shows the tooltip with an arrow after its delay', async () => {
    await press('tooltip-arrow');
    await expectExists('tooltip-arrow-content');
    await screenshot(`tooltip-${design}-arrow`);
    await closeWithBackdrop('tooltip-arrow-backdrop');
    await expectNotExists('tooltip-arrow-content');
  });

  it('does not open a disabled tooltip', async () => {
    await press('tooltip-disabled');
    await expectNotExists('tooltip-disabled-content');
    await expectReadout('tooltip-last-event', 'arrow:close');
  });

  it('opens and closes the controlled tooltip', async () => {
    await press('tooltip-controlled-toggle');
    await expectExists('tooltip-controlled-content');
    await screenshot(`tooltip-${design}-controlled`);
    await closeWithBackdrop('tooltip-controlled-backdrop');
    await expectNotExists('tooltip-controlled-content');
    await expectReadout('tooltip-controlled-open', 'false');
  });

  it.each(['basic', 'arrow', 'right'])('opens the %s popover and closes it', async name => {
    await press(`popover-${name}`);
    await expectExists(`popover-${name}-content`);
    await screenshot(`popover-${design}-${name}`);
    await closeWithBackdrop(`popover-${name}-backdrop`);
    await expectNotExists(`popover-${name}-content`);
    await expectReadout('popover-last-event', `${name}:close`);
  });

  it('presses a button inside the popover', async () => {
    await press('popover-rich-toggle');
    await expectExists('popover-rich-content');
    await screenshot(`popover-${design}-rich`);
    await tap('popover-rich-action');
    await expectNotExists('popover-rich-content');
    await expectReadout('popover-action-count', '1');
    await expectReadout('popover-controlled-open', 'false');
  });
});
