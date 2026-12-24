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

  test('does not link headers to the panels of a nested tab navigation', async ({
    page,
  }) => {
    await page.setContent(`
      <scale-tab-nav>
        <scale-tab-header slot="tab">One</scale-tab-header>
        <scale-tab-header slot="tab">Two</scale-tab-header>
        <scale-tab-panel slot="panel">
          Panel one
          <scale-tab-nav>
            <scale-tab-header slot="tab">Inner A</scale-tab-header>
            <scale-tab-header slot="tab">Inner B</scale-tab-header>
            <scale-tab-panel slot="panel">Inner panel A</scale-tab-panel>
            <scale-tab-panel slot="panel">Inner panel B</scale-tab-panel>
          </scale-tab-nav>
        </scale-tab-panel>
        <scale-tab-panel slot="panel">Panel two</scale-tab-panel>
      </scale-tab-nav>
    `);
    await page.waitForChanges();
    const outer = page.locator('scale-tab-nav').first();
    const secondPanel = outer.locator(':scope > scale-tab-panel').nth(1);
    await expect(
      outer.locator(':scope > scale-tab-header').nth(1)
    ).toHaveAttribute(
      'aria-controls',
      (await secondPanel.getAttribute('id')) as string
    );
    await page.getByRole('tab', { name: 'Two' }).click();
    await page.waitForChanges();
    await expect(secondPanel).toBeVisible();
    await page.getByRole('tab', { name: 'One' }).click();
    await page.waitForChanges();
    await page.getByRole('tab', { name: 'Inner B' }).click();
    await page.waitForChanges();
    await expect(page.getByText('Inner panel B')).toBeVisible();
    await expect(page.getByText('Inner panel A')).toBeHidden();
    // the outer navigation keeps its own selection
    await expect(page.getByText('Panel one')).toBeVisible();
  });
});
