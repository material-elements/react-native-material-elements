import { forEachDesign, screenshot, scrollToTop } from '../helpers';
import { expectText, expectVisible, scrollAndTap } from '../scrollAnywhere';

forEachDesign('stack', 'Stack', design => {
  beforeEach(async () => {
    await scrollToTop();
  });

  it('renders the column and row stacks', async () => {
    for (const id of ['column-0', 'column-8', 'column-16', 'row']) {
      await expectVisible(`stack-${id}`);
    }
    await screenshot(`stack-${design}-column-and-row`);
  });

  it('changes the spacing, the direction and the number of children', async () => {
    await expectText('stack-spacing', '8');
    await scrollAndTap('stack-spacing-inc');
    await expectText('stack-spacing', '16');
    await expectVisible('stack-controlled');
    await screenshot(`stack-${design}-spacing-16`);

    await scrollAndTap('stack-spacing-dec');
    await scrollAndTap('stack-spacing-dec');
    await scrollAndTap('stack-spacing-dec');
    await expectText('stack-spacing', '0');

    await expectText('stack-direction', 'column');
    await scrollAndTap('stack-toggle-direction');
    await expectText('stack-direction', 'row');
    await expectVisible('stack-controlled-item-3');
    await screenshot(`stack-${design}-row`);

    await expectText('stack-count', '3');
    await scrollAndTap('stack-add');
    await expectText('stack-count', '4');
    await expectVisible('stack-controlled-item-4');
    await scrollAndTap('stack-remove');
    await scrollAndTap('stack-remove');
    await expectText('stack-count', '2');
    await screenshot(`stack-${design}-two-items`);
  });

  it('presses the buttons of the button stack', async () => {
    await expectText('stack-pressed', 'none');
    await scrollAndTap('stack-button-cancel');
    await expectText('stack-pressed', 'cancel');
    await scrollAndTap('stack-button-save');
    await expectText('stack-pressed', 'save');
    await scrollAndTap('stack-button-delete');
    await expectText('stack-pressed', 'delete');
    await screenshot(`stack-${design}-buttons`);
  });
});
