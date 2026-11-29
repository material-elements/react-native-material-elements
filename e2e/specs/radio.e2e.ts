import { forEachDesign, screenshot, scrollToTop } from '../helpers';
import { expectText, scrollAndTap } from '../scrollAnywhere';

forEachDesign('radio', 'Radio', design => {
  beforeEach(async () => {
    await scrollToTop();
  });

  it('selects one option of the group at a time', async () => {
    await expectText('radio-basic-value', 'none');
    await scrollAndTap('radio-basic-banana');
    await expectText('radio-basic-value', 'banana');
    await screenshot(`radio-${design}-selected`);
    await scrollAndTap('radio-basic-cherry');
    await expectText('radio-basic-value', 'cherry');
    await expectText('radio-changes', '2');
  });

  it('selects an option by pressing its label', async () => {
    await scrollAndTap('radio-basic-apple-label');
    await expectText('radio-basic-value', 'apple');
  });

  it('changes the size, the variant and the plan', async () => {
    await scrollAndTap('radio-size-large');
    await expectText('radio-size-value', 'large');
    await scrollAndTap('radio-variant-error');
    await expectText('radio-variant-value', 'error');
    await scrollAndTap('radio-plan-team');
    await expectText('radio-plan-value', 'team');
    await scrollAndTap('radio-start-cherry');
    await expectText('radio-start-value', 'cherry');
    await screenshot(`radio-${design}-variants`);
  });

  it('does not select the disabled option', async () => {
    await scrollAndTap('radio-disabled-two');
    await expectText('radio-disabled-value', 'one');
    await scrollAndTap('radio-disabled-three');
    await expectText('radio-disabled-value', 'three');
    await screenshot(`radio-${design}-disabled`);
  });

  it('resets the values', async () => {
    await scrollAndTap('radio-reset');
    await expectText('radio-basic-value', 'none');
    await expectText('radio-changes', '0');
    await expectText('radio-disabled-value', 'one');
  });
});
