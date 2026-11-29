import { forEachDesign, screenshot, scrollTo, scrollToTop } from '../helpers';
import { expectText, expectTextEventually, expectVisible, scrollAndTap } from '../scrollAnywhere';

const VARIATIONS = ['square', 'rounded', 'rounded-sm', 'rounded-md', 'rounded-lg', 'rounded-xl'];

forEachDesign('image', 'Image', design => {
  beforeEach(async () => {
    await scrollToTop();
  });

  it('renders every variation, size and resize mode', async () => {
    await expectVisible('image-default');
    for (const variation of VARIATIONS) {
      await expectVisible(`image-variation-${variation}`);
    }
    await screenshot(`image-${design}-variations`);

    for (const id of ['size', 'wide', 'opacity', 'resize-cover', 'resize-contain', 'resize-stretch']) {
      await expectVisible(`image-${id}`);
    }
    await screenshot(`image-${design}-sizes`);

    await expectVisible('image-fill-container');
    await expectVisible('image-fill');
    await screenshot(`image-${design}-fill`);
  });

  it('loads an image and counts the presses', async () => {
    await expectTextEventually('image-loaded', 'yes', 15000);

    await expectText('image-press-count', '0');
    await scrollAndTap('image-press');
    await scrollAndTap('image-press');
    await expectText('image-press-count', '2');
  });

  it('switches the columns of the image list and selects an item', async () => {
    await expectVisible('image-list');
    await expectText('image-list-columns', '2');
    await expectVisible('image-list-item-0');
    await screenshot(`image-${design}-list-2-columns`);

    await expectText('image-list-selected', 'none');
    await scrollAndTap('image-list-press-1');
    await expectText('image-list-selected', 'item-1');

    await scrollAndTap('image-list-toggle-columns');
    await expectText('image-list-columns', '3');
    await scrollTo('image-list-item-5', 'up');
    await expectVisible('image-list-item-5');
    await screenshot(`image-${design}-list-3-columns`);

    await scrollAndTap('image-list-toggle-columns');
    await expectText('image-list-columns', '2');
  });
});
