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

test.describe('scale-toast', () => {
  test('renders', async ({ page }) => {
    await page.setContent('<scale-toast>Toast message</scale-toast>');
    const element = page.locator('scale-toast');
    await expect(element).toHaveClass(/(^|\s)hydrated(\s|$)/);
  });

  test('the close control is a button that works with the keyboard', async ({
    page,
  }) => {
    await page.setContent(
      '<scale-toast opened fade-duration="0">Toast message</scale-toast>'
    );
    const close = page.getByRole('button', { name: 'Close', exact: true });
    await expect(close).toHaveCount(1);
    await page.keyboard.press('Tab');
    await expect(close).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page.locator('scale-toast')).not.toHaveAttribute('opened');
  });

  test('auto-hide set to true does not close the toast at once', async ({
    page,
  }) => {
    await page.setContent(
      '<scale-toast opened fade-duration="0">Toast message</scale-toast>'
    );
    await page.locator('scale-toast').evaluate((el: any) => {
      el.autoHide = true;
    });
    await page.waitForTimeout(500);
    await expect(page.locator('scale-toast')).toHaveAttribute('opened');
  });

  test('auto-hide="true" closes the toast after the default time', async ({
    page,
  }) => {
    await page.setContent(
      '<scale-toast opened auto-hide="true" fade-duration="0">Toast message</scale-toast>'
    );
    const toast = page.locator('scale-toast');
    await page.waitForTimeout(1000);
    await expect(toast).toHaveAttribute('opened');
    await expect(toast).not.toHaveAttribute('opened', { timeout: 5000 });
  });

  test('auto-hide with a number closes the toast after that time', async ({
    page,
  }) => {
    await page.setContent(
      '<scale-toast opened auto-hide="300" fade-duration="0">Toast message</scale-toast>'
    );
    await expect(page.locator('scale-toast')).not.toHaveAttribute('opened', {
      timeout: 2000,
    });
  });

  test('the hidden toast gets the fade-out animation', async ({ page }) => {
    await page.setContent(
      '<scale-toast opened fade-duration="5000">Toast message</scale-toast>'
    );
    await page.getByRole('button', { name: 'Close', exact: true }).click();
    const base = page.locator('scale-toast .toast');
    await expect(base).toHaveClass(/toast--hide/);
    await expect(base).toHaveCSS('animation-name', 'fadeOut');
  });

  test('a closed toast is hidden and its close button can not get focus', async ({
    page,
  }) => {
    await page.setContent(
      '<scale-toast opened fade-duration="0">Toast message</scale-toast>'
    );
    const toast = page.locator('scale-toast');
    await page.getByRole('button', { name: 'Close', exact: true }).click();
    await expect(toast).not.toHaveAttribute('opened');
    await expect(page.locator('scale-toast .toast')).toHaveCSS(
      'visibility',
      'hidden'
    );
    await page.locator('body').focus();
    await page.keyboard.press('Tab');
    await expect(page.locator('scale-toast .toast__close')).not.toBeFocused();
  });

  test('a closed toast shows again when opened is set as a property', async ({
    page,
  }) => {
    await page.setContent(
      '<scale-toast opened fade-duration="0">Toast message</scale-toast>'
    );
    const toast = page.locator('scale-toast');
    await page.getByRole('button', { name: 'Close', exact: true }).click();
    await expect(toast).not.toHaveAttribute('opened');
    await toast.evaluate((el: any) => {
      el.opened = true;
    });
    const base = page.locator('scale-toast .toast');
    await expect(base).toHaveClass(/toast--show/);
    await expect(base).not.toHaveClass(/toast--hide/);
    await expect(base).toHaveCSS('visibility', 'visible');
  });

  test('open() during the fade-out keeps the toast open', async ({ page }) => {
    await page.setContent(
      '<scale-toast opened fade-duration="600">Toast message</scale-toast>'
    );
    const toast = page.locator('scale-toast');
    await page.getByRole('button', { name: 'Close', exact: true }).click();
    await page.waitForTimeout(100);
    await toast.evaluate((el: any) => el.open());
    await page.waitForTimeout(900);
    await expect(toast).toHaveAttribute('opened');
    await expect(page.locator('scale-toast .toast')).toHaveClass(/toast--show/);
  });

  test('a toast that was never opened is hidden and its close button can not get focus', async ({
    page,
  }) => {
    await page.setContent('<scale-toast>Toast message</scale-toast>');
    const base = page.locator('scale-toast .toast');
    await expect(page.locator('scale-toast')).toHaveClass(/hydrated/);
    await expect(base).toHaveCSS('visibility', 'hidden');
    await page.keyboard.press('Tab');
    await expect(page.locator('scale-toast .toast__close')).not.toBeFocused();
  });

  test('setting opened to false hides an open toast', async ({ page }) => {
    await page.setContent(
      '<scale-toast opened fade-duration="0">Toast message</scale-toast>'
    );
    const base = page.locator('scale-toast .toast');
    await expect(base).toHaveCSS('visibility', 'visible');
    await page.locator('scale-toast').evaluate((el: any) => {
      el.opened = false;
    });
    await expect(base).toHaveCSS('visibility', 'hidden');
  });

  test('setting auto-hide to false while it runs keeps the toast open', async ({
    page,
  }) => {
    await page.setContent(
      '<scale-toast opened auto-hide="1000" fade-duration="0">Toast message</scale-toast>'
    );
    const toast = page.locator('scale-toast');
    await expect(toast).toHaveClass(/hydrated/);
    await page.waitForTimeout(200);
    await toast.evaluate((el: any) => {
      el.autoHide = 'false';
    });
    await page.waitForTimeout(1500);
    await expect(toast).toHaveAttribute('opened');
    await expect(page.locator('scale-toast .toast')).toHaveCSS(
      'visibility',
      'visible'
    );
  });
});
