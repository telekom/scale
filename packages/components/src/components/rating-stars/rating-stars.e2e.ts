/**
 * @license
 * Scale https://github.com/telekom/scale
 *
 * Copyright (c) 2021 Egor Kirpichev and contributors, Deutsche Telekom AG
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */

import { expect } from '@playwright/test';
import { test } from '@stencil/playwright';

test.describe('rating-stars', () => {
  test.beforeEach(async ({ page }) => {
    await page.setContent(
      `<scale-rating-stars rating="3"></scale-rating-stars>`
    );
  });

  test('renders', async ({ page }) => {
    await expect(page.locator('scale-rating-stars')).toHaveCount(1);
  });

  test('find div with class rating, which is not null', async ({ page }) => {
    const container = page.locator('scale-rating-stars [part="wrapper"]');
    await expect(container).toHaveCount(1);
  });

  test('click star 3 will return a rating of 5', async ({ page }) => {
    const component = page.locator('scale-rating-stars');
    const star = page.locator('scale-rating-stars [data-value="5"]');
    await expect(component).toHaveJSProperty('rating', 3);
    await star.click();
    await expect(component).toHaveJSProperty('rating', 5);
  });

  test('gets rating of 5 when navigating two to the right with ArrowRight', async ({
    page,
  }) => {
    const component = page.locator('scale-rating-stars');
    const container = page.locator('scale-rating-stars [part="range-slider"]');
    await container.press('Tab');
    await expect(component).toHaveJSProperty('rating', 3);
    await container.press('ArrowRight');
    await expect(component).toHaveJSProperty('rating', 4);
    await container.press('ArrowRight');
    await expect(component).toHaveJSProperty('rating', 5);
  });

  test('clearing stars with two clicks', async ({ page }) => {
    const component = page.locator('scale-rating-stars');
    const star = page.locator('scale-rating-stars [data-value="1"]');
    await expect(component).toHaveJSProperty('rating', 3);
    await star.click();
    await expect(component).toHaveJSProperty('rating', 1);
    await star.click();
    await expect(component).toHaveJSProperty('rating', 0);
  });

  test('gets rating of max when pressing End', async ({ page }) => {
    const component = page.locator('scale-rating-stars');
    const container = page.locator('scale-rating-stars [part="range-slider"]');
    await expect(component).toHaveJSProperty('rating', 3);
    await container.press('Tab');
    await container.press('End');
    await expect(component).toHaveJSProperty('rating', 5);
    await container.press('Home');
    await expect(component).toHaveJSProperty('rating', 0);
  });
});

test.describe('rating-stars size', () => {
  test('uses the small star size for the range input', async ({ page }) => {
    await page.setContent(
      `<scale-rating-stars size="small"></scale-rating-stars>
       <scale-rating-stars star-size="small"></scale-rating-stars>
       <scale-rating-stars></scale-rating-stars>`
    );
    const containers = page.locator('scale-rating-stars [part="container"]');
    await expect(containers).toHaveCount(3);
    const sizes = await containers.evaluateAll((els) =>
      els.map((el) =>
        getComputedStyle(el).getPropertyValue('--stars-size').trim()
      )
    );
    expect(sizes).toEqual(['16px', '16px', '24px']);
  });
});
