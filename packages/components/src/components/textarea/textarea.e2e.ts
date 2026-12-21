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

test.describe('scale-textarea', () => {
  test('keeps a visually hidden label as the accessible name', async ({
    page,
  }) => {
    await page.setContent(
      '<scale-textarea label="Description" hide-label-visually></scale-textarea>'
    );
    const input = page.locator('scale-textarea textarea');
    await expect(input).toHaveAccessibleName('Description');
    const label = page.locator('scale-textarea label');
    const size = await label.evaluate((el) => {
      const rect = el.getBoundingClientRect();
      return { width: rect.width, height: rect.height };
    });
    expect(size.width).toBeLessThanOrEqual(1);
    expect(size.height).toBeLessThanOrEqual(1);

    await input.focus();
    await input.pressSequentially('A note');
    await page.waitForChanges();
    await expect(input).toHaveAccessibleName('Description');

    await page
      .locator('scale-textarea')
      .evaluate((el: any) => (el.hideLabelVisually = false));
    await page.waitForChanges();
    await expect(input).toHaveAccessibleName('Description');
    expect(
      await label.evaluate((el) => el.getBoundingClientRect().height)
    ).toBeGreaterThan(1);
  });

  test('renders', async ({ page }) => {
    await page.setContent('<scale-textarea/>');
    const element = page.locator('scale-textarea');
    await expect(element).toHaveClass(/(^|\s)hydrated(\s|$)/);
  });

  test('should have textarea--hide-label class when hide-label-visually is set', async ({
    page,
  }) => {
    await page.setContent(
      '<scale-textarea label="My Label" hide-label-visually></scale-textarea>'
    );
    const wrapper = page.locator('scale-textarea .textarea');
    await expect(wrapper).toHaveClass(/(^|\s)textarea--hide-label(\s|$)/);
  });

  // optional
  test('should NOT have textarea--hide-label class when hide-label-visually is not set', async ({
    page,
  }) => {
    await page.setContent('<scale-textarea label="My Label"></scale-textarea>');
    const wrapper = page.locator('scale-textarea .textarea');
    await expect(wrapper).not.toHaveClass(/(^|\s)textarea--hide-label(\s|$)/);
  });
});
