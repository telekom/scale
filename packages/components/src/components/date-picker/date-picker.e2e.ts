/**
 * @license
 * Scale https://github.com/telekom/scale
 *
 * Copyright (c) 2026 Umut Alisoglu
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/.
 */

import { expect } from '@playwright/test';
import { test } from '@stencil/playwright';

test.describe('scale-date-picker', () => {
  test('keeps a visually hidden label as the accessible name', async ({
    page,
  }) => {
    await page.setContent(
      '<scale-date-picker label="Start date" hide-label-visually></scale-date-picker>'
    );
    const input = page.locator('scale-date-picker .duet-date__input');
    await expect(input).toBeAttached();
    await expect(input).toHaveAccessibleName('Start date');

    const label = page.locator('scale-date-picker .date-picker__label');
    const size = await label.evaluate((el) => {
      const rect = el.getBoundingClientRect();
      return { width: rect.width, height: rect.height };
    });
    expect(size.width).toBeLessThanOrEqual(1);
    expect(size.height).toBeLessThanOrEqual(1);

    await input.focus();
    await page.waitForChanges();
    await expect(input).toHaveAccessibleName('Start date');

    await page
      .locator('scale-date-picker')
      .evaluate((el: any) => (el.hideLabelVisually = false));
    await page.waitForChanges();
    await expect(input).toHaveAccessibleName('Start date');
    expect(
      await label.evaluate((el) => el.getBoundingClientRect().height)
    ).toBeGreaterThan(1);
  });
});
