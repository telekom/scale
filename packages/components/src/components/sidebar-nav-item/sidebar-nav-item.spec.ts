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

import { describe, it, expect } from 'vitest';
import { render } from '@stencil/vitest';
import type { SidebarNavItem } from './sidebar-nav-item';
import './sidebar-nav-item';

describe('SidebarNavItem', () => {
  it('should match snapshot', async () => {
    const page = await render<any>(
      `<scale-sidebar-nav-item></scale-sidebar-nav-item>`
    );
    expect(page.root).toMatchSnapshot();
  });

  it('should match snapshot', async () => {
    const page = await render<any>(`
        <scale-sidebar-nav-item>
          <a href="#">Some foo</a>
        </scale-sidebar-nav-item>`);
    expect(page.root).toMatchSnapshot();
  });

  it('should match snapshot after using currentChanged()', async () => {
    const page = await render<any>(`
        <scale-sidebar-nav-item>
          <a href="#">Some foo</a>
        </scale-sidebar-nav-item>`);

    page.instance.currentChanged('anytext');
    await page.waitForChanges();
    expect(page.root).toMatchSnapshot();
    page.instance.currentChanged(null);
    await page.waitForChanges();
    expect(page.root).toMatchSnapshot();
  });

  it('should match snapshot after using createScreenReaderOnlySpan()', async () => {
    const page = await render<any>(`
        <scale-sidebar-nav-item>
          <a href="#">Some foo</a>
        </scale-sidebar-nav-item>`);
    page.instance.current = 'currentText';
    page.instance.createScreenReaderOnlySpan();
    await page.waitForChanges();
    expect(page.root).toMatchSnapshot();
    page.instance.current = '';
    page.instance.createScreenReaderOnlySpan();
    await page.waitForChanges();
    expect(page.root).toMatchSnapshot();
  });

  it('check default props', async () => {
    const page = await render<any>(
      `<scale-sidebar-nav-item></scale-sidebar-nav-item>`
    );
    expect(page.instance.condensed).toBe(false);
    expect(page.instance.bold).toBe(false);
    expect(page.instance.active).toBe(false);
    expect(page.instance.current).toBeNull();
  });

  it('check props being set', async () => {
    const page = await render<any>(
      `<scale-sidebar-nav-item></scale-sidebar-nav-item>`
    );
    page.root.condensed = true;
    page.root.bold = true;
    page.root.active = true;
    page.root.current = 'current';
    page.root.nestingLevel = 2;
    page.root.styles = 'background : red';
    await page.waitForChanges();
    expect(page.instance.condensed).toBe(true);
    expect(page.instance.bold).toBe(true);
    expect(page.instance.active).toBe(true);
    expect(page.instance.current).toBe('current');
    expect(page.instance.nestingLevel).toBe(2);
    expect(page.instance.styles).toBe('background : red');
  });

  describe('classes', () => {
    it('should handle getCssClassMap() and getBasePartMap()', () => {
      const element = document.createElement(
        'scale-sidebar-nav-item'
      ) as unknown as SidebarNavItem;
      element.bold = true;
      element.condensed = true;
      element.active = true;
      expect(element.getCssClassMap()).toContain('sidebar-nav-item');
      expect(element.getCssClassMap()).toContain('sidebar-nav-item--bold');
      expect(element.getCssClassMap()).toContain('sidebar-nav-item--condensed');
      expect(element.getCssClassMap()).toContain('sidebar-nav-item--active');

      expect(element.getBasePartMap()).toContain('sidebar-nav-item');
      expect(element.getBasePartMap()).toContain('bold');
      expect(element.getBasePartMap()).toContain('condensed');
      expect(element.getBasePartMap()).toContain('active');
    });
  });

  it('should set bold to true if nestingLevel is set to 1', () => {
    const element = document.createElement(
      'scale-sidebar-nav-item'
    ) as unknown as SidebarNavItem;
    expect(element.bold).toBe(false);
    element.nestingLevelChanged(1);
    expect(element.bold).toBe(true);
  });

  it('should set active to true if Watcher currentChanged() is called with a string', () => {
    const element = document.createElement(
      'scale-sidebar-nav-item'
    ) as unknown as SidebarNavItem;
    expect(element.active).toBe(false);
    element.currentChanged('anyString');
    expect(element.active).toBe(true);
  });

  it('should set active to true if componentDidLoad() is called and current has a value', () => {
    const element = document.createElement(
      'scale-sidebar-nav-item'
    ) as unknown as SidebarNavItem;
    element.current = 'anyString';
    element.componentDidLoad();
    expect(element.active).toBe(true);
  });

  /*  it('should set active to true if componentDidLoad() is called and current has a value', () => {
    const element = (document.createElement('scale-sidebar-nav-item') as unknown as SidebarNavItem);
    element.current = 'anyString'
    expect(element.createScreenReaderOnlySpan()).toContainElement()
  }); */
});
