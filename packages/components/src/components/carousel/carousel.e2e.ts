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

test.describe('scale-carousel', () => {
  test('renders', async ({ page }) => {
    await page.setContent('<scale-carousel/>');
    const element = page.locator('scale-carousel');
    await expect(element).toHaveClass(/(^|\s)hydrated(\s|$)/);
  });
  test('can change slides with the keyboard', async ({ page }) => {
    await page.setContent(`
      <scale-carousel>
        <div>
          <div>One</div>
          <div>Two</div>
          <div>Three</div>
        </div>
      </scale-carousel>
    `);
    await page.waitForChanges();
    const slides = page.locator('scale-carousel .carousel__slide');
    const transform = () =>
      slides.first().evaluate((el: HTMLElement) => el.style.transform);
    const next = page.getByRole('button', { name: 'Next slide' });
    const previous = page.getByRole('button', { name: 'Previous slide' });

    await page.keyboard.press('Tab');
    await expect(previous).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(next).toBeFocused();
    await page.keyboard.press('Enter');
    await page.waitForChanges();
    expect(await transform()).toBe('translateX(-100%)');

    await previous.focus();
    await page.keyboard.press('Space');
    await page.waitForChanges();
    expect(await transform()).toBe('translateX(0%)');

    const third = page.getByRole('button', { name: 'Slide 3' });
    await third.focus();
    await page.keyboard.press('Enter');
    await page.waitForChanges();
    expect(await transform()).toBe('translateX(-200%)');
    await expect(third).toHaveAttribute('aria-current', 'true');
    await expect(
      page.getByRole('button', { name: 'Slide 1' })
    ).not.toHaveAttribute('aria-current');
  });

  test('uses the label props for the controls', async ({ page }) => {
    await page.setContent(`
      <scale-carousel
        aria-label-previous="Zurück"
        aria-label-next="Weiter"
        aria-label-slide="Folie $index"
      >
        <div><div>One</div><div>Two</div></div>
      </scale-carousel>
    `);
    await page.waitForChanges();
    await expect(page.getByRole('button', { name: 'Zurück' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Weiter' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Folie 2' })).toHaveCount(1);
  });

  test('falls back to the default slide label when the prop is unset or blank', async ({
    page,
  }) => {
    await page.setContent(`
      <scale-carousel>
        <div><div>One</div><div>Two</div></div>
      </scale-carousel>
    `);
    await page.waitForChanges();
    const carousel = page.locator('scale-carousel');
    await carousel.evaluate((el: any) => (el.ariaLabelSlide = '  '));
    await page.waitForChanges();
    await expect(page.getByRole('button', { name: 'Slide 2' })).toHaveCount(1);
    await carousel.evaluate((el: any) => (el.ariaLabelSlide = undefined));
    await page.waitForChanges();
    await expect(page.getByRole('button', { name: 'Slide 2' })).toHaveCount(1);
  });
});
