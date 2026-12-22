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

test.describe('scale-tab-header', () => {
  test('renders', async ({ page }) => {
    await page.setContent(
      '<scale-tab-header slot="tab">General</scale-tab-header>'
    );
    const element = page.locator('scale-tab-header');
    await expect(element).toHaveClass(/(^|\s)hydrated(\s|$)/);
  });

  test('should set size for icons', async ({ page }) => {
    await page.setContent(`
       <scale-tab-header>
         <scale-icon-home-home></scale-icon-home-home> General
       </scale-tab-header>
     `);
    const element = page.locator('scale-icon-home-home');
    await expect(element).toHaveAttribute('size', '20');
  });
});
