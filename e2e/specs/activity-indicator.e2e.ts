import { device } from 'detox';
import {
  configure,
  DESIGNS,
  expectExists,
  expectNotExists,
  expectText,
  launchGallery,
  openComponent,
  scrollTo,
  scrollToTop,
  screenshot,
  tap,
} from '../helpers';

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

// The screen is full of spinners that animate forever, Detox would wait for the app to become idle for ever:
// the whole suite runs without synchronization (forEachDesign would open the screen with synchronization on).
describe.each(DESIGNS)('ActivityIndicator (%s design)', design => {
  beforeAll(async () => {
    await launchGallery();
    await configure({ design });
    await device.disableSynchronization();
    await openComponent('activity-indicator');
  });

  afterAll(async () => {
    await device.enableSynchronization();
  });

  it('shows the sizes', async () => {
    await expectExists('activity-indicator-small');
    await reveal('activity-indicator-large');
    await screenshot(`activity-indicator-${design}-sizes`);
  });

  it('shows every variant', async () => {
    await reveal('activity-indicator-primary');
    await reveal('activity-indicator-lightGray');
    await screenshot(`activity-indicator-${design}-variants`);
  });

  it('shows the custom colors', async () => {
    await reveal('activity-indicator-color');
    await screenshot(`activity-indicator-${design}-colors`);
  });

  it('stops the controlled indicator and hides it', async () => {
    await expectReadout('activity-indicator-animating', 'true');
    await reveal('activity-indicator-controlled');
    await screenshot(`activity-indicator-${design}-animating`);
    await press('activity-indicator-toggle');
    await expectReadout('activity-indicator-animating', 'false');
    await expectExists('activity-indicator-hidden-label');
    await reveal('activity-indicator-controlled');
    await screenshot(`activity-indicator-${design}-stopped`);
  });

  it('keeps the stopped indicator visible and starts it again', async () => {
    await press('activity-indicator-toggle-hides');
    await expectReadout('activity-indicator-hides', 'false');
    await expectNotExists('activity-indicator-hidden-label');
    await reveal('activity-indicator-controlled');
    await screenshot(`activity-indicator-${design}-stopped-visible`);
    await press('activity-indicator-toggle');
    await expectReadout('activity-indicator-animating', 'true');
    await press('activity-indicator-toggle-hides');
    await expectReadout('activity-indicator-hides', 'true');
  });
});
