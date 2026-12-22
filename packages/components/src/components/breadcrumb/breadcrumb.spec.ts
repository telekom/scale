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
import type { Breadcrumb } from './breadcrumb';
import './breadcrumb';
// import { styles } from './breadcrumb.styles';
// import jss from 'jss';

describe('Breadcrumb', () => {
  /* let element;
  let stylesheet;
  beforeEach(async () => {
    element = (document.createElement('scale-breadcrumb') as unknown as Breadcrumb);
    stylesheet = element.stylesheet = jss.createStyleSheet(styles as any);
  }); */

  let element;
  let page: RenderResult<any>;
  let component;

  beforeEach(async () => {
    page = await render<any>(`<div></div>`);

    component = document.createElement('scale-breadcrumb');
    page.root.appendChild(component);
  });

  it('has class breadcrumb', () => {
    element = document.createElement(
      'scale-breadcrumb'
    ) as unknown as Breadcrumb;
    expect(element.getCssClassMap()).toContain('breadcrumb');
  });

  it('linksArray initially empty', () => {
    element = document.createElement(
      'scale-breadcrumb'
    ) as unknown as Breadcrumb;
    element.setLinksArray();
    expect(element.linksArray.length).toEqual(0);
  });

  it('should match snapshot', async () => {
    // The Jest page.root was the first component in the page (this breadcrumb),
    // not the wrapping <div>.
    expect(component).toMatchSnapshot();
  });

  //  page.instance is undefined => Solution to be found

  it('has no separator', async () => {
    const el1 = document.createElement('a');
    const el2 = document.createElement('a');
    const el3 = document.createElement('span');
    component.appendChild(el1);
    component.appendChild(el2);
    component.appendChild(el3);

    const separator = page.root.querySelectorAll('[slot="separator"]');

    expect(separator.length).toBe(0);
  });

  it('has separator', async () => {
    /* const el1 = document.createElement('a');
    const el2 = document.createElement('a'); */
    const el3 = document.createElement('span');
    el3.setAttribute('slot', 'separator');
    /*  component.appendChild(el1);
    component.appendChild(el2); */
    component.appendChild(el3);

    const separator = page.root.querySelectorAll('[slot="separator"]');

    expect(separator.length).toBe(1);
  });
});
