import { by, element } from 'detox';
import {
  expectExists,
  expectNotExists,
  expectText,
  forEachDesign,
  scrollTo,
  scrollToTop,
  screenshot,
  tap,
  withoutSynchronization,
} from '../helpers';

// The readouts are at the top of the screen and the demos below it: always start from the top.
const press = async (id: string) => {
  await scrollToTop();
  await scrollTo(id);
  await tap(id);
};
const expectReadout = async (id: string, text: string) => {
  await scrollToTop();
  await expectText(id, text);
};

forEachDesign('backdrop', 'Backdrop', design => {
  // The loader spins forever, which keeps Detox waiting for the app to become idle.
  it('shows the default loader and closes with a press on the dimmed area', async () => {
    await withoutSynchronization(async () => {
      await press('backdrop-open-default');
      await expectExists('backdrop-default-indicator');
      await screenshot(`backdrop-${design}-default`);
      await element(by.id('backdrop-default-root')).tap();
      await expectNotExists('backdrop-default-indicator');
      await expectReadout('backdrop-last-close', 'default');
    });
  });

  it('shows the small custom loader', async () => {
    await withoutSynchronization(async () => {
      await press('backdrop-open-small');
      await expectExists('backdrop-small-indicator');
      await screenshot(`backdrop-${design}-small`);
      await element(by.id('backdrop-small-root')).tap();
      await expectNotExists('backdrop-small-indicator');
      await expectReadout('backdrop-last-close', 'small');
    });
  });

  it('closes the timed backdrop by itself', async () => {
    await withoutSynchronization(async () => {
      await press('backdrop-open-timed');
      await expectExists('backdrop-timed-indicator');
      await expectNotExists('backdrop-timed-indicator');
      await expectReadout('backdrop-last-close', 'timeout');
      await expectReadout('backdrop-open-state', 'none');
    });
  });

  it('shows custom children', async () => {
    await press('backdrop-open-custom');
    await expectExists('backdrop-custom-content');
    await screenshot(`backdrop-${design}-custom`);
    await element(by.id('backdrop-custom-root')).tap();
    await expectNotExists('backdrop-custom-content');
    await expectReadout('backdrop-last-close', 'custom');
    await expectReadout('backdrop-closed', '4');
  });
});
