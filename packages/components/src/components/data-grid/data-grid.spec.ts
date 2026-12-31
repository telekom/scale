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
import { render } from '@stencil/vitest';
import './data-grid';
import '../checkbox/checkbox';
import '../dropdown-select/dropdown-select';
import '../switch/switch';
import '../text-field/text-field';
import { HTMLCell } from './cell-handlers/html-cell';

class ResizeObserverMock {
  observe() {}
  unobserve() {}
  disconnect() {}
}

describe('DataGrid', () => {
  beforeEach(() => {
    (globalThis as any).ResizeObserver = ResizeObserverMock;
  });

  it.each(['light DOM', 'nested shadow DOM'])(
    'measures automatic HTML cell widths after components in %s are ready',
    async (location) => {
      // waitForChanges() of render() also waits for componentOnReady() of nested
      // elements, which this test keeps pending on purpose. Until the cell is
      // hydrated, wait only for the Stencil render cycle (two animation frames).
      const nextRender = () =>
        new Promise<void>((resolve) =>
          requestAnimationFrame(() => requestAnimationFrame(() => resolve()))
        );
      let hydrated = false;
      let finishHydration: () => void;
      const ready = new Promise<void>((resolve) => {
        finishHydration = () => {
          hydrated = true;
          resolve();
        };
      });
      const content = document.createElement(
        'scale-delayed-cell'
      ) as HTMLElement & {
        componentOnReady: () => Promise<void>;
      };
      content.textContent = 'Delayed content';
      content.componentOnReady = () => ready;

      const wrapper = document.createElement(
        'scale-cell-wrapper'
      ) as HTMLElement & {
        componentOnReady: () => Promise<HTMLElement>;
      };
      if (location === 'nested shadow DOM') {
        wrapper.componentOnReady = async () => {
          if (!wrapper.shadowRoot) {
            const nested = document.createElement('scale-nested-cell');
            nested.attachShadow({ mode: 'open' }).appendChild(content);
            wrapper.attachShadow({ mode: 'open' }).appendChild(nested);
          }
          return wrapper;
        };
      } else {
        wrapper.appendChild(content);
      }

      const page = await render<any>('<scale-data-grid></scale-data-grid>');
      page.root.fields = [{ type: 'html', display: 'inline', width: 'auto' }];
      page.root.rows = [[wrapper]];
      await nextRender();

      const measurement = page.root.shadowRoot.querySelector(
        '.data-grid__auto-width-check td'
      );
      Object.defineProperties(measurement, {
        offsetParent: { get: () => page.root },
        clientWidth: { get: () => (hydrated ? 120 : 12) },
      });
      page.root.rows = [...page.root.rows];
      await nextRender();
      expect(page.root.fields[0].width).toBe('auto');

      finishHydration();
      await page.waitForChanges();
      expect(page.root.fields[0].width).toBe(120);
    }
  );

  it('renders html cell content inline when display is inline', async () => {
    const inlineButton = document.createElement('button');
    inlineButton.textContent = 'Open details';

    const page = await render<any>('<scale-data-grid></scale-data-grid>');

    page.root.fields = [
      {
        type: 'html',
        display: 'inline',
        label: 'Action',
        width: 120,
      },
    ];
    page.root.rows = [[inlineButton]];

    await page.waitForChanges();

    expect(page.root.shadowRoot.querySelector('.tbody__nested')).toBeNull();
    expect(
      page.root.shadowRoot.querySelector('.tbody__cell button').textContent
    ).toBe('Open details');
  });

  it('keeps html cell content nested by default', async () => {
    const nestedContent = document.createElement('div');
    nestedContent.textContent = 'Nested details';

    const page = await render<any>('<scale-data-grid></scale-data-grid>');

    page.root.fields = [
      {
        type: 'html',
        label: 'Details',
        width: 96,
      },
    ];
    page.root.rows = [[nestedContent]];

    await page.waitForChanges();

    expect(
      page.root.shadowRoot.querySelector('.tbody__cell scale-button')
    ).toBeTruthy();
    expect(
      page.root.shadowRoot.querySelector('.tbody__nested div').textContent
    ).toBe('Nested details');
  });

  it('uses the longest inline html content for auto width checks', () => {
    const shortButton = document.createElement('button');
    shortButton.textContent = 'Open';
    const longButton = document.createElement('button');
    longButton.textContent = 'Open ticket details';

    const longestContent = HTMLCell.getLongestContent({
      rows: [[shortButton], [longButton]],
      columnIndex: 0,
      field: { display: 'inline' },
    });

    expect(longestContent).toBe(longButton);
  });

  it('uses inline html content with empty text for auto width checks', () => {
    const iconOnlyButton = document.createElement('button');
    iconOnlyButton.setAttribute('aria-label', 'Open details');

    const longestContent = HTMLCell.getLongestContent({
      rows: [[iconOnlyButton]],
      columnIndex: 0,
      field: { display: 'inline' },
    });

    expect(longestContent).toBe(iconOnlyButton);
  });

  it('should forward accessibility titles to prefix and suffix text cell icons', async () => {
    const page = await render<any>(
      `<scale-data-grid hide-menu hide-info fields='[{"type":"text","label":"Attachment","iconPrefix":"action-download","iconPrefixAccessibilityTitle":"Download attachment","iconSuffix":"action-download","iconSuffixAccessibilityTitle":"Attachment ready"}]' rows='[["Invoice.pdf"]]'></scale-data-grid>`
    );

    const icons = page.root.shadowRoot.querySelectorAll(
      'scale-icon-action-download'
    ) as NodeListOf<HTMLElement>;

    expect(icons).toHaveLength(2);
    expect(icons[0].getAttribute('accessibility-title')).toBe(
      'Download attachment'
    );
    expect(icons[1].getAttribute('accessibility-title')).toBe(
      'Attachment ready'
    );
  });

  it('should preserve label fallback when text cell icon accessibility titles are not provided', async () => {
    const page = await render<any>(
      `<scale-data-grid hide-menu hide-info fields='[{"type":"text","label":"Status","iconPrefix":"action-download","iconSuffix":"action-download"}]' rows='[["Complete"]]'></scale-data-grid>`
    );

    const icons = page.root.shadowRoot.querySelectorAll(
      'scale-icon-action-download'
    ) as NodeListOf<HTMLElement>;

    expect(icons).toHaveLength(2);
    expect(icons[0].getAttribute('accessibility-title')).toBe('Status');
    expect(icons[1].getAttribute('accessibility-title')).toBe('Status');
  });

  it('should fall back to label when accessibility titles are empty strings', async () => {
    const page = await render<any>(
      `<scale-data-grid hide-menu hide-info fields='[{"type":"text","label":"Status","iconPrefix":"action-download","iconPrefixAccessibilityTitle":"","iconSuffix":"action-download","iconSuffixAccessibilityTitle":""}]' rows='[["Complete"]]'></scale-data-grid>`
    );

    const icons = page.root.shadowRoot.querySelectorAll(
      'scale-icon-action-download'
    ) as NodeListOf<HTMLElement>;

    expect(icons).toHaveLength(2);
    expect(icons[0].getAttribute('accessibility-title')).toBe('Status');
    expect(icons[1].getAttribute('accessibility-title')).toBe('Status');
  });
});

