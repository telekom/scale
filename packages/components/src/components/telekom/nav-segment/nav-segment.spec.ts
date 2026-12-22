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
import type { NavSegment } from './nav-segment';
import './nav-segment';

describe('NavSegment', async () => {
  let page: RenderResult<any>;
  beforeEach(async () => {
    page = await render<any>(`<scale-nav-segment></scale-nav-segment>`);
  });
  it('smoke test', async () => {
    expect(page.root).toMatchSnapshot();
  });

  it('has slot', async () => {
    page = await render<any>(`
			<scale-nav-segment is-active>
				<div></div>
			</scale-nav-segment>`);
    expect(page.root).toMatchSnapshot();
  });

  it('should react on focus', async () => {
    const mock = vi.fn();
    const anchor = page.root.querySelector(
      '.segment-navigation__item-link'
    ) as HTMLAnchorElement;
    anchor.addEventListener('focus', mock);
    await page.waitForChanges();
    anchor.dispatchEvent(new Event('focus'));
    await page.waitForChanges();
    expect(mock).toHaveBeenCalled();
  });

  it('has class segment-navigation__item', () => {
    const element = document.createElement(
      'scale-nav-segment'
    ) as unknown as NavSegment;
    expect(element.getCssClassMap()).toContain('segment-navigation__item');
  });
});
