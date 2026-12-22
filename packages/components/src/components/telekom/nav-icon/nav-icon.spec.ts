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

import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, type RenderResult } from '@stencil/vitest';
import './nav-icon';
describe('nav-icon', () => {
  let page: RenderResult<any>;
  beforeEach(async () => {
    page = await render<any>(`<scale-nav-icon></scale-nav-icon>`);
  });
  it('should match snapshot', async () => {
    expect(page.root).toMatchSnapshot();
  });
  it('should reflect to set attributes/props', async () => {
    const specPage = await render<any>(`<scale-nav-icon
                is-active="true"
                active="true"
                href="href"
                click-link="true"
                icon="icon"
                is-mobile-menu-open="true"
                mobile-menu-open="true"
                ref-mobile-menu-toggle="">
              </scale-nav-icon>`);
    // DEPRECATED - active should replace isActive
    expect(specPage.instance.isActive).toBe(true);
    expect(specPage.instance.active).toBe(true);
    expect(specPage.instance.href).toBe('href');
    expect(specPage.instance.clickLink).toBe('true');
    expect(specPage.instance.icon).toBe('icon');
    // DEPRECATED - active should replace isActive
    expect(specPage.instance.isMobileMenuOpen).toBe(true);
    expect(specPage.instance.mobileMenuOpen).toBe(true);
    expect(specPage.instance.refMobileMenuToggle).toBe('');
  });
  it('should trigger onClick()', async () => {
    page.root.clickLink = vi.fn();
    const anchor = page.root.querySelector(
      '.meta-navigation__item-link'
    ) as HTMLElement;
    await page.waitForChanges();
    anchor.click();
    await page.waitForChanges();
    expect(page.root.clickLink).toHaveBeenCalled();
  });
  it('should trigger onKeyDown', async () => {
    page.root.clickLink = vi.fn();
    page.root.refMobileMenuToggle = () => {};
    const anchor = page.root.querySelector(
      '.meta-navigation__item-link'
    ) as HTMLElement;
    await page.waitForChanges();
    anchor.dispatchEvent(
      new KeyboardEvent('keydown', {
        view: window,
        bubbles: true,
        cancelable: true,
        key: 'Escape',
      })
    );
    await page.waitForChanges();
    expect(page.root.clickLink).toHaveBeenCalled();
  });
  it('should trigger onClick()', async () => {
    page.root.clickLink = vi.fn();
    const anchor = page.root.querySelector(
      '.meta-navigation__item-link'
    ) as HTMLElement;
    await page.waitForChanges();
    anchor.dispatchEvent(
      new KeyboardEvent('keydown', {
        view: window,
        bubbles: true,
        cancelable: true,
        key: 'Escape',
      })
    );
    await page.waitForChanges();
    expect(page.root.clickLink).not.toHaveBeenCalled();
  });
});