describe('DataGrid pagination', () => {
  beforeEach(() => {
    (globalThis as any).ResizeObserver = ResizeObserverMock;
  });

  const makeRows = (count: number) =>
    Array.from({ length: count }, (_, i) => [`Row ${i + 1}`]);

  const renderGrid = async (pageSize: number, rowCount: number) => {
    const page = await render<any>('<scale-data-grid></scale-data-grid>');
    page.root.pageSize = pageSize;
    page.root.fields = [{ type: 'text', label: 'Name', width: 100 }];
    page.root.rows = makeRows(rowCount);
    await page.waitForChanges();
    return page;
  };

  const renderedRows = (page: any) =>
    page.root.shadowRoot.querySelectorAll('.tbody__row').length;
  const firstRow = (page: any) =>
    page.root.shadowRoot.querySelector('.tbody__row').textContent;
  const pagination = (page: any) =>
    page.root.shadowRoot.querySelector('scale-pagination');

  it('shows the pagination when pageSize drops below the row count', async () => {
    const page = await renderGrid(50, 30);
    expect(renderedRows(page)).toBe(30);
    expect(pagination(page)).toBeNull();

    page.root.pageSize = 10;
    await page.waitForChanges();

    expect(renderedRows(page)).toBe(10);
    expect(pagination(page)).not.toBeNull();
  });

  it('hides the pagination and shows all rows when pageSize grows past the row count', async () => {
    const page = await renderGrid(10, 30);
    pagination(page).dispatchEvent(
      new CustomEvent('scale-pagination', {
        detail: { startElement: 20, direction: 'LAST' },
      })
    );
    await page.waitForChanges();
    expect(firstRow(page)).toMatch(/Row 21$/);

    page.root.pageSize = 50;
    await page.waitForChanges();

    expect(pagination(page)).toBeNull();
    expect(renderedRows(page)).toBe(30);
    expect(firstRow(page)).toMatch(/Row 1$/);
  });

  it('keeps the current page aligned when pageSize changes', async () => {
    const page = await renderGrid(10, 30);
    pagination(page).dispatchEvent(
      new CustomEvent('scale-pagination', {
        detail: { startElement: 20, direction: 'LAST' },
      })
    );
    await page.waitForChanges();

    page.root.pageSize = 15;
    await page.waitForChanges();

    // Row 21 was the first row on screen; it is on the second page of 15.
    expect(firstRow(page)).toMatch(/Row 16$/);
    expect(renderedRows(page)).toBe(15);
  });
});

