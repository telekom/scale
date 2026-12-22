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
import type { ChartStackCard } from './chart-stack-card';
import './chart-stack-card';

describe('ChartStack', () => {
  let element;
  beforeEach(async () => {
    element = document.createElement(
      'scale-chart-stack-card'
    ) as unknown as ChartStackCard;
  });

  it('should match snapshot', async () => {
    const page = await render<any>(`
        <scale-chart-stack-card
          heading="Operating System"
          data='[{"type":"Android","value":"55","percentage":"55"},{"type":"IOS","value":"35","percentage":"35"},{"type":"Other","value":"10","percentage":"10"}]'
        ></scale-chart-stack-card>
       `);
    expect(page.root).toMatchSnapshot();
  });

  it('should handle error', () => {
    expect(element.readData('no data')).toEqual([]);
  });

  it('should handle JSON error', () => {
    expect(element.readData(['arraydata', 'arraydata'])).toEqual([
      'arraydata',
      'arraydata',
    ]);
  });
});
