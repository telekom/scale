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
});
