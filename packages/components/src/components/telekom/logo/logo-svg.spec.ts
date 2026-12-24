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
import { render } from '@stencil/vitest';
import './logo-svg';

describe('component prop snapshots', () => {
  let page: any;

  beforeEach(async () => {
    page = await render<any>(`<scale-logo-svg></scale-logo-svg>`);
  });

  const color: string = 'magenta';

  describe('all props', () => {
    it('are not set', async () => {
      await page.waitForChanges();
      expect(page.instance.color).toBe(color);
      expect(page.root).toMatchSnapshot();
    });
    it('are set', async () => {
      const setColor = 'black';
      const setLogoTitle = 'title';

      page.instance.color = setColor;
      page.instance.logoTitle = setLogoTitle;

      await page.waitForChanges();
      expect(page.instance.logoTitle).toBe(setLogoTitle);
      expect(page.instance.color).toBe(setColor);

      expect(page.root).toMatchSnapshot();
    });
  });
});

describe('testing colors', () => {
  let page: any;
  let component: any;

  beforeEach(async () => {
    page = await render<any>(`<div></div>`);
    component = document.createElement('scale-logo-svg');
    page.root.appendChild(component);
    // The Jest page.rootInstance found the first component in the page, which is
    // this appended <scale-logo-svg>. With render(), the root is the <div>, so the
    // tests read the component directly (the element is the component instance).
  });
  it('magenta', async () => {
    const setColor = 'magenta';
    component.color = setColor;
    await page.waitForChanges();
    expect(component.color).toBe(setColor);
  });
  it('black', async () => {
    const setColor = 'white';
    component.color = setColor;
    await page.waitForChanges();
    expect(component.color).toBe(setColor);
  });
  it.each([
    ['magenta', '#e20074'],
    ['white', '#ffffff'],
    ['black', 'black'],
    ['#00ff00', '#00ff00'],
    ['currentColor', 'currentColor'],
  ])('sets the svg fill for color "%s" to "%s"', async (setColor, fill) => {
    component.color = setColor;
    await page.waitForChanges();
    expect(component.querySelector('svg').getAttribute('fill')).toBe(fill);
  });
});
