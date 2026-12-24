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

const profileMenu = (attributes = '') => `
  <scale-telekom-profile-menu
    label="Login"
    app-name="App"
    logged-in
    hide-login-settings
    logout-url="#logged-out"
    user-info='{"name": "John Doe", "email": "john@example.com"}'
    service-links='[{"name": "Settings", "href": "javascript:void(0);"}]'
    ${attributes}
  ></scale-telekom-profile-menu>
`;

/** A button or link in the shadow root of the visible user menu */
const userMenuControl = (
  selector: string,
  menu: 'mobile' | 'desktop' = 'mobile'
) =>
  `scale-telekom-profile-menu .user-menu-${menu} app-navigation-user-menu >> ${selector}`;

const openDesktopMenu = (page) =>
  page
    .locator('scale-telekom-profile-menu .user-menu-desktop a[slot="trigger"]')
    .click();

test.describe('scale-telekom-profile-menu', () => {
  test('renders', async ({ page }) => {
    await page.setContent('<scale-telekom-profile-menu />');
    const element = page.locator('scale-telekom-profile-menu');
    await expect(element).toHaveClass(/(^|\s)hydrated(\s|$)/);
  });

  test.describe('mobile', () => {
    test.use({ viewport: { width: 375, height: 812 } });

    test('closes the mobile user menu without an error when an item is clicked', async ({
      page,
    }) => {
      const errors: string[] = [];
      page.on('pageerror', (error) => errors.push(error.message));
      await page.setContent(profileMenu());
      await page.waitForChanges();

      const flyout = page.locator(
        'scale-telekom-profile-menu .user-menu-mobile scale-telekom-nav-flyout'
      );
      await page
        .locator('scale-telekom-profile-menu .user-menu-mobile > button')
        .click();
      await expect(flyout).toHaveAttribute('expanded', '');

      await page.locator(userMenuControl('a[part="item"]')).click();
      await page.waitForChanges();

      expect(errors).toEqual([]);
      await expect(flyout).not.toHaveAttribute('expanded', '');
    });

    const openMobileMenu = async (page) => {
      await page.setContent(profileMenu());
      await page.waitForChanges();
      const trigger = page.locator(
        'scale-telekom-profile-menu .user-menu-mobile > button'
      );
      const flyout = page.locator(
        'scale-telekom-profile-menu .user-menu-mobile scale-telekom-nav-flyout'
      );
      await trigger.click();
      await expect(flyout).toHaveAttribute('expanded', '');
      await expect(trigger).toHaveAttribute('aria-expanded', 'true');
      return { trigger, flyout };
    };

    test('keeps the mobile user menu closed when an item is chosen with Enter', async ({
      page,
    }) => {
      const { trigger, flyout } = await openMobileMenu(page);
      // Enter calls hide() on keydown and again on the click that follows
      await page.locator(userMenuControl('a[part="item"]')).focus();
      await page.keyboard.press('Enter');
      await page.waitForChanges();

      await expect(flyout).not.toHaveAttribute('expanded', '');
      await expect(trigger).toHaveAttribute('aria-expanded', 'false');
      await expect(trigger).toBeFocused();
    });

    test('keeps the mobile user menu closed when an item is chosen with Space', async ({
      page,
    }) => {
      const { trigger, flyout } = await openMobileMenu(page);
      await page.locator(userMenuControl('a[part="item"]')).focus();
      await page.keyboard.press(' ');
      await page.waitForChanges();

      await expect(flyout).not.toHaveAttribute('expanded', '');
      await expect(trigger).toHaveAttribute('aria-expanded', 'false');
      await expect(trigger).toBeFocused();
    });

    test('keeps the mobile user menu closed after a double click on an item', async ({
      page,
    }) => {
      const { trigger, flyout } = await openMobileMenu(page);
      await page.locator(userMenuControl('a[part="item"]')).dblclick();
      await page.waitForChanges();

      await expect(flyout).not.toHaveAttribute('expanded', '');
      await expect(trigger).toHaveAttribute('aria-expanded', 'false');
    });
  });

  test.describe('logout handler', () => {
    test.use({ viewport: { width: 1280, height: 800 } });

    test('calls a logout handler that is set as a function', async ({
      page,
    }) => {
      const errors: string[] = [];
      page.on('pageerror', (error) => errors.push(error.message));
      await page.setContent(profileMenu());
      await page.waitForChanges();
      await page.evaluate(() => {
        (window as any).logoutCalls = 0;
        (
          document.querySelector('scale-telekom-profile-menu') as any
        ).logoutHandler = () => {
          (window as any).logoutCalls++;
        };
      });
      await page.waitForChanges();

      await openDesktopMenu(page);
      await page.locator(userMenuControl('scale-button', 'desktop')).click();
      await page.waitForChanges();

      expect(errors).toEqual([]);
      expect(await page.evaluate(() => (window as any).logoutCalls)).toBe(1);
      // The handler replaces the default navigation to the logout URL
      expect(page.url()).not.toContain('#logged-out');
    });

    test('goes to the logout URL when the logout handler is not a function', async ({
      page,
    }) => {
      const errors: string[] = [];
      page.on('pageerror', (error) => errors.push(error.message));
      await page.setContent(profileMenu('logout-handler="logout()"'));
      await page.waitForChanges();

      await openDesktopMenu(page);
      await page.locator(userMenuControl('scale-button', 'desktop')).click();
      await page.waitForChanges();

      expect(errors).toEqual([]);
      await expect(page).toHaveURL(/#logged-out$/);
    });
  });
});
