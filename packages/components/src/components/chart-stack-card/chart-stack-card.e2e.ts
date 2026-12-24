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

test.describe('scale-chart-stack-card', () => {
  test('renders', async ({ page }) => {
    await page.setContent(`<scale-chart-stack-card
      heading="Operating System"
      data='[{"type":"Android","value":"55","percentage":"55"},{"type":"IOS","value":"35","percentage":"35"},{"type":"Other","value":"10","percentage":"10"}]'
    ></scale-chart-stack-card>`);
    const element = page.locator('scale-chart-stack-card');
    await expect(element).toHaveClass(/(^|\s)hydrated(\s|$)/);
  });
  test('uses --scl-chart-stack-card-color set on the host', async ({
    page,
  }) => {
    await page.setContent(`<scale-chart-stack-card
      style="--scl-chart-stack-card-color: rgb(255, 0, 0)"
      heading="Operating System"
      data='[{"type":"Android","value":"55","percentage":"55"},{"type":"IOS","value":"45","percentage":"45"}]'
    ></scale-chart-stack-card>`);
    const bar = page.locator('scale-chart-stack-card .bar__item').first();
    const dot = page.locator('scale-chart-stack-card .legend__item').first();
    await expect(bar).toHaveCSS('background-color', 'rgb(255, 0, 0)');
    await expect(dot).toHaveCSS('background-color', 'rgb(255, 0, 0)');
  });

  test('uses the blue color token by default', async ({ page }) => {
    await page.setContent(`
      <style>:root { --telekom-color-additional-blue-600: rgb(1, 2, 3); }</style>
      <scale-chart-stack-card
        heading="Operating System"
        data='[{"type":"Android","value":"55","percentage":"55"}]'
      ></scale-chart-stack-card>`);
    const bar = page.locator('scale-chart-stack-card .bar__item').first();
    const dot = page.locator('scale-chart-stack-card .legend__item').first();
    await expect(bar).toHaveCSS('background-color', 'rgb(1, 2, 3)');
    await expect(dot).toHaveCSS('background-color', 'rgb(1, 2, 3)');
  });
});
