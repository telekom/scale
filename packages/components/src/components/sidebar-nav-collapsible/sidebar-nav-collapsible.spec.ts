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

import { describe, it, expect, beforeEach } from 'vitest';
import { render, type RenderResult } from '@stencil/vitest';
import type { SidebarNavCollapsible } from './sidebar-nav-collapsible';
import './sidebar-nav-collapsible';

describe('SidebarNavCollapsible', () => {
  let page: RenderResult<any>;

  describe('snapshots', async () => {
    beforeEach(async () => {
      page = await render<any>(
        `<scale-sidebar-nav-collapsible></scale-sidebar-nav-collapsible>`
      );
    });
    it('smoke test', async () => {
      expect(page.root).toMatchSnapshot();
    });
  });

  describe('emitter', () => {
    beforeEach(async () => {
      page = await render<any>(
        `<scale-sidebar-nav-collapsible></scale-sidebar-nav-collapsible>`
      );
    });

    it('should set expanded to false onClick', async () => {
      page.instance.expanded = true;
      const sidebarNavCollapsible = page.root.shadowRoot.querySelector(
        '.sidebar-nav-collapsible__button'
      );
      await page.waitForChanges();
      sidebarNavCollapsible.dispatchEvent(new Event('click'));
      await page.waitForChanges();
      expect(page.instance.expanded).toBe(false);
    });

    it('exit handleKeydown if event metaKey', async () => {
      const sidebarNavCollapsible = page.root.shadowRoot.querySelector(
        '.sidebar-nav-collapsible__button'
      );
      await page.waitForChanges();
      sidebarNavCollapsible.dispatchEvent(
        new KeyboardEvent('keydown', {
          view: window,
          bubbles: true,
          cancelable: true,
          metaKey: true,
        })
      );
      await page.waitForChanges();
      expect(page.root).toMatchSnapshot();
    });

    it('toggle expanded if event.code = "Space"', async () => {
      page.instance.expanded = true;
      const sidebarNavCollapsible = page.root.shadowRoot.querySelector(
        '.sidebar-nav-collapsible__button'
      );
      await page.waitForChanges();
      sidebarNavCollapsible.dispatchEvent(
        new KeyboardEvent('keydown', {
          view: window,
          bubbles: true,
          cancelable: true,
          code: 'Space',
        })
      );
      await page.waitForChanges();
      expect(page.instance.expanded).toBe(false);
    });
  });

  describe('functions', () => {
    it('nestingLevelChanged turns bold to true', async () => {
      const element = document.createElement(
        'scale-sidebar-nav-collapsible'
      ) as unknown as SidebarNavCollapsible;
      element.bold = false;
      element.nestingLevelChanged(1);
      expect(element.bold).toBe(true);
    });
  });

  describe('has css classes -> getCssClassMap()', () => {
    it('has class component', () => {
      const element = document.createElement(
        'scale-sidebar-nav-collapsible'
      ) as unknown as SidebarNavCollapsible;
      expect(element.getCssClassMap()).toContain('sidebar-nav-collapsible');
    });

    it('has class sidebar-nav-collapsible--condensed', () => {
      const element = document.createElement(
        'scale-sidebar-nav-collapsible'
      ) as unknown as SidebarNavCollapsible;
      element.condensed = true;
      expect(element.getCssClassMap()).toContain(
        'sidebar-nav-collapsible--condensed'
      );
    });

    it('has class sidebar-nav-collapsible--active', () => {
      const element = document.createElement(
        'scale-sidebar-nav-collapsible'
      ) as unknown as SidebarNavCollapsible;
      element.active = true;
      expect(element.getCssClassMap()).toContain(
        'sidebar-nav-collapsible--active'
      );
    });

    it('has class sidebar-nav-collapsible--bold', () => {
      const element = document.createElement(
        'scale-sidebar-nav-collapsible'
      ) as unknown as SidebarNavCollapsible;
      element.bold = true;
      expect(element.getCssClassMap()).toContain(
        'sidebar-nav-collapsible--bold'
      );
    });

    it('has no class sidebar-nav-collapsible--bold by default', () => {
      const element = document.createElement(
        'scale-sidebar-nav-collapsible'
      ) as unknown as SidebarNavCollapsible;
      expect(element.getCssClassMap()).not.toContain(
        'sidebar-nav-collapsible--bold'
      );
    });
  });

  describe('has css classes -> getBasePartMap()', () => {
    it('has class component', () => {
      const element = document.createElement(
        'scale-sidebar-nav-collapsible'
      ) as unknown as SidebarNavCollapsible;
      expect(element.getBasePartMap()).toContain('sidebar-nav-collapsible');
    });

    it('has class sidebar-nav-collapsible--condensed', () => {
      const element = document.createElement(
        'scale-sidebar-nav-collapsible'
      ) as unknown as SidebarNavCollapsible;
      element.condensed = true;
      expect(element.getBasePartMap()).toContain('condensed');
    });

    it('has class sidebar-nav-collapsible--active', () => {
      const element = document.createElement(
        'scale-sidebar-nav-collapsible'
      ) as unknown as SidebarNavCollapsible;
      element.active = true;
      expect(element.getBasePartMap()).toContain('active');
    });
  });
});
