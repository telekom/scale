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

test.describe('scale-alert', () => {
  test('renders', async ({ page }) => {
    await page.setContent('<scale-alert>Notification</scale-alert>');
    const element = page.locator('scale-alert');
    await expect(element).toHaveClass(/(^|\s)hydrated(\s|$)/);
  });

  test('the close control is a button that works with the keyboard', async ({
    page,
  }) => {
    await page.setContent('<scale-alert opened>Notification</scale-alert>');
    const close = page.getByRole('button', { name: 'Close', exact: true });
    await expect(close).toHaveCount(1);
    await page.keyboard.press('Tab');
    await expect(close).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page.locator('scale-alert')).not.toHaveAttribute('opened');
  });

  test('the warning variant has a style', async ({ page }) => {
    await page.setContent(
      '<scale-alert opened variant="warning">Notification</scale-alert>'
    );
    await expect(page.locator('scale-alert .alert')).toHaveCSS(
      'background-color',
      'rgb(255, 165, 0)'
    );
  });

  test('the warning variant text has enough contrast on orange', async ({
    page,
  }) => {
    await page.setContent(
      '<scale-alert opened variant="warning" headline="Heads up">Notification</scale-alert>'
    );
    await expect(page.locator('scale-alert .alert')).toHaveCSS(
      'color',
      'rgb(0, 0, 0)'
    );
    await expect(page.locator('scale-alert .alert__headline')).toHaveCSS(
      'color',
      'rgb(0, 0, 0)'
    );
  });

  test('timeout="false" does not close the alert', async ({ page }) => {
    await page.setContent(
      '<scale-alert opened timeout="false">Notification</scale-alert>'
    );
    await page.waitForTimeout(2500);
    await expect(page.locator('scale-alert')).toHaveAttribute('opened');
  });

  test('a timeout attribute uses the given time', async ({ page }) => {
    await page.setContent(
      '<scale-alert opened timeout="3500">Notification</scale-alert>'
    );
    await page.waitForTimeout(2500);
    await expect(page.locator('scale-alert')).toHaveAttribute('opened');
  });

  test('an open alert that moves in the DOM still closes after the timeout', async ({
    page,
  }) => {
    await page.setContent(
      '<div id="a"><scale-alert opened timeout="400">Notification</scale-alert></div><div id="b"></div>'
    );
    const alert = page.locator('scale-alert');
    await expect(alert).toHaveClass(/hydrated/);
    await page.waitForTimeout(100);
    await page.evaluate(() =>
      document
        .getElementById('b')
        .appendChild(document.querySelector('scale-alert'))
    );
    // The timer closes the alert at 400 ms. Check the prop with a short
    // timeout, so a timer that does not run fails the test.
    await expect
      .poll(() => alert.evaluate((el: any) => el.opened), {
        timeout: 1200,
      })
      .toBe(false);
    // Headless Chromium can run the first animation frame after an idle
    // period late on a cold dev server, so the render gets more time.
    await expect(alert).not.toHaveAttribute('opened', { timeout: 5000 });
  });
});
