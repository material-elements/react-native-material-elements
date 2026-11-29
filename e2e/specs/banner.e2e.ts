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

forEachDesign('banner', 'Banner', design => {
  it('shows every type', async () => {
    await reveal('banner-info');
    await screenshot(`banner-${design}-types`);
    await reveal('banner-error');
    await screenshot(`banner-${design}-error`);
  });

  it('shows icons, children and long content', async () => {
    await reveal('banner-custom-icon');
    await screenshot(`banner-${design}-icons`);
    await reveal('banner-long');
    await screenshot(`banner-${design}-long`);
  });

  it('presses the actions', async () => {
    await press('banner-action-manage');
    await expectReadout('banner-last-action', 'manage');
    await press('banner-action-later');
    await expectReadout('banner-last-action', 'later');
    await reveal('banner-actions');
    await screenshot(`banner-${design}-actions`);
  });

  it('ignores a disabled action', async () => {
    await press('banner-action-update');
    await expectReadout('banner-last-action', 'update');
    await press('banner-action-disabled');
    await expectReadout('banner-last-action', 'update');
  });

  it('dismisses the uncontrolled banner and resets it', async () => {
    await reveal('banner-dismissible');
    await screenshot(`banner-${design}-dismissible`);
    await press('banner-dismissible-close');
    await expectNotExists('banner-dismissible');
    await expectReadout('banner-closed', '1');
    await press('banner-dismissible-reset');
    await expectExists('banner-dismissible');
    await reveal('banner-dismissible');
    await screenshot(`banner-${design}-dismissible-reset`);
  });

  it('hides and shows the controlled banner', async () => {
    await expectReadout('banner-controlled-visible', 'true');
    await press('banner-controlled-close');
    await expectReadout('banner-controlled-visible', 'false');
    await expectNotExists('banner-controlled');
    await reveal('banner-controlled-toggle');
    await screenshot(`banner-${design}-controlled-hidden`);
    await tap('banner-controlled-toggle');
    await expectExists('banner-controlled');
    await expectReadout('banner-controlled-visible', 'true');
  });
});
