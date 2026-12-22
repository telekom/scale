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
import type { TabHeader } from './tab-header';
import './tab-header';

describe('TabHeader', () => {
  let page;
  beforeEach(async () => {
    page = await render<any>(`<scale-tab-header></scale-tab-header>`);
  });
  it('should match snapshot', async () => {
    expect(page.root).toMatchSnapshot();
  });

  it('should handle selected', async () => {
    const specPage = await render<any>(
      `<scale-tab-header selected=true></scale-tab-header>`
    );
    specPage.root.shadowRoot.querySelector('slot').remove();
    specPage.instance.selected = false;
    await specPage.waitForChanges();
    expect(specPage.root).toMatchSnapshot();
  });

  it('should handle css classes', () => {
    const element = document.createElement(
      'scale-tab-header'
    ) as unknown as TabHeader;

    element.selected = true;
    expect(element.getCssClassMap()).toContain('selected');

    element.hasFocus = true;
    expect(element.getCssClassMap()).toContain('has-focus');

    element.size = 'large';
    expect(element.getCssClassMap()).toContain('large');
  });

  it('should handle blur event', async () => {
    const element = page.root.shadowRoot.host;
    await element.dispatchEvent(new Event('blur'));
    await page.waitForChanges();
    expect(page.instance.hasFocus).toBeFalsy();
  });

  it('should handle focus event', async () => {
    const element = page.root.shadowRoot.host;
    await element.dispatchEvent(new Event('focus'));
    await page.waitForChanges();
    expect(page.instance.hasFocus).toBeTruthy();
  });
});
