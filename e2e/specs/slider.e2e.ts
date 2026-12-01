import { expect } from '@jest/globals';
import { by, element } from 'detox';
import { forEachDesign, screenshot, scrollTo, scrollToTop } from '../helpers';
import { expectText, expectVisible, scrollAndTap } from '../scrollAnywhere';

const readText = async (id: string) => {
  await expectVisible(id);
  const attributes = await element(by.id(id)).getAttributes();
  const single = 'elements' in attributes ? attributes.elements[0] : attributes;
  return single.text ?? '';
};

const readNumber = async (id: string) => Number(await readText(id));

const readRange = async (id: string) => {
  const [start, end] = (await readText(id)).split(' - ').map(Number);
  return { start, end };
};

forEachDesign('slider', 'Slider', design => {
  beforeEach(async () => {
    await scrollToTop();
  });

  it('shows the default values', async () => {
    await expectText('slider-basic-value', '30');
    await expectText('slider-steps-value', '40');
    await expectText('slider-range-value', '20 - 80');
    await expectText('slider-disabled-changes', '0');
    await screenshot(`slider-${design}-default`);
  });

  it('moves the thumb to the tapped position', async () => {
    await scrollTo('slider-basic');
    await element(by.id('slider-basic')).tap();
    const value = await readNumber('slider-basic-value');
    expect(value).toBeGreaterThanOrEqual(46);
    expect(value).toBeLessThanOrEqual(54);
    expect(await readNumber('slider-basic-changes')).toBeGreaterThanOrEqual(1);
    await screenshot(`slider-${design}-tapped`);
  });

  it('drags the thumb to the right and to the left', async () => {
    await scrollTo('slider-basic');
    await element(by.id('slider-basic')).swipe('right', 'slow', 0.5, 0.1, 0.5);
    const right = await readNumber('slider-basic-value');
    expect(right).toBeGreaterThanOrEqual(45);
    expect(right).toBeLessThanOrEqual(75);
    expect(await readNumber('slider-basic-end')).toBe(right);
    await screenshot(`slider-${design}-dragged-right`);

    await element(by.id('slider-basic')).swipe('left', 'slow', 0.5, 0.9, 0.5);
    const left = await readNumber('slider-basic-value');
    expect(left).toBeGreaterThanOrEqual(25);
    expect(left).toBeLessThanOrEqual(55);
    expect(await readNumber('slider-basic-end')).toBe(left);
  });

  it('snaps the stepped slider to its steps', async () => {
    await scrollTo('slider-steps');
    await element(by.id('slider-steps')).swipe('right', 'slow', 0.5, 0.1, 0.5);
    const value = await readNumber('slider-steps-value');
    expect(value % 10).toBe(0);
    expect(value).toBeGreaterThanOrEqual(40);
    expect(value).toBeLessThanOrEqual(80);
    await screenshot(`slider-${design}-steps`);
  });

  it('shows the formatted and the bounded values', async () => {
    await scrollTo('slider-show-value');
    await element(by.id('slider-show-value')).tap();
    const labelled = await readNumber('slider-show-value-value');
    expect(labelled).toBeGreaterThanOrEqual(46);
    expect(labelled).toBeLessThanOrEqual(54);
    await scrollTo('slider-bounds');
    await element(by.id('slider-bounds')).tap();
    const temperature = await readNumber('slider-bounds-value');
    expect(temperature).toBeGreaterThanOrEqual(10);
    expect(temperature).toBeLessThanOrEqual(20);
    await screenshot(`slider-${design}-bounds`);
  });

  it('drags the thumbs of the range slider', async () => {
    await scrollTo('slider-range');
    await element(by.id('slider-range')).swipe('right', 'slow', 0.2, 0.1, 0.5);
    const first = await readRange('slider-range-value');
    expect(first.start).toBeGreaterThanOrEqual(25);
    expect(first.start).toBeLessThanOrEqual(45);
    expect(first.end).toBe(80);

    await element(by.id('slider-range')).swipe('left', 'slow', 0.2, 0.9, 0.5);
    const second = await readRange('slider-range-value');
    expect(second.end).toBeGreaterThanOrEqual(60);
    expect(second.end).toBeLessThanOrEqual(78);
    expect(second.start).toBe(first.start);
    expect(await readText('slider-range-end')).toBe(`${second.start} - ${second.end}`);
    await screenshot(`slider-${design}-range`);
  });

  it('ignores the touches on the disabled slider', async () => {
    await scrollTo('slider-disabled');
    await element(by.id('slider-disabled')).swipe('right', 'slow', 0.5, 0.1, 0.5);
    await expectText('slider-disabled-changes', '0');
    await screenshot(`slider-${design}-disabled`);
  });

  it('resets the values', async () => {
    await scrollAndTap('slider-reset');
    await expectText('slider-basic-value', '30');
    await expectText('slider-basic-changes', '0');
    await expectText('slider-range-value', '20 - 80');
  });
});
