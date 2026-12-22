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
import type { Divider } from './divider';
import './divider';

describe('Divider', () => {
  let element;
  beforeEach(async () => {
    element = document.createElement('scale-divider') as unknown as Divider;
  });

  it('should match snapshot', async () => {
    const page = await render<any>(`<scale-divider></scale-divider>`);
    expect(page.root).toMatchSnapshot();
  });

  it('should match snapshot when horizontal false', async () => {
    const page = await render<any>(
      `<scale-divider vertical=true></scale-divider>`
    );
    expect(page.root.shadowRoot).toBeTruthy();
    expect(page.root).toMatchSnapshot();
  });

  it('should...', async () => {
    element.vertical = true;
    expect(element.getCssClassMap()).toContain('divider--vertical');
  });

  it('should handle style', async () => {
    const page = await render<any>(
      `<scale-divider styles="color:blue;"></scale-divider>`
    );
    expect(page.root).toMatchSnapshot();
  });
});
