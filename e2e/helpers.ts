/* eslint-disable testing-library/await-async-utils -- Detox `waitFor` is not the testing-library one, every chain is awaited */
import { by, device, element, expect as detoxExpect, waitFor } from 'detox';

export type GalleryDesign = 'material' | 'ios';
export type GalleryThemeVersion = 'v1' | 'v2' | 'v3' | 'v4' | 'v5';
export type GalleryMode = 'light' | 'dark';

export const DESIGNS: GalleryDesign[] = ['material', 'ios'];
export const THEME_VERSIONS: GalleryThemeVersion[] = ['v1', 'v2', 'v3', 'v4', 'v5'];

const LIST_ID = 'gallery-list';
const SCROLL_ID = 'gallery-scroll';
const VISIBLE_PERCENT = 60;
const FIND_TIMEOUT = 15000;

/** Fresh app launch. Detox waits for the JS bundle and for the app to be idle. */
export const launchGallery = async () => {
  await device.launchApp({ newInstance: true, delete: false });
  await waitFor(element(by.id('gallery-title')))
    .toBeVisible()
    .withTimeout(60000);
};

export const tap = async (id: string) => {
  await element(by.id(id)).tap();
};

export const tapText = async (text: string, index = 0) => {
  await element(by.text(text)).atIndex(index).tap();
};

/** Switch the design (`material` or `ios`), theme version and light / dark mode of the whole gallery. */
export const configure = async ({
  design,
  themeVersion,
  mode,
}: {
  design?: GalleryDesign;
  themeVersion?: GalleryThemeVersion;
  mode?: GalleryMode;
}) => {
  if (design) {
    await tap(`gallery-design-${design}`);
  }
  if (themeVersion) {
    await tap(`gallery-theme-${themeVersion}`);
  }
  if (mode) {
    await tap(`gallery-mode-${mode}`);
  }
};

/** Opens a component screen from the list: scrolls the list to the item and taps it. */
export const openComponent = async (id: string) => {
  await waitFor(element(by.id(`gallery-item-${id}`)))
    .toBeVisible(VISIBLE_PERCENT)
    .whileElement(by.id(LIST_ID))
    .scroll(240, 'down');
  await tap(`gallery-item-${id}`);
  await waitFor(element(by.id(`${id}-screen`)))
    .toExist()
    .withTimeout(FIND_TIMEOUT);
};

export const closeComponent = async () => {
  await tap('gallery-back');
  await waitFor(element(by.id('gallery-title')))
    .toBeVisible()
    .withTimeout(FIND_TIMEOUT);
};

/**
 * Scrolls the component screen until the element with the given testID is visible. When the element is above the current
 * position the screen is scrolled back to the top first.
 */
export const scrollTo = async (id: string, direction: 'down' | 'up' = 'down') => {
  try {
    await detoxExpect(element(by.id(id))).toBeVisible(VISIBLE_PERCENT);
    return;
  } catch {
    await scrollToTop();
  }
  await waitFor(element(by.id(id)))
    .toBeVisible(VISIBLE_PERCENT)
    .whileElement(by.id(SCROLL_ID))
    // start the swipe in the upper half so it is not covered by the on-screen keyboard, and at the left edge (inside the
    // screen padding) so it does not begin on a full width control such as a Slider, which captures the touch
    .scroll(200, direction, 0.02, 0.3);
};

export const scrollToTop = async () => {
  await element(by.id(SCROLL_ID)).scrollTo('top');
};

/** Scrolls to the element and taps it. */
export const scrollAndTap = async (id: string) => {
  await scrollTo(id);
  await tap(id);
};

/** Asserts the text of a `Readout` value (or any element with a text) exactly. */
export const expectText = async (id: string, text: string) => {
  await scrollTo(id);
  await detoxExpect(element(by.id(id))).toHaveText(text);
};

export const expectVisible = async (id: string) => {
  await scrollTo(id);
  await detoxExpect(element(by.id(id))).toBeVisible();
};

export const expectNotVisible = async (id: string) => {
  await detoxExpect(element(by.id(id))).not.toBeVisible();
};

export const expectExists = async (id: string) => {
  await waitFor(element(by.id(id)))
    .toExist()
    .withTimeout(FIND_TIMEOUT);
};

export const expectNotExists = async (id: string) => {
  await waitFor(element(by.id(id)))
    .not.toExist()
    .withTimeout(FIND_TIMEOUT);
};

export const typeInto = async (id: string, text: string) => {
  await scrollTo(id);
  await element(by.id(id)).typeText(text);
};

export const clearText = async (id: string) => {
  await element(by.id(id)).clearText();
};

export const replaceText = async (id: string, text: string) => {
  await scrollTo(id);
  await element(by.id(id)).replaceText(text);
};

/**
 * Infinite animations (spinners, skeleton shimmer, indeterminate progress) keep the app "busy" for Detox.
 * Run the test body with synchronization disabled and wait explicitly with `waitFor`.
 */
export const withoutSynchronization = async (body: () => Promise<void>) => {
  await device.disableSynchronization();
  try {
    await body();
  } finally {
    await device.enableSynchronization();
  }
};

/**
 * Saves a screenshot to `e2e/artifacts/<configuration>/screenshots/<name>.png` so the real rendering of the component
 * can be reviewed on the simulator / emulator.
 */
export const screenshot = async (name: string) => {
  await device.takeScreenshot(name.replace(/[^a-zA-Z0-9_-]+/g, '-'));
};

/**
 * Runs the suite once per design. The gallery is launched fresh, switched to the design and the component screen is opened,
 * the tests then run on the real simulator / emulator.
 *
 * @example
 * forEachDesign('button', 'Button', design => {
 *   it('counts the presses', async () => {
 *     await scrollAndTap('button-contained');
 *     await expectText('button-pressed', '1');
 *     await screenshot(`button-${design}`);
 *   });
 * });
 */
export const forEachDesign = (id: string, title: string, suite: (design: GalleryDesign) => void) => {
  describe.each(DESIGNS)(`${title} (%s design)`, design => {
    beforeAll(async () => {
      await launchGallery();
      await configure({ design });
      await openComponent(id);
    });

    suite(design);
  });
};
