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
import './card';

describe('Card', () => {
  it('should match snapshot', async () => {
    const page = await render<any>(`<scale-card>Label</scale-card>`);
    expect(page.root).toMatchSnapshot();
  });

  it('should handle to prop', async () => {
    const page = await render<any>(
      `<scale-card to="adresse">Label</scale-card>`
    );
    expect(page.instance.to).toBe('adresse');
    expect(page.root).toMatchSnapshot();
  });

  it('should handle target prop', async () => {
    const page = await render<any>(
      `<scale-card target="card target">Label</scale-card>`
    );
    expect(page.instance.target).toBe('card target');
    expect(page.root).toMatchSnapshot();
  });

  it('should handle styles prop', async () => {
    const page = await render<any>(
      `<scale-card styles="color=red">Label</scale-card>`
    );
    expect(page.instance.styles).toBe('color=red');
    expect(page.root).toMatchSnapshot();
  });

  it('should handle rel prop', async () => {
    const page = await render<any>(
      `<scale-card rel="card rel">Label</scale-card>`
    );
    expect(page.instance.rel).toBe('card rel');
    expect(page.root).toMatchSnapshot();
  });

  it('should handle label prop', async () => {
    const page = await render<any>(
      `<scale-card label="card label">Label</scale-card>`
    );
    expect(page.instance.label).toBe('card label');
    expect(page.root).toMatchSnapshot();
  });
});
