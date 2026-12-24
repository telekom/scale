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

test.describe('scale-progress-bar', () => {
  test('renders', async ({ page }) => {
    await page.setContent('<scale-progress-bar/>');
    const element = page.locator('scale-progress-bar');
    await expect(element).toHaveClass(/(^|\s)hydrated(\s|$)/);
  });

  test('applies the deprecated customColor to the bar', async ({ page }) => {
    await page.setContent(
      '<scale-progress-bar percentage="40" custom-color="rgb(255, 0, 0)"></scale-progress-bar>'
    );
    const inner = page.locator('scale-progress-bar [part="inner"]');
    await expect(inner).toHaveCSS('background-color', 'rgb(255, 0, 0)');
  });

  test('keeps the --bar-color override when customColor is not set', async ({
    page,
  }) => {
    await page.setContent(
      '<scale-progress-bar percentage="40" style="--bar-color: rgb(0, 128, 0)"></scale-progress-bar>'
    );
    const inner = page.locator('scale-progress-bar [part="inner"]');
    await expect(inner).toHaveCSS('background-color', 'rgb(0, 128, 0)');
  });
});
