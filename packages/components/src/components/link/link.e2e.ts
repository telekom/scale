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

test.describe('scale-link', () => {
  test('renders', async ({ page }) => {
    await page.setContent('<scale-link>default</scale-link>');
    const element = page.locator('scale-link');
    await expect(element).toHaveClass(/(^|\s)hydrated(\s|$)/);
  });

  test('should set tabindex on its inner element', async ({ page }) => {
    await page.setContent(
      '<scale-link inner-tabindex="5">default</scale-link>'
    );
    const element = page.locator('scale-link a');
    await expect(element).toHaveAttribute('tabindex', '5');
  });
  test('uses --color-line-initial for the initial underline', async ({
    page,
  }) => {
    await page.setContent(
      '<scale-link href="#" style="--color-line-initial: rgb(255, 0, 0)">default</scale-link>'
    );
    const anchor = page.locator('scale-link a');
    await expect(anchor).toHaveCSS('text-decoration-color', 'rgb(255, 0, 0)');
  });

  test('draws the initial underline in the text color by default', async ({
    page,
  }) => {
    await page.setContent('<scale-link href="#">default</scale-link>');
    await expect(page.locator('scale-link')).toHaveClass(
      /(^|\s)hydrated(\s|$)/
    );
    const anchor = page.locator('scale-link a');
    const [color, lineColor] = await anchor.evaluate((el) => {
      const style = getComputedStyle(el);
      return [style.color, style.textDecorationColor];
    });
    expect(lineColor).toBe(color);
  });
});
