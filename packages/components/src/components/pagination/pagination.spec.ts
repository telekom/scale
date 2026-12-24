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
  it.each([
    ['first', 20, 'FIRST', 1],
    ['prev', 10, 'PREVIOUS', 1],
    ['next', 10, 'NEXT', 3],
    ['last', 0, 'LAST', 5],
  ])(
    'should send startElement and currentPage when %s is clicked',
    async (button, startElement, direction, currentPage) => {
      const specPage = await render<any>(`<scale-pagination
                page-size="10"
                start-element="${startElement}"
                total-elements="45">
              </scale-pagination>`);
      const spy = vi.fn();
      specPage.root.addEventListener('scale-pagination', spy);
      const buttonElement = specPage.root.shadowRoot.querySelector(
        `.pagination__${button}-prompt`
      ) as HTMLElement;
      buttonElement.click();
      await specPage.waitForChanges();
      expect(spy).toHaveBeenCalledTimes(1);
      expect(spy.mock.calls[0][0].detail).toEqual({
        startElement: (currentPage - 1) * 10,
        currentPage,
        direction,
      });
    }
  );
  it.each([
    ['page-size="10" start-element="0" total-elements="0"', 'last'],
    ['page-size="0" start-element="0" total-elements="5"', 'next'],
  ])(
    'should send currentPage 1 or more for edge cases (%s)',
    async (attributes, button) => {
      const specPage = await render<any>(
        `<scale-pagination ${attributes}></scale-pagination>`
      );
      const spy = vi.fn();
      specPage.root.addEventListener('scale-pagination', spy);
      specPage.instance[button === 'last' ? 'goLastPage' : 'goNextPage'].call(
        specPage.instance
      );
      await specPage.waitForChanges();
      expect(spy.mock.calls[0][0].detail.currentPage).toBeGreaterThanOrEqual(1);
    }
  );
});
