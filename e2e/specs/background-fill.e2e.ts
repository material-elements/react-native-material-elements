import { forEachDesign, screenshot, scrollToTop } from '../helpers';
import { expectText, expectVisible, scrollAndTap } from '../scrollAnywhere';

forEachDesign('background-fill', 'BackgroundFill', design => {
  beforeEach(async () => {
    await scrollToTop();
  });

  it('renders the content above the image, the overlays and the solid color', async () => {
    for (const id of ['plain', 'overlay', 'custom-overlay', 'solid']) {
      await expectVisible(`background-fill-${id}`);
    }
    await expectVisible('background-fill-plain-title');
    await expectVisible('background-fill-overlay-title');
    await screenshot(`background-fill-${design}-demos`);
  });

  it('toggles the overlay and cycles the resize mode', async () => {
    await expectText('background-fill-overlay-value', 'on');
    await expectVisible('background-fill-controlled');
    await screenshot(`background-fill-${design}-overlay-on`);

    await scrollAndTap('background-fill-toggle-overlay');
    await expectText('background-fill-overlay-value', 'off');
    await expectVisible('background-fill-controlled');
    await screenshot(`background-fill-${design}-overlay-off`);

    await expectText('background-fill-resize-mode', 'cover');
    await scrollAndTap('background-fill-next-mode');
    await expectText('background-fill-resize-mode', 'contain');
    await expectVisible('background-fill-controlled');
    await screenshot(`background-fill-${design}-contain`);
    await scrollAndTap('background-fill-next-mode');
    await expectText('background-fill-resize-mode', 'stretch');
    await scrollAndTap('background-fill-next-mode');
    await expectText('background-fill-resize-mode', 'cover');
  });

  it('presses a button rendered on top of the image', async () => {
    await expectText('background-fill-pressed', '0');
    await scrollAndTap('background-fill-action');
    await scrollAndTap('background-fill-action');
    await expectText('background-fill-pressed', '2');
    await screenshot(`background-fill-${design}-pressed`);
  });
});
