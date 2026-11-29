import { forEachDesign, screenshot, scrollToTop } from '../helpers';
import { expectText, expectVisible, scrollAndTap } from '../scrollAnywhere';

const LAYOUT_ITEMS = ['full', 'four', 'eight', 'half-a', 'half-b', 'quarter-a', 'quarter-b', 'quarter-c', 'quarter-d'];

forEachDesign('grid', 'Grid', design => {
  beforeEach(async () => {
    await scrollToTop();
  });

  it('renders the 12 column layout and the spaced grid', async () => {
    await expectVisible('grid-layout');
    for (const id of LAYOUT_ITEMS) {
      await expectVisible(`grid-item-${id}`);
    }
    await screenshot(`grid-${design}-layout`);

    for (const number of [1, 2, 3, 4]) {
      await expectVisible(`grid-spaced-item-${number}`);
    }
    await screenshot(`grid-${design}-spacing`);
  });

  it('changes the spacing and the column span of the controlled grid', async () => {
    await expectText('grid-spacing', '8');
    await scrollAndTap('grid-spacing-inc');
    await scrollAndTap('grid-spacing-inc');
    await expectText('grid-spacing', '24');
    await expectVisible('grid-controlled');
    await screenshot(`grid-${design}-spacing-24`);

    await scrollAndTap('grid-spacing-dec');
    await scrollAndTap('grid-spacing-dec');
    await scrollAndTap('grid-spacing-dec');
    await expectText('grid-spacing', '0');

    await expectText('grid-size', '6');
    await scrollAndTap('grid-next-size');
    await expectText('grid-size', '8');
    await expectVisible('grid-controlled-first');
    await screenshot(`grid-${design}-size-8`);
    await scrollAndTap('grid-next-size');
    await expectText('grid-size', '12');
    await screenshot(`grid-${design}-size-12`);
  });

  it('switches the columns of the FlatGrid and selects a cell', async () => {
    await expectText('grid-flat-columns', '3');
    await expectVisible('grid-flat-item-1');
    await screenshot(`grid-${design}-flat-3-columns`);

    await expectText('grid-flat-selected', 'none');
    await scrollAndTap('grid-flat-item-2');
    await expectText('grid-flat-selected', 'item-2');

    await scrollAndTap('grid-flat-toggle-columns');
    await expectText('grid-flat-columns', '4');
    await expectVisible('grid-flat-item-1');
    await screenshot(`grid-${design}-flat-4-columns`);
    await scrollAndTap('grid-flat-item-3');
    await expectText('grid-flat-selected', 'item-3');
  });
});
