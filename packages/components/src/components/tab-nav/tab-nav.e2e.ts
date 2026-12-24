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

test.describe('scale-tab-nav', () => {
  test('links each header to its panel when they are interleaved', async ({
    page,
  }) => {
    await page.setContent(`
      <scale-tab-nav>
        <scale-tab-header slot="tab">One</scale-tab-header>
        <scale-tab-panel slot="panel">Panel one</scale-tab-panel>
        <scale-tab-header slot="tab">Two</scale-tab-header>
        <scale-tab-panel slot="panel">Panel two</scale-tab-panel>
      </scale-tab-nav>
    `);
    await page.waitForChanges();
    await expect(page.getByRole('tabpanel')).toHaveText('Panel one');
    await page.getByRole('tab', { name: 'Two' }).click();
    await page.waitForChanges();
    await expect(page.getByRole('tabpanel')).toHaveText('Panel two');
  });

  test('links headers to panels by position when all headers come first', async ({
    page,
  }) => {
    await page.setContent(`
      <scale-tab-nav>
        <scale-tab-header slot="tab">One</scale-tab-header>
        <scale-tab-header slot="tab">Two</scale-tab-header>
        <scale-tab-header slot="tab">Three</scale-tab-header>
        <scale-tab-panel slot="panel">Panel one</scale-tab-panel>
        <scale-tab-panel slot="panel">Panel two</scale-tab-panel>
        <scale-tab-panel slot="panel">Panel three</scale-tab-panel>
      </scale-tab-nav>
    `);
    await page.waitForChanges();
    const tabs = page.locator('scale-tab-header');
    const panels = page.locator('scale-tab-panel');
    for (let i = 0; i < 3; i++) {
      await expect(tabs.nth(i)).toHaveAttribute(
        'aria-controls',
        (await panels.nth(i).getAttribute('id')) as string
      );
      await expect(panels.nth(i)).toHaveAttribute(
        'aria-labelledby',
        (await tabs.nth(i).getAttribute('id')) as string
      );
    }
    await expect(page.getByRole('tabpanel')).toHaveText('Panel one');
    await page.getByRole('tab', { name: 'Three' }).click();
    await page.waitForChanges();
    await expect(page.getByRole('tabpanel')).toHaveText('Panel three');
    await expect(page.locator('scale-tab-header[hidden]')).toHaveCount(0);
  });
  test('keeps sibling pairing when one header has no panel', async ({
    page,
  }) => {
    await page.setContent(`
      <scale-tab-nav>
        <scale-tab-header slot="tab">One</scale-tab-header>
        <scale-tab-panel slot="panel">Panel one</scale-tab-panel>
        <scale-tab-header slot="tab">Two</scale-tab-header>
        <scale-tab-header slot="tab">Three</scale-tab-header>
        <scale-tab-panel slot="panel">Panel three</scale-tab-panel>
      </scale-tab-nav>
    `);
    await page.waitForChanges();
    await expect(page.getByRole('tabpanel')).toHaveText('Panel one');
    await page.getByRole('tab', { name: 'Three' }).click();
    await page.waitForChanges();
    await expect(page.getByRole('tabpanel')).toHaveText('Panel three');
    await page.getByRole('tab', { name: 'Two' }).click();
    await page.waitForChanges();
    await expect(page.getByRole('tabpanel')).toHaveCount(0);
    await expect(page.locator('scale-tab-header').nth(1)).not.toHaveAttribute(
      'aria-controls'
    );
  });
});
