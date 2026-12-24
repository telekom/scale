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

const segments = (page) => page.locator('scale-segment');

test.describe('scale-segmented-button selectedIndex', () => {
  test('selects the segment given by the selected-index attribute', async ({
    page,
  }) => {
    await page.setContent(`
      <scale-segmented-button selected-index="2">
        <scale-segment>One</scale-segment>
        <scale-segment>Two</scale-segment>
        <scale-segment>Three</scale-segment>
      </scale-segmented-button>`);
    const group = page.locator('scale-segmented-button');
    await expect(group).toHaveClass(hydrated);

    await expect(segments(page).nth(2)).toHaveJSProperty('selected', true);
    await expect(segments(page).nth(0)).toHaveJSProperty('selected', false);
    await expect(group).toHaveJSProperty('selectedIndex', 2);
  });

  test('selects the segment when selectedIndex changes, without scale-change', async ({
    page,
  }) => {
    await page.setContent(`
      <scale-segmented-button>
        <scale-segment selected>One</scale-segment>
        <scale-segment>Two</scale-segment>
        <scale-segment>Three</scale-segment>
      </scale-segmented-button>`);
    const group = page.locator('scale-segmented-button');
    await expect(group).toHaveClass(hydrated);
    const scaleChange = await page.spyOnEvent('scale-change');

    await group.evaluate((el: any) => (el.selectedIndex = 1));
    await page.waitForChanges();

    await expect(segments(page).nth(1)).toHaveJSProperty('selected', true);
    await expect(segments(page).nth(0)).toHaveJSProperty('selected', false);
    await expect(group).toHaveJSProperty('selectedIndex', 1);
    await expect(segments(page).nth(1).locator('button')).toHaveClass(
      /segment--selected/
    );
    // programmatic changes do not emit scale-change (documented)
    await expect(scaleChange).not.toHaveReceivedEvent();

    // a user click still works after a programmatic change
    await segments(page).nth(2).locator('button').click();
    await page.waitForChanges();
    await expect(segments(page).nth(2)).toHaveJSProperty('selected', true);
    await expect(segments(page).nth(1)).toHaveJSProperty('selected', false);
    await expect(group).toHaveJSProperty('selectedIndex', 2);
    await expect(scaleChange).toHaveReceivedEventTimes(1);
  });

  test('selected-index wins when more than one segment is selected', async ({
    page,
  }) => {
    await page.setContent(`
      <scale-segmented-button selected-index="1">
        <scale-segment selected>One</scale-segment>
        <scale-segment selected>Two</scale-segment>
        <scale-segment>Three</scale-segment>
      </scale-segmented-button>`);
    const group = page.locator('scale-segmented-button');
    await expect(group).toHaveClass(hydrated);

    await expect(segments(page).nth(0)).toHaveJSProperty('selected', false);
    await expect(segments(page).nth(1)).toHaveJSProperty('selected', true);
    await expect(group).toHaveJSProperty('selectedIndex', 1);
  });

  test('without selected-index the selected segment sets selectedIndex', async ({
    page,
  }) => {
    await page.setContent(`
      <scale-segmented-button>
        <scale-segment>One</scale-segment>
        <scale-segment selected>Two</scale-segment>
      </scale-segmented-button>`);
    const group = page.locator('scale-segmented-button');
    await expect(group).toHaveClass(hydrated);
    await expect(group).toHaveJSProperty('selectedIndex', 1);
    await expect(segments(page).nth(1)).toHaveJSProperty('selected', true);
  });
});
