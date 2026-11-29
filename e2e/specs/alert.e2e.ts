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

forEachDesign('alert', 'Alert', design => {
  it('shows every variant', async () => {
    await reveal('alert-filled-success');
    await screenshot(`alert-${design}-default`);
    await reveal('alert-outlined-error');
    await screenshot(`alert-${design}-outlined`);
    await reveal('alert-ghost-warning');
    await screenshot(`alert-${design}-ghost`);
  });

  it('presses the actions inside the alerts', async () => {
    await press('alert-action');
    await expectReadout('alert-action-count', '1');
    await expectReadout('alert-last-action', 'update');
    await press('alert-action-retry');
    await expectReadout('alert-action-count', '2');
    await expectReadout('alert-last-action', 'retry');
    await reveal('alert-with-action');
    await screenshot(`alert-${design}-actions`);
  });

  it('dismisses the alert and shows it again', async () => {
    await expectReadout('alert-dismissed', 'false');
    await reveal('alert-dismissible');
    await screenshot(`alert-${design}-dismissible`);
    await press('alert-dismiss');
    await expectReadout('alert-dismissed', 'true');
    await expectNotExists('alert-dismissible');
    await press('alert-reset');
    await expectExists('alert-dismissible');
    await expectReadout('alert-dismissed', 'false');
  });

  it('shows icons and long content', async () => {
    await reveal('alert-both-icons');
    await screenshot(`alert-${design}-icons`);
    await reveal('alert-long');
    await screenshot(`alert-${design}-long`);
  });
});
