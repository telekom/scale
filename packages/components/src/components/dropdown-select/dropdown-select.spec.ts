import { describe, it, expect, vi } from 'vitest';
import { render } from '@stencil/vitest';
import './dropdown-select';

describe('DropdownSelect', function () {
  it('should take options via slots', async () => {
    await render<any>(`
      <scale-dropdown-select>
        <scale-dropdown-select-item value="caspar">Caspar</scale-dropdown-select-item>
        <scale-dropdown-select-item value="cedric">Cedric</scale-dropdown-select-item>
        <scale-dropdown-select-item value="cem">Cem</scale-dropdown-select-item>
      </scale-dropdown-select>`);

    const optionsEls = document
      .querySelector('scale-dropdown-select')
      .shadowRoot.querySelectorAll('[role="option"]');
    const { id, textContent } = optionsEls[0];

    expect(optionsEls).toHaveLength(optionsEls.length);

    expect(id).toBe('caspar');
    expect(textContent).toBe('Caspar');
  });

  it('should render a label, helper-text, value', async () => {
    const [label, helperText] = ['My Select', 'Some info'];
    const page = await render<any>(`
        <scale-dropdown-select label='${label}' helper-text='${helperText}' value="cedric">
            <scale-dropdown-select-item value="caspar">Caspar</scale-dropdown-select-item>
            <scale-dropdown-select-item value="cedric">Cedric</scale-dropdown-select-item>
            <scale-dropdown-select-item value="cem">Cem</scale-dropdown-select-item>
        </scale-dropdown-select>`);

    const selectEl = document.querySelector('scale-dropdown-select');

    const labelEl = selectEl.shadowRoot.querySelector('[part="label"]');
    const helperTextEl = selectEl.shadowRoot.querySelector('scale-helper-text');
    await page.waitForChanges();
    const comboboxEl = selectEl.shadowRoot.querySelector('#combobox');
    await page.waitForChanges();

    expect(labelEl.textContent).toBe(label);
    expect(helperTextEl).toBeTruthy();
    expect(comboboxEl.textContent).toBe('Cedric');
  });

  it('should propagate aria details id to the combobox when no helper text is set', async () => {
    const ariaDetailsId = 'dropdown-select-extra-details';
    await render<any>(`
        <scale-dropdown-select label="My Select" aria-details-id="${ariaDetailsId}">
          <scale-dropdown-select-item value="caspar">Caspar</scale-dropdown-select-item>
          <scale-dropdown-select-item value="cedric">Cedric</scale-dropdown-select-item>
        </scale-dropdown-select>`);

    const selectEl = document.querySelector('scale-dropdown-select');
    const comboboxEl = selectEl.shadowRoot.querySelector(
      '[part="combobox"]'
    ) as HTMLElement;

    expect(comboboxEl.getAttribute('aria-describedby')).toBe(ariaDetailsId);
    expect(comboboxEl.getAttribute('aria-details')).toBe(ariaDetailsId);
  });

  it('should keep helper text as aria-describedby and aria details on the combobox', async () => {
    const ariaDetailsId = 'dropdown-select-extra-details';
    await render<any>(`
        <scale-dropdown-select
          label="My Select"
          helper-text="Some info"
          aria-details-id="${ariaDetailsId}"
        >
          <scale-dropdown-select-item value="caspar">Caspar</scale-dropdown-select-item>
          <scale-dropdown-select-item value="cedric">Cedric</scale-dropdown-select-item>
        </scale-dropdown-select>`);

    const selectEl = document.querySelector('scale-dropdown-select');
    const comboboxEl = selectEl.shadowRoot.querySelector(
      '[part="combobox"]'
    ) as HTMLElement;
    const helperTextEl = selectEl.shadowRoot.querySelector(
      'scale-helper-text'
    ) as HTMLElement;

    expect(comboboxEl.getAttribute('aria-describedby')).toBe(
      `${helperTextEl.id} ${ariaDetailsId}`
    );
    expect(comboboxEl.getAttribute('aria-details')).toBe(ariaDetailsId);
  });

  it('should be able to change it`s value via click and emit an event', async () => {
    const page = await render<any>(`
        <scale-dropdown-select>
            <scale-dropdown-select-item value="caspar">Caspar</scale-dropdown-select-item>
            <scale-dropdown-select-item value="cedric">Cedric</scale-dropdown-select-item>
            <scale-dropdown-select-item value="cem">Cem</scale-dropdown-select-item>
        </scale-dropdown-select>`);

    const changeSpy = vi.fn();

    const selectEl = document.querySelector('scale-dropdown-select');
    selectEl.addEventListener('scale-change', changeSpy);
    const comboboxEl = selectEl.shadowRoot.querySelector(
      '[part="combobox"]'
    ) as HTMLElement;
    comboboxEl.scrollIntoView = function () {};
    comboboxEl.focus = function () {};
    const optionsEls = selectEl.shadowRoot.querySelectorAll(
      '[role="option"]'
    ) as NodeListOf<HTMLElement>;

    comboboxEl.click();
    optionsEls[2].click();

    await page.waitForChanges();

    expect(comboboxEl.textContent).toBe('Cem');
    expect(selectEl.value).toBe('cem');
    expect(changeSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        detail: { value: 'cem' },
      })
    );
  });

  describe('when clicking on disabled option', () => {
    it('should neither change it`s value, nor emit an event', async () => {
      const page = await render<any>(`
        <scale-dropdown-select value="">
            <scale-dropdown-select-item value="caspar">Caspar</scale-dropdown-select-item>
            <scale-dropdown-select-item value="cedric" disabled>Cedric</scale-dropdown-select-item>
            <scale-dropdown-select-item value="cem" disabled>Cem</scale-dropdown-select-item>
        </scale-dropdown-select>`);

      const clickSpy = vi.fn();
      const changeSpy = vi.fn();

      const selectEl = document.querySelector('scale-dropdown-select');
      selectEl.addEventListener('scale-change', changeSpy);
      const comboboxEl: HTMLElement =
        selectEl.shadowRoot.querySelector('[part="combobox"]');
      comboboxEl.scrollIntoView = function () {};
      comboboxEl.focus = function () {};
      const optionsEls: NodeListOf<HTMLElement> =
        selectEl.shadowRoot.querySelectorAll('[role="option"]');
      optionsEls[1].addEventListener('click', clickSpy);

      comboboxEl.click();
      optionsEls[1].click();

      await page.waitForChanges();

      expect(comboboxEl.textContent).not.toBe('Cem');
      expect(selectEl.value).not.toBe('cem');
      expect(clickSpy).toHaveBeenCalledTimes(1);
      expect(changeSpy).not.toHaveBeenCalled();
    });
  });

  describe('when readonly', () => {
    const html = `
      <scale-dropdown-select readonly value="caspar">
          <scale-dropdown-select-item value="caspar">Caspar</scale-dropdown-select-item>
          <scale-dropdown-select-item value="cedric">Cedric</scale-dropdown-select-item>
          <scale-dropdown-select-item value="cem">Cem</scale-dropdown-select-item>
      </scale-dropdown-select>`;

    async function setup() {
      const page = await render<any>(html);
      const changeSpy = vi.fn();
      const selectEl = document.querySelector('scale-dropdown-select');
      selectEl.addEventListener('scale-change', changeSpy);
      const comboboxEl: HTMLElement =
        selectEl.shadowRoot.querySelector('[part="combobox"]');
      comboboxEl.scrollIntoView = function () {};
      comboboxEl.focus = function () {};
      return { page, changeSpy, selectEl, comboboxEl };
    }

    it('should stay focusable and be marked aria-readonly', async () => {
      const { comboboxEl } = await setup();

      expect(comboboxEl.getAttribute('tabindex')).toBe('0');
      expect(comboboxEl.getAttribute('aria-readonly')).toBe('true');
    });

    it('should neither open nor change it`s value on click', async () => {
      const { page, changeSpy, selectEl, comboboxEl } = await setup();
      const optionsEls: NodeListOf<HTMLElement> =
        selectEl.shadowRoot.querySelectorAll('[role="option"]');

      comboboxEl.click();
      await page.waitForChanges();
      expect(comboboxEl.getAttribute('aria-expanded')).toBe('false');

      optionsEls[2].click();
      await page.waitForChanges();

      expect(selectEl.value).toBe('caspar');
      expect(changeSpy).not.toHaveBeenCalled();
    });

    it('should still close on blur when readonly is set while open', async () => {
      const page = await render<any>(`
        <scale-dropdown-select value="caspar">
            <scale-dropdown-select-item value="caspar">Caspar</scale-dropdown-select-item>
            <scale-dropdown-select-item value="cedric">Cedric</scale-dropdown-select-item>
        </scale-dropdown-select>`);
      const selectEl = document.querySelector('scale-dropdown-select');
      const comboboxEl: HTMLElement =
        selectEl.shadowRoot.querySelector('[part="combobox"]');
      comboboxEl.scrollIntoView = function () {};
      comboboxEl.focus = function () {};

      comboboxEl.click();
      await page.waitForChanges();
      expect(comboboxEl.getAttribute('aria-expanded')).toBe('true');

      selectEl.readonly = true;
      await page.waitForChanges();
      comboboxEl.dispatchEvent(new Event('blur'));
      await page.waitForChanges();

      expect(comboboxEl.getAttribute('aria-expanded')).toBe('false');
    });

    it('should neither open nor change it`s value with the keyboard', async () => {
      const { page, changeSpy, selectEl, comboboxEl } = await setup();

      for (const key of ['ArrowDown', 'Enter', ' ', 'End', 'c', 'Enter']) {
        comboboxEl.dispatchEvent(new KeyboardEvent('keydown', { key }));
        await page.waitForChanges();
        expect(comboboxEl.getAttribute('aria-expanded')).toBe('false');
      }

      expect(selectEl.value).toBe('caspar');
      expect(changeSpy).not.toHaveBeenCalled();
    });
  });

  describe('focus outline (issue #2428)', () => {
    it('should NOT have steal-focus part when a non-first item is initially selected and dropdown is closed', async () => {
      const page = await newSpecPage({
        components: [DropdownSelect],
        html: `
          <scale-dropdown-select value="cedric">
            <scale-dropdown-select-item value="caspar">Caspar</scale-dropdown-select-item>
            <scale-dropdown-select-item value="cedric">Cedric</scale-dropdown-select-item>
            <scale-dropdown-select-item value="cem">Cem</scale-dropdown-select-item>
          </scale-dropdown-select>`,
      });

      const selectEl = page.doc.querySelector('scale-dropdown-select');
      const baseEl = selectEl.shadowRoot.querySelector(
        '[part~="select"]'
      ) as HTMLElement;

      // The part attribute must NOT contain "steal-focus" while dropdown is closed,
      // regardless of which item is initially selected.
      expect(baseEl.getAttribute('part')).not.toContain('steal-focus');
    });

    it('should NOT have steal-focus part when the last item is initially selected and dropdown is closed', async () => {
      const page = await newSpecPage({
        components: [DropdownSelect],
        html: `
          <scale-dropdown-select value="cem">
            <scale-dropdown-select-item value="caspar">Caspar</scale-dropdown-select-item>
            <scale-dropdown-select-item value="cedric">Cedric</scale-dropdown-select-item>
            <scale-dropdown-select-item value="cem">Cem</scale-dropdown-select-item>
          </scale-dropdown-select>`,
      });

      const selectEl = page.doc.querySelector('scale-dropdown-select');
      const baseEl = selectEl.shadowRoot.querySelector(
        '[part~="select"]'
      ) as HTMLElement;

      expect(baseEl.getAttribute('part')).not.toContain('steal-focus');
    });

    it('should NOT have steal-focus part when first item is initially selected and dropdown is closed', async () => {
      const page = await newSpecPage({
        components: [DropdownSelect],
        html: `
          <scale-dropdown-select value="caspar">
            <scale-dropdown-select-item value="caspar">Caspar</scale-dropdown-select-item>
            <scale-dropdown-select-item value="cedric">Cedric</scale-dropdown-select-item>
            <scale-dropdown-select-item value="cem">Cem</scale-dropdown-select-item>
          </scale-dropdown-select>`,
      });

      const selectEl = page.doc.querySelector('scale-dropdown-select');
      const baseEl = selectEl.shadowRoot.querySelector(
        '[part~="select"]'
      ) as HTMLElement;

      expect(baseEl.getAttribute('part')).not.toContain('steal-focus');
    });
  });
});