describe('DataGrid textAlign', () => {
  beforeEach(() => {
    (globalThis as any).ResizeObserver = ResizeObserverMock;
  });

  const renderGrid = async (fields) => {
    const page = await render<any>('<scale-data-grid></scale-data-grid>');
    page.root.fields = fields;
    page.root.rows = [['Alice', 12, 'Bob']];
    await page.waitForChanges();
    const cells = Array.from(
      page.root.shadowRoot.querySelectorAll('.tbody .tbody__cell')
    ) as HTMLElement[];
    const headers = Array.from(
      page.root.shadowRoot.querySelectorAll('.thead__cell')
    ) as HTMLElement[];
    return { cells, headers };
  };

  it('applies the textAlign of the field to the body cells', async () => {
    const { cells, headers } = await renderGrid([
      { type: 'text', label: 'Name', width: 100, textAlign: 'center' },
      { type: 'number', label: 'Age', width: 100, textAlign: 'left' },
      { type: 'text', label: 'Other', width: 100, textAlign: 'right' },
    ]);
    expect(headers.map((th) => th.style.justifyContent)).toEqual([
      'center',
      'left',
      'right',
    ]);
    expect(cells.map((td) => td.style.textAlign)).toEqual([
      'center',
      'left',
      'right',
    ]);
    expect(cells[1].querySelector('p').style.textAlign).toBe('left');
  });

  it('keeps the default alignment of the cell types', async () => {
    const { cells } = await renderGrid([
      { type: 'text', label: 'Name', width: 100 },
      { type: 'number', label: 'Age', width: 100 },
      { type: 'text', label: 'Other', width: 100 },
    ]);
    expect(cells.map((td) => td.style.textAlign)).toEqual(['', '', '']);
    expect(cells[1].querySelector('p').style.textAlign).toBe('right');
  });
});

describe('DataGrid sort event', () => {
  beforeEach(() => {
    (globalThis as any).ResizeObserver = ResizeObserverMock;
  });

  it('sends the field type of the sorted column', async () => {
    const page = await render<any>('<scale-data-grid></scale-data-grid>');
    page.root.fields = [
      { type: 'date', label: 'Date', width: 100, sortable: true },
    ];
    page.root.rows = [['01.02.2024'], ['01.01.2024']];
    await page.waitForChanges();
    const spy = vi.fn();
    page.root.addEventListener('scale-sort', spy);
    (page.root.shadowRoot.querySelector('.thead__cell') as HTMLElement).click();
    await page.waitForChanges();
    expect(spy).toHaveBeenCalledTimes(1);
    expect(spy.mock.calls[0][0].detail).toMatchObject({
      type: 'date',
      sortDirection: 'ascending',
      columnIndex: 0,
    });
  });
});

describe('DataGrid editable cells', () => {
  beforeEach(() => {
    (globalThis as any).ResizeObserver = ResizeObserverMock;
  });

  // Renders one editable cell and returns the inner component of the cell
  const renderCell = async (field: any, content: any, selector: string) => {
    const page = await render<any>('<scale-data-grid></scale-data-grid>');
    page.root.fields = [
      { label: 'Label', width: 200, editable: true, ...field },
    ];
    page.root.rows = [[content]];
    await page.waitForChanges();
    const editEvent = vi.fn();
    page.root.addEventListener('scale-edit', editEvent);
    const cell = page.root.shadowRoot.querySelector(`tbody ${selector}`);
    return { page, cell, editEvent };
  };

  const expectEdit = (page: any, editEvent: any, value: any) => {
    expect(editEvent).toHaveBeenCalledTimes(1);
    expect(editEvent.mock.calls[0][0].detail).toMatchObject({
      rowIndex: 0,
      columnIndex: 0,
      value,
    });
    expect(page.root.rows[0][0]).toBe(value);
    editEvent.mockClear();
  };

  it('updates the row when the user edits a text cell', async () => {
    const { page, cell, editEvent } = await renderCell(
      { type: 'text' },
      'old',
      'scale-text-field'
    );
    const input = cell.querySelector('input');
    input.value = 'new';
    input.dispatchEvent(new Event('input'));
    await page.waitForChanges();
    expectEdit(page, editEvent, 'new');
  });

  it.each([
    ['checkbox', 'scale-checkbox'],
    ['switch', 'scale-switch'],
  ])(
    'updates the row when the user toggles a %s cell',
    async (style, selector) => {
      const { page, cell, editEvent } = await renderCell(
        { type: 'checkbox', style },
        false,
        selector
      );
      const input = (cell.shadowRoot || cell).querySelector('input');
      for (const checked of [true, false]) {
        input.checked = checked;
        input.dispatchEvent(new Event('change'));
        await page.waitForChanges();
        expectEdit(page, editEvent, checked);
      }
    }
  );

  it('updates the row when the user selects an option in a select cell', async () => {
    const { page, cell, editEvent } = await renderCell(
      { type: 'select', options: ['A', 'B'] },
      'A',
      'scale-dropdown-select'
    );
    cell.shadowRoot.querySelectorAll('[role="option"]')[1].click();
    await page.waitForChanges();
    expectEdit(page, editEvent, 'B');
  });
});
