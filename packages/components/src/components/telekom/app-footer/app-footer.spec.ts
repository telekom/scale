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
import type { AppFooter } from './app-footer';
import './app-footer';

describe('AppFooter', () => {
  let page;
  beforeEach(async () => {
    page = await render<any>(`<scale-app-footer></scale-app-footer>`);
  });

  it('should match snapshot', async () => {
    expect(page.root).toMatchSnapshot();
  });
  it('should handle css classes', () => {
    const element = document.createElement(
      'scale-app-footer'
    ) as unknown as AppFooter;

    element.variant = 'standard';
    expect(element.getCssClassMap()).toContain('footer--variant-standard');
  });
});
