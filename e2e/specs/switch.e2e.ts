import { forEachDesign, screenshot, scrollTo, scrollToTop } from '../helpers';
import { expectText, scrollAndTap } from '../scrollAnywhere';

forEachDesign('switch', 'Switch', design => {
  beforeEach(async () => {
    await scrollToTop();
  });

  it('shows the default state', async () => {
    await expectText('switch-basic-value', 'off');
    await expectText('switch-toggles', '0');
    await screenshot(`switch-${design}-default`);
  });

  it('toggles the basic switch on and off', async () => {
    await scrollAndTap('switch-basic');
    await expectText('switch-basic-value', 'on');
    await expectText('switch-toggles', '1');
    await screenshot(`switch-${design}-on`);
    await scrollAndTap('switch-basic');
    await expectText('switch-basic-value', 'off');
    await expectText('switch-toggles', '2');
  });

  it('toggles a variant, a size and the android type', async () => {
    await scrollAndTap('switch-variant-primary');
    await scrollTo('switch-variant-warning');
    await expectText('switch-variant-primary-value', 'off');
    await screenshot(`switch-${design}-variants`);
    await scrollAndTap('switch-size-large');
    await expectText('switch-size-large-value', 'off');
    await scrollAndTap('switch-android');
    await expectText('switch-android-value', 'on');
  });

  it('ignores presses on disabled switches', async () => {
    await scrollAndTap('switch-disabled-on');
    await scrollAndTap('switch-disabled-off');
    await expectText('switch-disabled-toggles', '0');
    await screenshot(`switch-${design}-disabled`);
  });

  it('resets the values', async () => {
    await scrollAndTap('switch-basic');
    await scrollAndTap('switch-reset');
    await expectText('switch-basic-value', 'off');
    await expectText('switch-toggles', '0');
  });
});
