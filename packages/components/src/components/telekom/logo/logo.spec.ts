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
import './logo';

describe('component prop snapshots', () => {
  let page: any;

  beforeEach(async () => {
    page = await render<any>(`<scale-logo></scale-logo>`);
  });

  const variant: 'magenta' | 'white' = 'magenta';
  const transparent: boolean = false;
  const size: number = 38;

  describe('all props', () => {
    it('are not set', async () => {
      await page.waitForChanges();
      expect(page.instance.variant).toBe(variant);
      expect(page.instance.transparent).toBe(transparent);
      expect(page.instance.size).toBe(size);

      expect(page.root).toMatchSnapshot();
    });
    it('are set', async () => {
      const setVariant = 'white';
      const setTransparent = true;
      const setSize = 100;
      const setHref = 'https://www.telekom.de/start';

      page.instance.variant = setVariant;
      page.instance.transparent = setTransparent;
      page.instance.size = setSize;
      page.instance.href = setHref;

      await page.waitForChanges();
      expect(page.instance.variant).toBe(setVariant);
      expect(page.instance.transparent).toBe(setTransparent);
      expect(page.instance.size).toBe(setSize);
      expect(page.instance.href).toBe(setHref);

      expect(page.root).toMatchSnapshot();
    });

    it('should handle no link', async () => {
      page.instance.href = '';
      await page.waitForChanges();
      expect(page.root).toMatchSnapshot();
    });
  });
});
