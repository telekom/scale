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

test.describe('scale-dropdown', () => {
  test('renders', async ({ page }) => {
    await page.setContent('<scale-dropdown/>');
    const element = page.locator('scale-dropdown');
    await expect(element).toHaveClass(/(^|\s)hydrated(\s|$)/);
  });

  test('emits scale-input and scale-change once when the user picks an option', async ({
    page,
  }) => {
    await page.setContent(`
      <scale-dropdown label="Fruit">
        <option value="apple">Apple</option>
        <option value="pear">Pear</option>
      </scale-dropdown>`);
    await expect(page.locator('scale-dropdown')).toHaveClass(
      /(^|\s)hydrated(\s|$)/
    );
    const scaleInput = await page.spyOnEvent('scale-input');
    const scaleChange = await page.spyOnEvent('scale-change');

    // selectOption fires the native `input` and `change` events.
    await page.locator('scale-dropdown select').selectOption('pear');
    await page.waitForChanges();

    await expect(page.locator('scale-dropdown')).toHaveJSProperty(
      'value',
      'pear'
    );
    await expect(scaleInput).toHaveReceivedEventTimes(1);
    await expect(scaleChange).toHaveReceivedEventTimes(1);
    await expect(scaleChange).toHaveReceivedEventDetail({ value: 'pear' });
  });

  test('controlled: scale-input does not change the value', async ({
    page,
  }) => {
    await page.setContent(`
      <scale-dropdown label="Fruit" controlled value="apple">
        <option value="apple">Apple</option>
        <option value="pear">Pear</option>
      </scale-dropdown>`);
    await expect(page.locator('scale-dropdown')).toHaveClass(
      /(^|\s)hydrated(\s|$)/
    );
    const scaleInput = await page.spyOnEvent('scale-input');

    await page.locator('scale-dropdown select').selectOption('pear');
    await page.waitForChanges();

    await expect(scaleInput).toHaveReceivedEventTimes(1);
    await expect(page.locator('scale-dropdown')).toHaveJSProperty(
      'value',
      'apple'
    );
    await expect(page.locator('scale-dropdown select')).toHaveValue('apple');
  });
});
