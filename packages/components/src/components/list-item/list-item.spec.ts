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
import './list-item';

describe('ListItem', () => {
  it('should match snapshot', async () => {
    const page = await render<any>(
      `<scale-list-item>default</scale-list-item>`
    );
    expect(page.root).toMatchSnapshot();
  });
});
