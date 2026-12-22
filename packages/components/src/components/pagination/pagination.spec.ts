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
import './pagination';
describe('pagination', () => {
  let page: RenderResult<any>;
  beforeEach(async () => {
    page = await render<any>(`<scale-pagination></scale-pagination>`);
  });
  it('should match snapshot', async () => {
    expect(page.root).toMatchSnapshot();
  });
  it('should reflect to set attributes/props', async () => {
    const specPage = await render<any>(`<scale-pagination
                hide-borders="true"
                hide-border="true"
                page-size="11"
                start-element="2"
                total-elements="33"
                styles="style">
              </scale-pagination>`);
    expect(specPage.instance.hideBorders).toBe(true);
    expect(specPage.instance.hideBorder).toBe(true);
    expect(specPage.instance.pageSize).toBe(11);
    expect(specPage.instance.startElement).toBe(2);
    expect(specPage.instance.totalElements).toBe(33);
    expect(specPage.instance.styles).toBe('style');
  });
  it('should emit when clicked goFirstPage()', async () => {
    const clickSpy = vi.fn();
    document.addEventListener('scale-pagination', clickSpy);
    const buttonElement = page.root.shadowRoot.querySelector(
      '.pagination__first-prompt'
    ) as HTMLElement;
    buttonElement.click();
    await page.waitForChanges();
    expect(clickSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        detail: expect.objectContaining({ direction: 'FIRST' }),
      })
    );
  });
  it('should emit when clicked goPreviousPage()', async () => {
    const clickSpy = vi.fn();
    document.addEventListener('scale-pagination', clickSpy);
    const buttonElement = page.root.shadowRoot.querySelector(
      '.pagination__prev-prompt'
    ) as HTMLElement;
    buttonElement.click();
    await page.waitForChanges();
    expect(clickSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        detail: expect.objectContaining({ direction: 'PREVIOUS' }),
      })
    );
  });
  it('should emit when clicked goNextPage()', async () => {
    const clickSpy = vi.fn();
    document.addEventListener('scale-pagination', clickSpy);
    const buttonElement = page.root.shadowRoot.querySelector(
      '.pagination__next-prompt'
    ) as HTMLElement;
    buttonElement.click();
    await page.waitForChanges();
    expect(clickSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        detail: expect.objectContaining({ direction: 'NEXT' }),
      })
    );
  });
  it('should emit when clicked goLastPage()', async () => {
    const clickSpy = vi.fn();
    document.addEventListener('scale-pagination', clickSpy);
    const buttonElement = page.root.shadowRoot.querySelector(
      '.pagination__last-prompt'
    ) as HTMLElement;
    buttonElement.click();
    await page.waitForChanges();
    expect(clickSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        detail: expect.objectContaining({ direction: 'LAST' }),
      })
    );
  });
  it('should show no start element when total elements is zero', async () => {
    const specPage = await render<any>(`<scale-pagination
                hide-borders="true"
                hide-border="true"
                page-size="11"
                start-element="0"
                total-elements="0"
                styles="style">
              </scale-pagination>`);
    const paginationInfoElement =
      specPage.root.shadowRoot.querySelector('.pagination__info');
    const buttonPrev = specPage.root.shadowRoot.querySelector(
      '.pagination__prev-prompt'
    );
    expect(paginationInfoElement.textContent).toEqual('0-0 / 0');
    expect(buttonPrev.hasAttribute('disabled')).toBe(true);
  });
});
