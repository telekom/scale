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

const hydrated = /(^|\s)hydrated(\s|$)/;

test.describe('scale-toggle-button', () => {
  test('emits scale-click once per click', async ({ page }) => {
    await page.setContent(
      '<scale-toggle-button toggle-button-id="one">One</scale-toggle-button>'
    );
    await expect(page.locator('scale-toggle-button')).toHaveClass(hydrated);
    const scaleClick = await page.spyOnEvent('scale-click');

    await page.locator('scale-toggle-button button').click();
    await page.waitForChanges();

    await expect(scaleClick).toHaveReceivedEventTimes(1);
    await expect(scaleClick).toHaveReceivedEventDetail({
      id: 'one',
      selected: true,
    });
  });
});

test.describe('scale-toggle-group', () => {
  test('emits scale-change once per click', async ({ page }) => {
    await page.setContent(`
      <scale-toggle-group single-select>
        <scale-toggle-button>One</scale-toggle-button>
        <scale-toggle-button>Two</scale-toggle-button>
      </scale-toggle-group>`);
    await expect(page.locator('scale-toggle-group')).toHaveClass(hydrated);
    const scaleChange = await page.spyOnEvent('scale-change');

    await page.locator('scale-toggle-button').nth(1).locator('button').click();
    await page.waitForChanges();

    await expect(scaleChange).toHaveReceivedEventTimes(1);
    await expect(page.locator('scale-toggle-button').nth(1)).toHaveJSProperty(
      'selected',
      true
    );
  });
});
